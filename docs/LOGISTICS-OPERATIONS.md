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
- Creation RPC: `jm_admin_create_fulfillment_group(p_checkout_id)`; requires admin role and a verified paid checkout, and creates parcel records from the checkout's seller orders.

## Operating safeguards
- Existing marketplace checkout, Paystack verification, seller ledger, and 72-hour seller funds hold remain unchanged.
- Logistics costs are recorded separately from seller earnings.
- Subsidy cannot exceed the recorded actual logistics cost.
- Do not promise a flat nationwide delivery fee. Use actual route/weight/partner quotes.
- Do not mark a group delivered until the carrier confirms delivery and the buyer's confirmation flow remains intact.
- Multi-seller consolidation must be enabled operationally only after the warehouse confirms it can receive, identify, inspect, combine, and dispatch different sellers' products under an agreed Joker Market process.

## Not yet connected
- Movnn API/webhook integration.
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
6. Confirm seller wallet balances and existing order/payment states are unchanged.
7. Perform a physical test only after a signed partner agreement and a written quotation.
