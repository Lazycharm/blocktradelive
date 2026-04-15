create table if not exists public.profiles (
  id uuid primary key,
  email text unique not null,
  full_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  service_id bigint not null,
  service_name text not null,
  platform text,
  link text not null,
  quantity integer not null,
  cost_aed numeric(10,2) not null,
  currency_code text,
  payment_method text not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'cancelled', 'refunded')),
  transaction_ref text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.orders enable row level security;

create policy "Users can read own profile"
on public.profiles
for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = id);

create policy "Users can insert own profile"
on public.profiles
for insert
with check (auth.uid() = id);

create policy "Admins can read all profiles"
on public.profiles
for select
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role = 'admin'
));

create policy "Users can read own orders"
on public.orders
for select
using (auth.uid() = user_id);

create policy "Users can insert own orders"
on public.orders
for insert
with check (auth.uid() = user_id);

create policy "Admins can read all orders"
on public.orders
for select
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role = 'admin'
));

create policy "Admins can update any order"
on public.orders
for update
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role = 'admin'
));

create policy "Admins can update any profile"
on public.profiles
for update
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role = 'admin'
));
