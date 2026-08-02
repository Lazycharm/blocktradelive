// Places a real order with the SMM provider (5SMM). Server-side only - the
// API key must never reach the browser. Called by an authenticated admin
// after they've manually verified a payment (this app's payment methods are
// all manual handoffs - WhatsApp/Ziina/crypto/mobile money - same pattern
// as CashLink/SoftPoint, no automated payment gateway here).
//
// Vercel Serverless Function (Node.js runtime) - files under /api are
// auto-detected, no config needed. Was originally written for Netlify
// Functions; converted 2026-08-02 once it turned out this project deploys
// on Vercel, not Netlify (the README/netlify.toml were stale).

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

  const { service, link, quantity } = req.body || {};
  if (!service || !link || !quantity) {
    res.status(400).json({ error: "Missing service, link, or quantity" });
    return;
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
      res.status(502).json({ error: data.error });
      return;
    }
    if (!data.order) {
      res.status(502).json({ error: "Unexpected response from provider", raw: data });
      return;
    }

    res.status(200).json({ smm_order_id: String(data.order) });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
}
