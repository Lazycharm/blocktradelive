// Checks real order status with the SMM provider (5SMM). Server-side only,
// same reasoning as smm-add-order.js - the API key never reaches the browser.

const SMM_API_URL = "https://5smm.com/api/v2";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const apiKey = process.env.SMM_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: "SMM_API_KEY is not configured" }) };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON body" }) };
  }

  const { smm_order_id } = payload;
  if (!smm_order_id) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing smm_order_id" }) };
  }

  const params = new URLSearchParams({
    key: apiKey,
    action: "status",
    order: String(smm_order_id),
  });

  try {
    const resp = await fetch(SMM_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const data = await resp.json();

    if (data.error) {
      return { statusCode: 502, body: JSON.stringify({ error: data.error }) };
    }

    return { statusCode: 200, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 502, body: JSON.stringify({ error: err.message }) };
  }
};
