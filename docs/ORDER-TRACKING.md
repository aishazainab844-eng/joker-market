# Joker Market Order Tracking

## Database work delivered

The existing `marketplace_orders` and `marketplace_order_items` tables remain the source of truth. This change adds an append-only tracking timeline without replacing the checkout or Paystack flow.

### New table

`public.jm_order_tracking_events`

- Stores payment, delivery-status, tracking-number, and delivery-estimate changes.
- Events are created automatically by a database trigger when the corresponding order fields change.
- Buyers, the order's seller, and admins can read an order's events.
- Direct client writes are revoked; the event history is not editable through the Data API.

### New RPC

`jm_set_order_tracking_details(p_order_id, p_tracking_number, p_expected_delivery_at)`

Call through Supabase JS:

```js
const { error } = await supabase.rpc("jm_set_order_tracking_details", {
  p_order_id: orderId,
  p_tracking_number: trackingNumber || null,
  p_expected_delivery_at: expectedDeliveryAt || null
});
```

The RPC requires a signed-in seller who owns the order or an admin. It only accepts verified paid orders, refuses cancelled orders, validates tracking-number length, and rejects past delivery estimates.

### Existing status RPC

Seller delivery progression remains controlled by the existing `update_my_order_status` RPC. Allowed transitions are:

1. `not_shipped` → `confirmed`
2. `confirmed` → `processing`
3. `processing` → `shipped`

Buyer delivery confirmation remains a separate buyer-only action. The 72-hour seller-funds hold must not be bypassed by a seller status update.

## Important integration notes

- Fetch `jm_order_tracking_events` filtered by `order_id`, ordered by `created_at` ascending, to render the buyer timeline.
- Never treat a test payment (`test_paid`) as real money or enable real seller withdrawals from it.
- Do not mark an order delivered merely because a seller enters a tracking number.
- Paystack verification must remain server-side and must validate the provider reference, amount, and currency before a real order becomes paid.
- The storefront now adds an **Add / update tracking** action to eligible paid seller orders and calls the new RPC. The buyer's **Track order** dialog reads the new event timeline and falls back to the legacy order-status history for older orders. The frontend still needs a live signed-in seller/buyer walkthrough before this feature can be called fully acceptance-tested.
