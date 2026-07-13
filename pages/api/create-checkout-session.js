// Placeholder Stripe checkout API route.
// Requires environment variable STRIPE_SECRET_KEY to be set for real integration.
import stripePackage from 'stripe';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { items } = req.body || {};
  if (!items) return res.status(400).json({ error: 'No items provided' });
  const stripe = stripePackage(process.env.STRIPE_SECRET_KEY || '');
  try {
    // Create a checkout session in production. Here we return a fake session id for prototype.
    // Real implementation:
    // const session = await stripe.checkout.sessions.create({ ... })
    return res.status(200).json({ sessionId: 'DEMO_SESSION_ID' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to create checkout session' });
  }
}
