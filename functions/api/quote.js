function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function normalizePhoneDigits(raw) {
  return String(raw || "").replace(/[\s.\-+()]/g, "");
}

function isValidVnPhone(raw) {
  const digits = normalizePhoneDigits(raw);
  return /^(0|84)\d{8,10}$/.test(digits);
}

function generateQuoteCode() {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return "KV-27-" + suffix;
}

function sanitizeText(val, maxLen) {
  return String(val || "").trim().slice(0, maxLen || 300);
}

function sanitizeItems(rawItems) {
  if (!Array.isArray(rawItems)) return [];
  const out = [];
  for (let i = 0; i < rawItems.length && out.length < 30; i += 1) {
    const it = rawItems[i];
    if (!it || typeof it !== "object") continue;
    const qtyNum = Number(it.qty);
    const safeQty = Number.isFinite(qtyNum) && qtyNum >= 1 ? Math.min(999, Math.round(qtyNum)) : 1;
    out.push({
      id: sanitizeText(it.id, 64),
      name: sanitizeText(it.name, 160),
      price: sanitizeText(it.price, 64),
      qty: safeQty
    });
  }
  return out;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: "D1 database binding DB is missing" }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch (err) {
    return jsonResponse({ ok: false, error: "Invalid JSON payload" }, 400);
  }

  if (!body || typeof body !== "object") {
    return jsonResponse({ ok: false, error: "Payload must be a JSON object" }, 400);
  }

  const channel = sanitizeText(body.channel, 20).toLowerCase();
  if (channel !== "form" && channel !== "zalo" && channel !== "messenger") {
    return jsonResponse({ ok: false, error: "channel must be one of form, zalo, messenger" }, 400);
  }

  const customerName = sanitizeText(body.customer_name, 140);
  const phone = sanitizeText(body.phone, 32);
  const company = sanitizeText(body.company, 180);
  const estimatedQty = sanitizeText(body.estimated_qty, 80);
  const note = sanitizeText(body.note, 500);
  const idempotencyKey = sanitizeText(body.idempotency_key, 120) || null;
  const userAgent = sanitizeText(request.headers.get("user-agent"), 240);

  if (channel === "form") {
    if (!customerName) {
      return jsonResponse({ ok: false, error: "Vui lòng nhập họ tên người liên hệ." }, 400);
    }
    if (!isValidVnPhone(phone)) {
      return jsonResponse({ ok: false, error: "Số điện thoại chưa đúng định dạng Việt Nam (9-12 chữ số, bắt đầu bằng 0 hoặc 84)." }, 400);
    }
  } else if (phone && !isValidVnPhone(phone)) {
    return jsonResponse({ ok: false, error: "Số điện thoại chưa đúng định dạng." }, 400);
  }

  if (idempotencyKey) {
    const existing = await env.DB.prepare(
      "SELECT quote_code, channel, created_at FROM quotes WHERE idempotency_key = ?1 LIMIT 1"
    ).bind(idempotencyKey).first();

    if (existing) {
      return jsonResponse({
        ok: true,
        quote_code: existing.quote_code,
        channel: existing.channel,
        saved_to_d1: true,
        created_at: existing.created_at,
        deduplicated: true
      }, 200);
    }
  }

  const items = sanitizeItems(body.items);
  const itemsJson = JSON.stringify(items);
  let itemsSummary = sanitizeText(body.items_summary, 2000);
  if (!itemsSummary) {
    itemsSummary = items.length > 0
      ? items.map(function (item) {
          return item.name + " x" + item.qty + (item.price ? " (" + item.price + ")" : "");
        }).join(" | ")
      : "Tư vấn tổng thể theo 6 khung giá B2B";
  }

  let quoteCode = "";
  let inserted = false;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    quoteCode = generateQuoteCode();
    try {
      await env.DB.prepare(
        "INSERT INTO quotes (quote_code, idempotency_key, channel, customer_name, phone, company, estimated_qty, items_json, items_summary, note, user_agent) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)"
      ).bind(
        quoteCode,
        idempotencyKey,
        channel,
        customerName,
        phone,
        company,
        estimatedQty,
        itemsJson,
        itemsSummary,
        note,
        userAgent
      ).run();
      inserted = true;
      break;
    } catch (err) {
      const msg = String(err && err.message ? err.message : err);
      if (idempotencyKey && msg.indexOf("idempotency_key") !== -1) {
        const raced = await env.DB.prepare(
          "SELECT quote_code, channel, created_at FROM quotes WHERE idempotency_key = ?1 LIMIT 1"
        ).bind(idempotencyKey).first();
        if (raced) {
          return jsonResponse({
            ok: true,
            quote_code: raced.quote_code,
            channel: raced.channel,
            saved_to_d1: true,
            created_at: raced.created_at,
            deduplicated: true
          }, 200);
        }
      }
      if (attempt === 2) {
        return jsonResponse({ ok: false, error: "Could not persist quote record" }, 500);
      }
    }
  }

  if (!inserted) {
    return jsonResponse({ ok: false, error: "Insert failed" }, 500);
  }

  const savedRow = await env.DB.prepare(
    "SELECT created_at FROM quotes WHERE quote_code = ?1 LIMIT 1"
  ).bind(quoteCode).first();
  const createdAt = savedRow && savedRow.created_at ? savedRow.created_at : new Date().toISOString();

  const webhookUrl = String(env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim();
  if (webhookUrl && webhookUrl.indexOf("https://") === 0 && typeof context.waitUntil === "function") {
    const forwardPayload = {
      quote_code: quoteCode,
      channel: channel,
      customer_name: customerName,
      phone: phone,
      company: company,
      estimated_qty: estimatedQty,
      items_summary: itemsSummary,
      items: items,
      note: note,
      created_at: createdAt
    };
    context.waitUntil(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(forwardPayload)
      }).catch(function () {
        return null;
      })
    );
  }

  return jsonResponse({
    ok: true,
    quote_code: quoteCode,
    channel: channel,
    saved_to_d1: true,
    created_at: createdAt,
    deduplicated: false
  }, 200);
}
