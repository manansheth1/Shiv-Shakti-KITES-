# Shiv Shakti Kites — e-commerce starter

Original Next.js App Router storefront for Shiv Shakti Kites, Surendranagar. The visual catalogue is seeded with placeholder listings until the shop supplies its final products, photos and prices. The cart now sends a product enquiry to WhatsApp; it does not create a paid order or accept online payments.

## Included
- Responsive storefront, search, category filters, sort and product detail routes
- Cart with local browser storage and WhatsApp product enquiry (no payment/order confirmation)
- Firebase client initialization and email/password account form (requires Firebase config)
- Admin dashboard preview (not production authentication)
- Razorpay server order-creation route and HMAC signature verification route (not enabled without server secrets)
- Starter Firestore and Storage security rules
- Contact/WhatsApp links, Google Business Profile link, SEO metadata

## Run locally
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and add Firebase values from your Firebase project. Keep private keys server-side.
3. Run `npm install` then `npm run dev`.
4. Open `http://localhost:3000`.

For a design-only preview, the site can run without Firebase credentials; account actions will explain that setup is required.

## Before production launch — required
1. Create Firebase project, enable Authentication (Email/Password), Firestore and Storage.
2. Add Firebase Admin SDK credentials to server environment; implement admin custom claims/role checks and server-only catalogue/order writes. The visible admin page is currently a UI preview, not a secure admin console.
3. Replace demo product data with confirmed product names, original photos, prices, tax details, actual piece/bundle units and stock.
4. Implement transactional inventory reservations and order persistence; add order status tracking and customer dashboard backed by Firestore.
5. Configure delivery zones, charges, availability, return/refund policy, privacy policy and terms.
6. Configure Razorpay keys only in server environment. Create orders server-side from trusted server-calculated cart totals; after callback, verify signature and fetch payment status from Razorpay before writing a paid order. The provided API routes are starter primitives, not a complete payment/fulfilment integration.
7. Add rate limiting, validation, CSRF/origin controls, abuse protection, logging, backups and production security review.
8. Add real domain, sitemap, robots, canonical metadata and Search Console verification. Google Business Profile link is present; no private GBP API connection is assumed.

## Demo product note
All sample rupee amounts are illustrative UI data only. They are not the shop's actual prices, inventory, offers or commitments. No hazardous kite strings/manja are listed.

## Update: pages and shop details
- Pages: Home, Shop, product pages, Cart, About, Safety, FAQ, Contact, Delivery and returns, Privacy, Terms, Track order, 404.
- Change phone, WhatsApp, address and email in `lib/shop-info.ts`. Change products in `lib/products.ts`.
- Delivery, returns, privacy and terms text is a draft. The owner should check it before launch.
- `/admin` is still an insecure preview. It is not linked from the menu.

## Put it online (Vercel)
1. Upload this folder to a GitHub repository.
2. In Vercel, import that repository and deploy.
3. Set `NEXT_PUBLIC_SITE_URL` to your real web address and deploy again.

## Google reviews, Google posts and AI chat
Add the keys to Vercel > Settings > Environment Variables (never into the code), then redeploy.
- Reviews: in Google Cloud, enable "Places API (New)", turn on billing, create an API key limited to that API, and find your Place ID. Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`. Google returns only a few reviews (up to 5). Each home page visit calls the API, so set a quota and budget alert.
- Posts: request Business Profile API access (profile verified and active 60+ days, with a website). After approval, set up OAuth with the `business.manage` scope and fill the five `GOOGLE_...` post settings.
- AI chat: create an API key in the Claude Console, set a spend limit, and set `ANTHROPIC_API_KEY`. Without it the chat gives basic fixed answers.

## Switch on customer sign-in and admin (Firebase)
1. In console.firebase.google.com create a project and add a Web app.
2. Authentication > Sign-in method: enable Email/Password and Google. Settings > Authorized domains: add your website domain.
3. Firestore Database: create it (production mode). Open Rules, paste all of `firestore.rules`, and Publish.
4. In your hosting settings add the six `NEXT_PUBLIC_FIREBASE_...` values from the web app, then redeploy.
5. On the website, create an account with shivshaktikites@gmail.com, open the verification email, sign in again, then open `/admin`.

This replaces the older notes above about the admin preview page.
