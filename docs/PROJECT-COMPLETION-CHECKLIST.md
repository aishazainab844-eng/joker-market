# Joker Market — Completion and verification checklist

Last checked: 13 December 2026 (UTC)
Repository: aishazainab844-eng/joker-market
Supabase project: baltrslbppelnbqatrhf

This is a working release checklist, not a claim that the marketplace is launch-ready. Mark items complete only after an implementation and a passing test.

## Verified foundation

- GitHub repository is accessible and contains the main marketplace, admin, seller, employee and Joker AI pages.
- Supabase project is ACTIVE_HEALTHY.
- Existing database includes products, checkouts, orders, order items, seller wallet entries, platform ledger, withdrawals, disputes, support, delivery-related fields, product variants, stock reservations, payment events, coupons, employee operations and Joker AI records.
- Existing Edge Functions include checkout creation, Paystack verification/webhook, customer support, marketplace AI, general AI and CJ integration.
- Existing Nigeria market record is selected as launch market, but buying, selling, payments, identity, shipping and compliance readiness flags are all false.
- Current snapshot contains 5 products, 6 checkout records and 6 order records. Prior audit classified three checkout/order records as test-paid; they are not real customer sales.
- The current checkout Edge Function requires an authenticated Supabase user and an email address. This conflicts with the agreed guest-buyer shopping experience and must be redesigned carefully (anonymous/guest identity plus verified contact email, without exposing a buyer account UI).
- The current AI workspace had a red/black visual treatment that did not match the preferred blue/white marketplace direction. A blue/white visual refresh was committed to joker-ai.html; verify the published page after GitHub Pages deploys.

## Release blockers — do not switch on live commerce yet

1. Guest checkout: align frontend, identity model, checkout Edge Function, order records, receipts and support lookup so buyers can purchase without creating visible accounts.
2. Security: review all RLS policies and security-definer functions/views. Supabase reports 18 RLS-enabled tables with no policies. These may be intentionally service-role-only; do not add broad policies or disable RLS without table-by-table access design.
3. Payment lifecycle: verify test-mode initialization, signed webhook verification, duplicate webhook idempotency, amount/currency/reference matching, abandoned/failed payments, refunds and reconciliation. Keep live payment processing disabled until credentials, provider terms and tests are verified.
4. Seller earnings: confirm immutable ledger entries, 5% commission calculation, fees, pending/available/withdrawn balances, payout review and a compliant hold/release arrangement. Do not assume ordinary Paystack settlement supports a 72-hour hold.
5. Inventory and orders: atomic stock reservation/decrement, variant validation, multi-seller checkout, cancellations, returns, disputes and order status history.
6. Delivery: real provider/contact workflow, shipping price/ETA, tracking, delivery proof/OTP and late-delivery handling. Do not display live tracking unless connected.
7. Support: payment investigations, unique transaction references, duplicate-payment protection, receipt upload, refund states and human escalation.
8. Product and seller governance: 18+ seller eligibility, seller verification, product moderation, accurate stock/pricing and seller-specific data access.
9. Admin/employee: role separation, least privilege, audit trails and protected private HR/finance records.
10. Joker AI: authoritative read-only business facts first; role-specific permissions, explicit status sources, no fabricated approvals, no payment/payout execution without authorised human workflows.
11. User experience: mobile-first product discovery, search, categories, product pages, cart, checkout, account-free buyer flow, seller/admin/employee portals, accessibility and low-data performance.
12. End-to-end tests: guest buyer, seller, admin, support agent and failure scenarios; verify both positive and negative access paths.

## Build order

A. Map existing schema, functions, frontend flows and RLS policies.
B. Fix guest checkout and buyer order lookup without a visible buyer account.
C. Complete product/stock/cart/order consistency.
D. Complete test-mode payments and reconciliation; test failures and duplicates.
E. Complete seller ledger and payout review without enabling real transfers.
F. Complete delivery, refunds, disputes and human support.
G. Complete role-specific admin, seller, employee and Joker AI workflows.
H. Run mobile, security, performance and end-to-end tests.
I. Review legal/provider readiness and only then consider enabling Nigeria buying/selling and live payments.

## Change log

- 2026-12-13: Joker AI workspace blue/white visual refresh committed. GitHub commit: 7a144916c18069a6da1a5c067bd2b18581f6e4ad. GitHub Pages publication not yet verified.
