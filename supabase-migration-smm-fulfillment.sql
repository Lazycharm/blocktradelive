-- Adds real fulfillment tracking to orders: which SMM provider order this
-- maps to, once an admin approves payment and it's actually placed.
alter table public.orders
  add column if not exists smm_order_id text,
  add column if not exists fulfillment_error text,
  add column if not exists approved_at timestamptz;

create index if not exists idx_orders_smm_order_id on public.orders (smm_order_id) where smm_order_id is not null;
