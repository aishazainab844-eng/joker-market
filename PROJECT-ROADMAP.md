# Joker Market development tracker — 2026-12-05

## Implemented in repository; deployment/testing still required
- Test payment receipt and rescue centre; manual recheck and foreground notifications. Test notification delivery reported by founder.
- Push receiver and notification click handler (46c0e1539723826751aa8098c5380445a59c14a9); no background sender or subscriptions yet.
- Seller membership and separate services preview (68cd070920b8cec23393984c2e950cd54dd513e8).

## Agreed backlog
- Secure server-side push subscriptions, event routing and monitoring for payment, orders, withdrawals, delivery, security and refunds.
- Privacy-preserving analytics: guest visits, unique daily/monthly active accounts, sessions, recent active users, registrations, retention, product views, cart conversion, purchases, advertising metrics. Distinguish installs from visits; offline synchronization where appropriate. Admin-only aggregate dashboard; no invasive tracking.
- Free seller plan 5% commission; proposed premium 3%, NGN 15000/month, 25000/two months, 150000/year. One 168-hour trial per verified seller; reminders, expiry to free, no deletion or automatic charges without authorization.
- Separate optional services: AI sales 10000/month, AI support 5000/month, AI descriptions 2500/month, promotion 2000/7 days, homepage feature 5000/7 days, customization 5000/month, market research 7500/month, AI ads 10000/month. Prices NGN, proposed. Implement real benefits before charging.
- Subscription payments from cleared seller earnings or verified external payment; atomic ledger, receipts, idempotency, revenue reporting, settlement reconciliation. Never debit pending funds.
- Complete seller identity verification, payment reconciliation, delivery, withdrawals, security, legal review, app packaging and end-to-end testing before launch.

## Release gates
Real billing and payouts remain disabled pending verification, compliance and testing. January 10 target is conditional. No background work or deployment is implied by this tracker. Update status only after actual implementation and verification.

## Seller analytics additions
- Basic seller-specific product views, favourites, store visits, followers and promotion impressions/clicks; advanced AI reports optional paid service.
- Count unique accounts separately from sessions and anonymous browsers. Report recent activity as an estimate, not exact online presence. Aggregate seller data only for their own store. Backend instrumentation and authorization pending.

## Joker AI product expansion
- One model-backed assistant with separately authorized CEO, seller and buyer tools; English/Pidgin, text first, optional voice and animated blue avatar later.
- External company SaaS: proposed NGN 15000 starter, 50000 business, 150000 professional, enterprise from 500000 monthly; validate costs and demand before charging.
- Tenant-isolated workspaces, authorization, usage quotas, cost monitoring, consent-based memory, audit logs, provider commercial terms and human approval for sensitive actions. Never share marketplace data with other tenants.
- External SaaS and autonomous tasks not implemented; prioritize reliable marketplace AI first.
