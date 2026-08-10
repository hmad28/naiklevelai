create table if not exists material_access (
  id uuid primary key,
  user_email text not null,
  user_name text,
  material_slug text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewer_email text,
  unique (user_email, material_slug)
);

create index if not exists material_access_status_submitted_idx
  on material_access (status, submitted_at desc);

create index if not exists material_access_email_idx
  on material_access (lower(user_email));
