-- La Posta - esquema Supabase
-- Pegar en: Supabase Dashboard > SQL Editor > New query > Run
-- (Proyecto nuevo o existente: crea las tablas que usa el codigo, si no existen.)

create extension if not exists pgcrypto;

-- Comerciantes (id = id del usuario en auth.users)
create table if not exists public.merchants (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  business text,
  phone text,
  description text,
  department text,
  profile_pic text,
  store_logo text,
  instagram text,
  facebook text,
  youtube text,
  sitioweb text,
  created_at timestamptz not null default now()
);

-- Productos
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text,
  price numeric,
  description text,
  category text,
  condition text not null default 'nuevo',
  offer_price numeric,
  vendor_id uuid references public.merchants(id) on delete set null,
  vendor_name text,
  image_url text,
  image_base64 text,
  image_storage_path text,
  images jsonb not null default '[]'::jsonb,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Migracion para bases creadas antes de soportar varias fotos
alter table public.products add column if not exists images jsonb not null default '[]'::jsonb;

-- Reseñas (producto/vendedor, calificacion 1-5, comentario)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete cascade,
  vendor_id uuid references public.merchants(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  rating integer check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

-- Eventos de analytics (visitas, clicks, etc.)
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text,
  event_category text,
  event_label text,
  event_value numeric,
  user_session_id text,
  user_id uuid,
  page_url text,
  referrer text,
  user_agent text,
  device_type text,
  browser text,
  created_at timestamptz not null default now()
);

-- indices utiles para las consultas del frontend
create index if not exists products_published_created_idx on public.products (published, created_at desc);
create index if not exists products_vendor_idx on public.products (vendor_id);
create index if not exists reviews_vendor_idx on public.reviews (vendor_id);
create index if not exists reviews_product_idx on public.reviews (product_id);
create index if not exists analytics_type_created_idx on public.analytics_events (event_type, created_at desc);

-- RLS: politicas permisivas para anon/authenticated, igual que la app original
-- (la anon key va en el frontend). Endurecer con auth.uid() cuando se quiera.
alter table public.merchants enable row level security;
alter table public.products enable row level security;
alter table public.reviews enable row level security;
alter table public.analytics_events enable row level security;

drop policy if exists "la_posta_all_merchants" on public.merchants;
create policy "la_posta_all_merchants" on public.merchants
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "la_posta_all_products" on public.products;
create policy "la_posta_all_products" on public.products
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "la_posta_all_reviews" on public.reviews;
create policy "la_posta_all_reviews" on public.reviews
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "la_posta_all_analytics" on public.analytics_events;
create policy "la_posta_all_analytics" on public.analytics_events
  for all to anon, authenticated using (true) with check (true);

-- Bucket publico de imagenes de producto
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "la_posta_public_read" on storage.objects;
create policy "la_posta_public_read" on storage.objects
  for select to public using (bucket_id = 'product-images');

drop policy if exists "la_posta_upload" on storage.objects;
create policy "la_posta_upload" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'product-images');

drop policy if exists "la_posta_update" on storage.objects;
create policy "la_posta_update" on storage.objects
  for update to anon, authenticated using (bucket_id = 'product-images') with check (bucket_id = 'product-images');

drop policy if exists "la_posta_delete" on storage.objects;
create policy "la_posta_delete" on storage.objects
  for delete to anon, authenticated using (bucket_id = 'product-images');
