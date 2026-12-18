-- EcoPark Africa · Project management dashboard (whole project + farm operations)
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Before running: create your login in Authentication > Users > Add user,
-- and put that same email address in the last statement of this file.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- members and roles
create table if not exists farm_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('admin','manager','staff','finance','member')),
  name text,
  created_at timestamptz not null default now()
);

create or replace function farm_role() returns text
language sql stable security definer set search_path = public as $$
  select role from farm_members where user_id = auth.uid()
$$;
create or replace function farm_is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from farm_members where user_id = auth.uid())
$$;
create or replace function farm_can_write() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(farm_role() in ('admin','manager','staff','finance'), false)
$$;

-- ---------------------------------------------------------------- settings (forecast assumptions)
create table if not exists settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- fish farm
create table if not exists tanks (
  id text primary key,
  kind text not null check (kind in ('nursery','growout')),
  volume_m3 numeric,
  sort int not null default 0
);

create table if not exists batches (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  tank_id text references tanks(id),
  stocked_on date not null,
  quantity int not null check (quantity >= 0),
  avg_weight_g numeric,
  source text,
  status text not null default 'active' check (status in ('active','harvested','closed')),
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists fish_logs (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  tank_id text references tanks(id),
  batch_id uuid references batches(id) on delete set null,
  deaths int default 0,
  feed_kg numeric,
  temp_c numeric,
  ph numeric,
  oxygen_mgl numeric,
  water_level_cm numeric,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists transfers (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  batch_id uuid references batches(id) on delete cascade,
  from_tank text references tanks(id),
  to_tank text references tanks(id),
  quantity int,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists weight_samples (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  batch_id uuid references batches(id) on delete cascade,
  sample_size int,
  avg_weight_g numeric not null,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists fish_harvests (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  batch_id uuid references batches(id) on delete set null,
  tank_id text references tanks(id),
  fish_count int,
  kg numeric not null,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- aquaponics
create table if not exists beds (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  system text check (system in ('raft','media','soil','other')),
  area_m2 numeric,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists plantings (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  bed_id uuid references beds(id) on delete set null,
  crop text not null,
  quantity int,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists crop_harvests (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  bed_id uuid references beds(id) on delete set null,
  crop text not null,
  kg numeric not null,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists water_tests (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  location text,
  ph numeric,
  ammonia_mgl numeric,
  nitrite_mgl numeric,
  nitrate_mgl numeric,
  temp_c numeric,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- agroforestry
create table if not exists tree_plantings (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  species text not null check (species in ('cacao','avocado','mango','orange','other')),
  quantity int not null,
  surviving int,
  location text,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists tree_yields (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  species text not null check (species in ('cacao','avocado','mango','orange','other')),
  kg numeric not null,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- apiculture
create table if not exists hives (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  location text,
  installed_on date,
  status text not null default 'empty' check (status in ('empty','occupied','strong','weak','absconded')),
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists hive_inspections (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  hive_id uuid references hives(id) on delete cascade,
  status text check (status in ('empty','occupied','strong','weak','absconded')),
  brood_ok boolean,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists honey_harvests (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  hive_id uuid references hives(id) on delete set null,
  kg numeric not null,
  moisture_pct numeric,
  batch_code text,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- money
create table if not exists sales (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  activity text not null check (activity in ('fish','aquaponics','agroforestry','honey','tourism','other')),
  product text,
  buyer text,
  quantity numeric,
  unit text,
  unit_price numeric,
  total numeric not null,
  payment_status text not null default 'paid' check (payment_status in ('paid','pending','partial')),
  invoice_ref text,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists expenses (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  area text not null check (area in ('land','legal_admin','infrastructure','fish','aquaponics','agroforestry','honey','tourism','website_marketing','staff','general')),
  category text not null check (category in ('land_purchase','legal_fees','construction','materials','equipment','feed','fingerlings',
     'seedlings','staff','energy','maintenance','transport','supplies','professional_services','marketing','loan_repayment','other')),
  kind text not null default 'running' check (kind in ('investment','running')),
  supplier text,
  amount numeric not null,               -- FCFA
  original_amount numeric,
  currency text check (currency in ('XAF','EUR','GBP','USD')),
  description text,
  paid boolean not null default true,
  receipt_ref text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- whole project: land, funding, budget
create table if not exists land_plots (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  purchased_on date,
  area_ha numeric,
  price numeric,                          -- FCFA
  fees numeric,                           -- notary, survey, registration (FCFA)
  seller text,
  title_status text not null default 'in_progress' check (title_status in ('in_progress','registered','pending_documents','disputed')),
  location text,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists funding (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  source_type text not null check (source_type in ('own_funds','partner','donation','grant','loan','sales_reinvested','other')),
  funder text,
  amount numeric not null,               -- FCFA
  original_amount numeric,
  currency text check (currency in ('XAF','EUR','GBP','USD')),
  area text check (area in ('land','legal_admin','infrastructure','fish','aquaponics','agroforestry','honey','tourism','website_marketing','staff','general')),
  status text not null default 'received' check (status in ('promised','received')),
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists budgets (
  id uuid primary key default gen_random_uuid(),
  area text not null check (area in ('land','legal_admin','infrastructure','fish','aquaponics','agroforestry','honey','tourism','website_marketing','staff','general')),
  year int not null,
  amount numeric not null,               -- FCFA
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- inventory
create table if not exists inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  unit text,
  min_level numeric default 0,
  activity text,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists inventory_moves (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  item_id uuid references inventory_items(id) on delete cascade,
  quantity numeric not null,          -- positive = received, negative = used
  reason text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- tasks and equipment
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  activity text,
  due_on date,
  assigned_to text,
  status text not null default 'todo' check (status in ('todo','doing','done')),
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

create table if not exists equipment_logs (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  equipment text not null,
  kind text not null check (kind in ('check','maintenance','breakdown','repair')),
  cost numeric,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- ---------------------------------------------------------------- audit trail
create table if not exists audit_log (
  id bigserial primary key,
  at timestamptz not null default now(),
  user_id uuid default auth.uid(),
  table_name text not null,
  row_id text,
  action text not null,
  old_row jsonb,
  new_row jsonb
);

create or replace function farm_audit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into audit_log(table_name, row_id, action, old_row, new_row)
  values (tg_table_name,
          coalesce((case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end)->>'id',
                   (case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end)->>'key'),
          tg_op,
          case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end,
          case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end);
  return null;
end $$;

-- ---------------------------------------------------------------- security: row level security on every table
do $$
declare t text;
begin
  foreach t in array array['settings','tanks','batches','fish_logs','transfers','weight_samples','fish_harvests',
    'beds','plantings','crop_harvests','water_tests','tree_plantings','tree_yields','hives','hive_inspections',
    'honey_harvests','sales','expenses','land_plots','funding','budgets','inventory_items','inventory_moves','tasks','equipment_logs']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists farm_read on %I', t);
    execute format('drop policy if exists farm_write on %I', t);
    execute format('create policy farm_read on %I for select to authenticated using (farm_is_member())', t);
    if t = 'settings' or t = 'tanks' then
      execute format('create policy farm_write on %I for all to authenticated using (farm_role() = ''admin'') with check (farm_role() = ''admin'')', t);
    else
      execute format('create policy farm_write on %I for all to authenticated using (farm_can_write()) with check (farm_can_write())', t);
    end if;
    execute format('drop trigger if exists farm_audit_trg on %I', t);
    execute format('create trigger farm_audit_trg after insert or update or delete on %I for each row execute function farm_audit()', t);
  end loop;
end $$;

alter table farm_members enable row level security;
drop policy if exists members_read on farm_members;
create policy members_read on farm_members for select to authenticated using (farm_is_member());
drop policy if exists members_admin on farm_members;
create policy members_admin on farm_members for all to authenticated using (farm_role() = 'admin') with check (farm_role() = 'admin');

alter table audit_log enable row level security;
drop policy if exists audit_read on audit_log;
create policy audit_read on audit_log for select to authenticated using (farm_role() in ('admin','manager'));

-- ---------------------------------------------------------------- starting data
insert into tanks(id, kind, volume_m3, sort) values
  ('N1','nursery',3.5,1),('N2','nursery',3.5,2),
  ('T1','growout',12,3),('T2','growout',12,4),('T3','growout',12,5),
  ('T4','growout',12,6),('T5','growout',12,7),('T6','growout',12,8)
on conflict (id) do nothing;

insert into settings(key, value) values
  ('forecast', '{"start_date": null, "stock_per_tank": 850, "survival": 0.85, "target_weight_kg": 0.8,
                 "cycle_months": 6, "price_per_kg": 2500, "fcr": 1.2, "feed_price_per_kg": 850,
                 "fingerling_price": 150, "annual_opex": 10900000}'::jsonb),
  ('alerts', '{"oxygen_min": 3, "temp_min": 22, "temp_max": 32, "ph_min": 6.5, "ph_max": 8.5,
               "deaths_pct_week": 2, "hive_inspection_days": 30, "harvest_warning_days": 14}'::jsonb)
on conflict (key) do nothing;

insert into hives(code, location, status)
select 'H' || lpad(n::text, 2, '0'), null, 'empty' from generate_series(1, 50) n
on conflict (code) do nothing;

insert into inventory_items(name, unit, min_level, activity)
select * from (values
  ('Fish feed', 'kg', 300::numeric, 'fish'),
  ('Fingerlings', 'fish', 0::numeric, 'fish'),
  ('Honey jars', 'jars', 50::numeric, 'honey'),
  ('Fuel (backup generator)', 'litres', 20::numeric, 'general')) v(name, unit, min_level, activity)
where not exists (select 1 from inventory_items);

-- ---------------------------------------------------------------- make yourself the administrator
-- Replace the email below if your login uses a different address.
insert into farm_members(user_id, role, name)
select id, 'admin', 'Jean-Paul' from auth.users where email = 'jnguegan@gmail.com'
on conflict (user_id) do update set role = 'admin';
