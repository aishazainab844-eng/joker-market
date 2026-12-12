# Joker Market — Fintech Partnership Readiness Plan

Last reviewed: 13 December 2026

## Purpose

Prepare one independent Joker Market marketplace that can be presented to OPay, PalmPay and Moniepoint. A provider's payment API approval and approval to appear inside that provider's consumer app are separate decisions. Neither should be described as secured until the provider confirms it in writing.

## Current verified project position

The existing Supabase project already contains marketplace tables for products, checkouts, orders, payment events, product variants, stock reservations, payment cases and coupons.

The current database snapshot showed:

- Nigeria is marked as the launch market.
- Nigeria buying, selling, payments, shipping, identity and compliance readiness flags are all false.
- Product records: 1 approved and 4 pending.
- Checkout records: 3 marked `test_paid` and 3 pending.
- Order records: 3 marked `test_paid` and 3 pending; all shown as `not_shipped`.
- Test-paid records are test data, not evidence of real customer sales or live payment settlement.

Therefore, Joker Market is not yet ready to accept real customer transactions or promise live delivery on the basis of this database snapshot.

## Partnership approach

### OPay

Primary request: review Joker Market for an approved shopping entry in OPay All Services or another suitable in-app discovery placement.

Separate technical discussion: approved OPay Checkout/payment integration, if available for the merchant's use case.

### PalmPay

Primary request: explore an approved marketplace discovery or in-app placement.

Separate technical discussion: merchant onboarding, sandbox testing and any suitable Pay-In/payment API integration. API availability does not itself guarantee an in-app listing.

### Moniepoint

Primary request: explore a business/merchant partnership and whether any consumer-app marketplace discovery placement is available.

Separate technical discussion: confirm which payment products and APIs are suitable for this marketplace. Existing POS API documentation must not be represented as proof of consumer-app directory access.

## Customer journey proposed for all partners

1. Customer discovers Joker Market through a provider-approved placement or opens the marketplace directly.
2. Customer browses approved products and sees clear seller, price, delivery and returns information.
3. Customer checks out using a payment method actually enabled for the market.
4. Payment is confirmed server-side against the payment provider's verified event/API response.
5. Joker Market creates/updates the order once, using idempotent payment-reference handling.
6. Customer receives order status and delivery updates.
7. Support can investigate payment and delivery cases; refunds are only described as completed after provider confirmation.

## Build and verification gates

### Gate 1 — Nigeria marketplace fundamentals

- Review the checkout and order lifecycle end to end.
- Verify product approval, stock reservation/release and duplicate-submit handling.
- Verify buyer checkout, order creation, receipts and customer support.
- Confirm delivery coverage, prices, timelines, tracking and proof of delivery with an actual delivery provider.
- Test cancellation, failed payment, duplicate payment and refund handling.
- Review RLS policies and access boundaries for buyer, seller, staff and admin records.
- Keep live payment and payout switches disabled until credentials, webhook verification and reconciliation tests pass.

### Gate 2 — Payment readiness

- Confirm the merchant account and production credentials directly with the chosen provider.
- Store all secret credentials in server-side Supabase secrets; never place them in browser code, GitHub files or customer messages.
- Use provider sandbox credentials for integration testing.
- Verify webhook signatures, amount, currency, merchant reference and final transaction status server-side.
- Make payment processing idempotent so repeated notifications cannot create duplicate paid orders.
- Reconcile payment events against checkouts and orders.
- Obtain written approval before production activation.

### Gate 3 — Partner application pack

Prepare a truthful pack containing:

- Company/merchant legal identity and required KYC documents when available.
- Joker Market website and partnership overview.
- Product categories, target customers and launch geography.
- Customer journey and support/refund process.
- Privacy notice, terms, seller rules and delivery model.
- Technical contact, architecture summary and sandbox test evidence.
- Honest traction metrics only. Do not present test records as sales.

### Gate 4 — Provider-specific approval and launch

For each provider independently:

1. Submit through its official business/partner onboarding channel.
2. Ask separately about in-app placement, payment APIs, commercial terms and eligibility.
3. Complete provider due diligence and sandbox testing.
4. Resolve security and operational review findings.
5. Obtain written production and placement approval.
6. Launch gradually and monitor payment success, delivery, disputes and customer support.

## Non-negotiable truth and safety rules

- No provider is currently confirmed as a Joker Market partner.
- Do not say Joker Market is listed inside OPay, PalmPay or Moniepoint until it is actually live there.
- Payment API access is not the same as an All Services listing or mini-app approval.
- Never expose secret keys, service-role keys, BVN/NIN values or private customer data.
- Never enable real-money checkout, seller payouts or market readiness flags merely to make a dashboard look complete.
- Do not count test transactions as revenue or real orders.
- Do not promise international delivery until shipping routes, customs responsibilities, pricing, returns and local compliance are verified.

## Practical order of work

1. Complete and test Nigeria buyer checkout and order handling.
2. Verify payment, refund, delivery and support workflows.
3. Complete security and privacy review.
4. Prepare the partner application pack.
5. Approach OPay, PalmPay and Moniepoint separately.
6. Adapt one marketplace to whichever approved partner opportunity becomes available first.

The marketplace must remain usable through its own website even if none of the partner apps accepts the proposal.
