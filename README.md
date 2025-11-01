# Frontend (React + Tailwind) - Admin panel added

Setup:
1. npm install
2. Configure Vite and Tailwind (already present)
3. Add environment variable VITE_API_BASE if backend runs on non-default port

How to use admin:
1. Create a user via POST /api/auth/signup
2. In MongoDB, set that user's role to 'admin' (or create directly using seed)
3. Login at /auth and token is stored in localStorage
4. Visit /admin/products to manage products (create/edit/delete)
5. Upload images during product creation (uploads to Cloudinary via backend /api/upload)

Run:
npm run dev


Payments:
- Stripe checkout: call POST /api/payments/stripe/create-session (auth required) and redirect to returned url.
- Razorpay: call POST /api/payments/razorpay/create-order (auth required) and open Razorpay checkout with returned order id.
