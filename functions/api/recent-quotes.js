function jsonResponse(payload, status, cacheControl) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl || "public, max-age=60"
    }
  });
}

function summarizePublicProduct(rawSummary) {
  const txt = String(rawSummary || "").trim();
  if (!txt || txt.indexOf("Chưa chọn mẫu") === 0) {
    return "Tư vấn Quà Tết Doanh Nghiệp (< 15% ABV & 0% Cồn)";
  }
  const firstSegment = txt.split("|")[0].trim();
  return firstSegment.slice(0, 96);
}

export async function onRequestGet(context) {
  const { env } = context;
  if (!env || !env.DB) {
    return jsonResponse({ ok: true, items: [] }, 200, "no-store");
  }

  try {
    const res = await env.DB.prepare(
      "SELECT channel, estimated_qty, items_summary, created_at FROM quotes ORDER BY id DESC LIMIT 5"
    ).all();
    const rows = Array.isArray(res && res.results) ? res.results : [];
    const items = rows.map(function (row) {
      const ch = String(row.channel || "form").toLowerCase();
      return {
        channel: ch === "zalo" || ch === "messenger" ? ch : "form",
        estimated_qty: String(row.estimated_qty || "").trim().slice(0, 40),
        product_label: summarizePublicProduct(row.items_summary),
        created_at: String(row.created_at || "")
      };
    });
    return jsonResponse({ ok: true, items: items }, 200, "public, max-age=60");
  } catch (err) {
    return jsonResponse({ ok: true, items: [] }, 200, "no-store");
  }
}
