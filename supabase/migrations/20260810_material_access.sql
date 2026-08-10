create table if not exists public.material_access (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text not null,
  user_name text,
  material_slug text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  proof_path text not null,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewer_email text,
  unique (user_id, material_slug)
);

create index if not exists material_access_status_idx
  on public.material_access (status, submitted_at desc);

alter table public.material_access enable row level security;

revoke all on table public.material_access from anon;
grant select on table public.material_access to authenticated;
grant all on table public.material_access to service_role;

drop policy if exists "Users can view their own access" on public.material_access;
create policy "Users can view their own access"
  on public.material_access for select
  to authenticated
  using ((select auth.uid()) = user_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'payment-proofs',
  'payment-proofs',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Uploads and signed proof URLs only go through server routes using service_role.
-- Never expose SUPABASE_SERVICE_ROLE_KEY to browser code.
