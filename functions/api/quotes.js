function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function isAuthorized(request, env) {
  const expected = String((env && env.ADMIN_TOKEN) || "").trim();
  const provided = String(request.headers.get("x-admin-token") || "").trim();
  if (!expected || !provided || expected.length !== provided.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) {
    diff |= expected.charCodeAt(i) ^ provided.charCodeAt(i);
  }
  return diff === 0;
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!isAuthorized(request, env)) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: "D1 database binding DB is missing" }, 500);
  }

  const url = new URL(request.url);
  const channel = String(url.searchParams.get("channel") || "").trim().toLowerCase();
  let result;
  if (channel === "form" || channel === "zalo" || channel === "messenger") {
    result = await env.DB.prepare(
      "SELECT id, quote_code, channel, customer_name, phone, company, estimated_qty, items_json, items_summary, note, created_at FROM quotes WHERE channel = ?1 ORDER BY id DESC LIMIT 100"
    ).bind(channel).all();
  } else {
    result = await env.DB.prepare(
      "SELECT id, quote_code, channel, customer_name, phone, company, estimated_qty, items_json, items_summary, note, created_at FROM quotes ORDER BY id DESC LIMIT 100"
    ).all();
  }

  const rows = Array.isArray(result && result.results) ? result.results : [];
  return jsonResponse({
    ok: true,
    count: rows.length,
    quotes: rows
  }, 200);
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  if (!isAuthorized(request, env)) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: "D1 database binding DB is missing" }, 500);
  }

  const url = new URL(request.url);
  const code = String(url.searchParams.get("code") || request.headers.get("x-quote-code") || "").trim();
  if (!code) {
    return jsonResponse({ ok: false, error: "Missing ?code= parameter or x-quote-code header" }, 400);
  }

  const res = await env.DB.prepare("DELETE FROM quotes WHERE quote_code = ?1").bind(code).run();
  const changes = res && res.meta && typeof res.meta.changes === "number" ? res.meta.changes : 0;
  return jsonResponse({
    ok: true,
    quote_code: code,
    deleted: changes
  }, 200);
}
