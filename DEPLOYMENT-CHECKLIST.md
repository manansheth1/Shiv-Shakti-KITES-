# Launch checklist — do not skip

- [ ] Replace every demo product with confirmed real product data and photos.
- [ ] Confirm price, tax treatment, stock unit (piece / bundle), and actual available quantity.
- [ ] Create Firebase project and enable Email/Password Authentication, Firestore and Storage.
- [ ] Add Firebase Admin SDK to server routes; implement admin custom claims and verify roles on every admin API.
- [ ] Implement Firestore-backed catalogue, customer profile, orders, coupons, inventory transactions and delivery configuration.
- [ ] Use atomic Firestore transactions for stock reservation/decrement and order state transitions.
- [ ] Implement server-calculated totals, delivery fee, coupon validation, idempotency and order persistence.
- [ ] Configure Razorpay keys in server-only environment; create payment orders server-side and verify signature plus provider payment status before marking paid.
- [ ] Test failed, pending, duplicate and refunded payment paths; never fulfil on browser callback alone.
- [ ] Configure delivery availability across India and clear shipping/return/refund/privacy/terms pages.
- [ ] Add rate limits, abuse prevention, validation, logs, backups and security review.
- [ ] Add domain, HTTPS, sitemap, Search Console, analytics consent and verified business contact information.
- [ ] Test mobile/desktop, keyboard navigation, screen readers, checkout, order emails/WhatsApp notifications and admin permissions.

Current state: demo storefront and starter code only. Admin UI is not secure authentication. Cart is browser-local. Checkout is intentionally disabled. No real orders or payments are processed.
