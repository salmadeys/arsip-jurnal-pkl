-- 1) Jalankan dulu di Supabase > SQL Editor untuk akun Salma
create table public.anggota (
  email text primary key,
  slug text unique not null check (slug in ('salma', 'zahra'))
);

insert into public.anggota values
  ('salmadesyagita57@gmail.com', 'salma'),
  ('zahra-belum-ada@placeholder.local', 'zahra');

create table public.pkl_data (
  slug text primary key references public.anggota(slug),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.anggota enable row level security;
alter table public.pkl_data enable row level security;

revoke all on public.anggota, public.pkl_data from anon, authenticated;
grant select on public.anggota to authenticated;
grant select, insert, update on public.pkl_data to authenticated;

create policy "lihat diri sendiri" on public.anggota for select to authenticated
  using (email = auth.jwt()->>'email');

create policy "anggota tim boleh membaca" on public.pkl_data for select to authenticated
  using (exists (select 1 from public.anggota a where a.email = auth.jwt()->>'email'));

create policy "tambah data sendiri" on public.pkl_data for insert to authenticated
  with check (slug = (select a.slug from public.anggota a where a.email = auth.jwt()->>'email'));

create policy "ubah data sendiri" on public.pkl_data for update to authenticated
  using (slug = (select a.slug from public.anggota a where a.email = auth.jwt()->>'email'))
  with check (slug = (select a.slug from public.anggota a where a.email = auth.jwt()->>'email'));