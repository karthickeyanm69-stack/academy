-- Takshila IQ — Supabase Postgres Schema
-- Run this in Supabase Dashboard -> SQL Editor

-- 1. Director & HOD Profiles linked to Supabase Auth
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  academy_name text not null,
  director_name text not null,
  email text not null unique,
  role text not null default 'Academic Director',
  plan text not null default 'Growth Academy',
  city text not null default 'Kota',
  created_at timestamptz not null default now()
);

-- 2. Exam Cohorts (NEET UG, JEE Main, JEE Advanced)
create table if not exists public.cohorts (
  id text primary key,
  tag text not null,
  batch_name text not null,
  test_name text not null,
  cards jsonb not null,
  whatsapp_sample jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3. Student Diagnostics per Cohort
create table if not exists public.students (
  id bigint generated always as identity primary key,
  cohort_id text not null references public.cohorts (id) on delete cascade,
  roll_no text not null,
  name text not null,
  batch text not null,
  raw_score integer not null,
  max_score integer not null,
  negative_loss integer not null,
  predicted_air text not null,
  risk_flag text not null check (risk_flag in ('Top Ranker', 'Borderline', 'Guess Alert')),
  weak_unit text not null,
  created_at timestamptz not null default now()
);

-- 4. NCERT Chapter Mastery Heatmap
create table if not exists public.chapters (
  id bigint generated always as identity primary key,
  cohort_id text not null references public.cohorts (id) on delete cascade,
  subject text not null,
  chapter text not null,
  class_level text not null check (class_level in ('XI', 'XII')),
  accuracy numeric(5,2) not null,
  avg_neg_marks numeric(5,2) not null,
  status text not null check (status in ('Mastered', 'Watch', 'HOD Drill'))
);

-- 5. Uploaded OMR Scanner Batches
create table if not exists public.omr_batches (
  id text primary key,
  cohort_id text not null,
  test_name text not null,
  batch_name text not null,
  filename text not null,
  total_students integer not null,
  avg_score integer not null,
  max_score integer not null,
  avg_negative_drag numeric(6,2) not null,
  top_rankers_count integer not null,
  ai_summary text not null,
  ai_powered boolean not null default false,
  rows jsonb not null,
  uploaded_by_user_id uuid references auth.users (id) on delete set null,
  uploaded_by_email text,
  created_at timestamptz not null default now()
);

-- 6. Generated Monday HOD Remedial Drill Packs
create table if not exists public.remedial_drills (
  id text primary key,
  cohort_id text not null,
  subject text not null,
  chapter text not null,
  class_level text not null check (class_level in ('XI', 'XII')),
  batch_name text not null,
  question_count integer not null,
  questions jsonb not null,
  ai_powered boolean not null default false,
  created_by_user_id uuid references auth.users (id) on delete set null,
  created_by_email text,
  created_at timestamptz not null default now()
);

-- 7. WhatsApp Parent Scorecard Dispatch Logs
create table if not exists public.whatsapp_dispatches (
  id text primary key,
  cohort_id text not null,
  student_name text not null,
  parent_name text not null,
  language text not null,
  recipient_count integer not null,
  message_preview text not null,
  status text not null default 'Delivered' check (status in ('Delivered', 'Queued')),
  ai_powered boolean not null default false,
  created_by_user_id uuid references auth.users (id) on delete set null,
  created_by_email text,
  created_at timestamptz not null default now()
);

-- 8. Demo, Sunday Audit & Pricing Proposal Leads
create table if not exists public.leads (
  id text primary key,
  kind text not null check (kind in ('demo', 'audit', 'proposal')),
  source text not null,
  academy_name text not null,
  email text not null,
  phone text not null default '',
  student_count integer,
  branch_count integer,
  recommended_plan text,
  notes text not null default '',
  status text not null default 'New' check (status in ('New', 'Scheduled', 'Onboarded')),
  created_at timestamptz not null default now()
);

-- Indexes for fast filtering
create index if not exists idx_students_cohort on public.students (cohort_id);
create index if not exists idx_chapters_cohort on public.chapters (cohort_id);
create index if not exists idx_omr_batches_cohort_created on public.omr_batches (cohort_id, created_at desc);
create index if not exists idx_drills_cohort_created on public.remedial_drills (cohort_id, created_at desc);
create index if not exists idx_wa_cohort_created on public.whatsapp_dispatches (cohort_id, created_at desc);
create index if not exists idx_leads_created on public.leads (created_at desc);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.cohorts enable row level security;
alter table public.students enable row level security;
alter table public.chapters enable row level security;
alter table public.omr_batches enable row level security;
alter table public.remedial_drills enable row level security;
alter table public.whatsapp_dispatches enable row level security;
alter table public.leads enable row level security;

-- Public read policies for non-sensitive catalog / preview cohorts
drop policy if exists "Public cohorts read" on public.cohorts;
create policy "Public cohorts read" on public.cohorts for select using (true);

drop policy if exists "Public students read" on public.students;
create policy "Public students read" on public.students for select using (true);

drop policy if exists "Public chapters read" on public.chapters;
create policy "Public chapters read" on public.chapters for select using (true);

-- Authenticated director policies
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "Authenticated console read omr_batches" on public.omr_batches;
create policy "Authenticated console read omr_batches" on public.omr_batches
  for select using (auth.role() = 'authenticated');

drop policy if exists "Authenticated console read drills" on public.remedial_drills;
create policy "Authenticated console read drills" on public.remedial_drills
  for select using (auth.role() = 'authenticated');

drop policy if exists "Authenticated console read dispatches" on public.whatsapp_dispatches;
create policy "Authenticated console read dispatches" on public.whatsapp_dispatches
  for select using (auth.role() = 'authenticated');

drop policy if exists "Authenticated console manage leads" on public.leads;
create policy "Authenticated console manage leads" on public.leads
  for all using (auth.role() = 'authenticated');

