// Places a real order with the SMM provider (5SMM). Server-side only - the
// API key must never reach the browser. Called by an authenticated admin
// after they've manually verified a payment (this app's payment methods are
// all manual handoffs - WhatsApp/Ziina/crypto/mobile money - same pattern
// as CashLink/SoftPoint, no automated payment gateway here).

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

  const { service, link, quantity } = payload;
  if (!service || !link || !quantity) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing service, link, or quantity" }) };
  }

  const params = new URLSearchParams({
    key: apiKey,
    action: "add",
    service: String(service),
    link: String(link),
    quantity: String(quantity),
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
    if (!data.order) {
      return { statusCode: 502, body: JSON.stringify({ error: "Unexpected response from provider", raw: data }) };
    }

    return { statusCode: 200, body: JSON.stringify({ smm_order_id: String(data.order) }) };
  } catch (err) {
    return { statusCode: 502, body: JSON.stringify({ error: err.message }) };
  }
};
