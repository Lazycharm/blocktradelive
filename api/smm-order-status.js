// Checks real order status with the SMM provider (5SMM). Server-side only,
// same reasoning as smm-add-order.js - the API key never reaches the browser.
// Vercel Serverless Function (Node.js runtime) - see smm-add-order.js for
// the Netlify -> Vercel conversion note.

const SMM_API_URL = "https://5smm.com/api/v2";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.SMM_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "SMM_API_KEY is not configured" });
    return;
  }

  const { smm_order_id } = req.body || {};
  if (!smm_order_id) {
    res.status(400).json({ error: "Missing smm_order_id" });
    return;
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
      res.status(502).json({ error: data.error });
      return;
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
}
