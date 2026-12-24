create table if not exists leads (
  id text primary key,
  name text not null,
  company text not null,
  phone text not null,
  email text not null,
  service text not null,
  project_size text not null,
  city text not null,
  details text not null,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);
