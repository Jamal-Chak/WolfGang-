# Wolf Gang — Next.js Prototype

This workspace now includes a minimal Next.js scaffold and API routes for the static prototype.

Run locally (dev):

```powershell
cd "c:\Users\jonht\OneDrive\Documents\Wolf Gang"
npm install
npm run dev
# open http://localhost:3000
```

Notes:
- API route `/api/products` serves `data/products.json`.
- `/api/create-checkout-session` is a placeholder for Stripe integration. Set `STRIPE_SECRET_KEY` in `.env.local` to enable.
- For Supabase integration, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.

Documentation:
- `docs/IMPLEMENTATION_SUMMARY.md` contains a full summary of the current implementation, completed pages, feature status, and next steps.
