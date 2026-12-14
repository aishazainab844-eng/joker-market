# Joker Market Logistics Dashboard

## First operating hub
- Proposed hub: Lokoja, Kogi State.
- Warehouse model: partner-operated facility; no Joker Market warehouse lease or fleet is assumed.
- Partner status: Movnn account created by the business owner; commercial consolidation capability, Lokoja service terms, API access, branding permission, insurance, and pricing remain unconfirmed.
- No live Movnn API credentials are stored in the repository.

## Dashboard
- Admin-only page: `/logistics.html`
- Admin navigation entry: **Logistics & fulfilment**
- Supabase tables:
  - `jm_fulfillment_groups`: one consolidation group per paid marketplace checkout.
  - `jm_fulfillment_parcels`: separate inbound parcel record for each seller order in the checkout.
  - `jm_logistics_cost_entries`: itemised partner costs, buyer delivery contribution, and Joker Market subsidy records.
  - `jm_delivery_partner_settings`: partner connection state, automatic-payment switch, per-delivery cap, low-balance alert, and cached wallet balance (balance remains blank until partner API sync).
  - `jm_delivery_payment_jobs`: idempotent delivery payment requests and partner references/statuses. Admin-only RLS is enabled.
- Creation RPC: `jm_admin_create_fulfillment_group(p_checkout_id)`; requires admin role and a verified paid checkout, and creates parcel records from the checkout's seller orders.

## Operating safeguards
- Existing marketplace checkout, Paystack verification, seller ledger, and 72-hour seller funds hold remain unchanged.
- Logistics costs are recorded separately from seller earnings.
- Subsidy cannot exceed the recorded actual logistics cost.
- Do not promise a flat nationwide delivery fee. Use actual route/weight/partner quotes.
- Do not mark a group delivered until the carrier confirms delivery and the buyer's confirmation flow remains intact.
- Multi-seller consolidation must be enabled operationally only after the warehouse confirms it can receive, identify, inspect, combine, and dispatch different sellers' products under an agreed Joker Market process.

## Not yet connected
- Movnn API/webhook integration and live wallet-balance sync.
- Automatic payment execution is intentionally locked while the partner is `not_connected`; the database rejects queued/processing/paid jobs unless a verified connected state, enabled switch, and payment cap are present.
- The dashboard can record a partner quote and payment request for audit, but it does not debit money.
- Automated live delivery quotes and booking.
- Warehouse proof-of-receipt image uploads.
- Buyer-facing multi-parcel tracking presentation.
- Live end-to-end acceptance test with one Lagos seller, one Abuja seller, Lokoja hub, and Kogi buyer.

## Test plan
1. Admin signs in at `/logistics.html`; non-admin accounts must be denied.
2. Confirm paid checkout appears in the creation selector; unpaid/test payments must not.
3. Create one group and verify each seller order creates one parcel.
4. Update inbound tracking, received quantity, inspection result, group status, and outbound tracking.
5. Record partner cost, buyer contribution, and subsidy; verify totals and subsidy cap.
6. Open **Partner wallet & auto-pay**; verify Movnn shows `not connected`, automatic payments are disabled, wallet balance is unsynced, and a quoted request is recorded without a debit.
7. Confirm seller wallet balances and existing order/payment states are unchanged.
8. Perform a physical test only after a signed partner agreement and a written quotation.
