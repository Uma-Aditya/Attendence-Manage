-- ════════════════════════════════════════════════════════════════
--  AttendAura — Complete Supabase Database Schema
--  Run this entire file in your Supabase SQL Editor (one shot).
--  Project: xiiusypomdkwhrfkbnhb
-- ════════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────────
-- 0. EXTENSIONS & FUNCTIONS
-- ────────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ════════════════════════════════════════════════════════════════
-- 1. ADMIN PROFILES (linked to Supabase Auth users)
-- ════════════════════════════════════════════════════════════════
create table if not exists public.admin_profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  full_name   text,
  created_at  timestamptz default now()
);

-- Row-Level Security: Only authenticated users can read/update profiles
alter table public.admin_profiles enable row level security;

drop policy if exists "Allow authenticated users to read profiles" on public.admin_profiles;
create policy "Allow authenticated users to read profiles"
  on public.admin_profiles for select
  to authenticated
  using (true);

drop policy if exists "Allow user to update own profile" on public.admin_profiles;
create policy "Allow user to update own profile"
  on public.admin_profiles for update
  to authenticated
  using (auth.uid() = id);

-- Trigger to automatically create admin_profile when a new user signs up in auth.users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.admin_profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ════════════════════════════════════════════════════════════════
-- 2. YEARS  (e.g. "2023-27", "2024-28")
-- ════════════════════════════════════════════════════════════════
create table if not exists public.years (
  id         uuid primary key default uuid_generate_v4(),
  label      text not null unique,
  created_at timestamptz default now()
);

alter table public.years enable row level security;

drop policy if exists "Authenticated users full access to years" on public.years;
create policy "Authenticated users full access to years"
  on public.years for all
  to authenticated
  using (true)
  with check (true);


-- ════════════════════════════════════════════════════════════════
-- 3. SECTIONS  (e.g. "CSE-A", "ECE-B")
-- ════════════════════════════════════════════════════════════════
create table if not exists public.sections (
  id         uuid primary key default uuid_generate_v4(),
  year_id    uuid not null references public.years(id) on delete cascade,
  label      text not null,
  created_at timestamptz default now(),
  unique (year_id, label)
);

alter table public.sections enable row level security;

drop policy if exists "Authenticated users full access to sections" on public.sections;
create policy "Authenticated users full access to sections"
  on public.sections for all
  to authenticated
  using (true)
  with check (true);


-- ════════════════════════════════════════════════════════════════
-- 4. STUDENTS
-- ════════════════════════════════════════════════════════════════
create table if not exists public.students (
  id          uuid primary key default uuid_generate_v4(),
  roll_no     text not null unique,
  roll_suffix text generated always as (right(roll_no, 2)) stored,
  name        text not null,
  year_id     uuid references public.years(id)    on delete set null,
  section_id  uuid references public.sections(id) on delete set null,
  created_at  timestamptz default now()
);

create index if not exists idx_students_section on public.students(section_id);
create index if not exists idx_students_year    on public.students(year_id);

alter table public.students enable row level security;

drop policy if exists "Authenticated users full access to students" on public.students;
create policy "Authenticated users full access to students"
  on public.students for all
  to authenticated
  using (true)
  with check (true);


-- ════════════════════════════════════════════════════════════════
-- 5. ATTENDANCE_SESSIONS
-- ════════════════════════════════════════════════════════════════
create table if not exists public.attendance_sessions (
  id          uuid primary key default uuid_generate_v4(),
  section_id  uuid not null references public.sections(id) on delete cascade,
  date        date not null,
  subject     text,
  created_by  uuid references public.admin_profiles(id) on delete set null,
  created_at  timestamptz default now()
);

create index if not exists idx_sessions_section on public.attendance_sessions(section_id);
create index if not exists idx_sessions_date    on public.attendance_sessions(date);

alter table public.attendance_sessions enable row level security;

drop policy if exists "Authenticated users full access to sessions" on public.attendance_sessions;
create policy "Authenticated users full access to sessions"
  on public.attendance_sessions for all
  to authenticated
  using (true)
  with check (true);


-- ════════════════════════════════════════════════════════════════
-- 6. ATTENDANCE_RECORDS
-- ════════════════════════════════════════════════════════════════
create table if not exists public.attendance_records (
  id              uuid primary key default uuid_generate_v4(),
  session_id      uuid not null references public.attendance_sessions(id) on delete cascade,
  student_id      uuid not null references public.students(id)            on delete cascade,
  p1              boolean default true,
  p2              boolean default true,
  p3              boolean default true,
  p4              boolean default true,
  p5              boolean default true,
  p6              boolean default true,
  p7              boolean default true,
  marked_by       uuid references public.admin_profiles(id) on delete set null,
  marked_at       timestamptz,
  last_edited_by  uuid references public.admin_profiles(id) on delete set null,
  last_edited_at  timestamptz,
  created_at      timestamptz default now(),
  unique (session_id, student_id)
);

create index if not exists idx_records_session on public.attendance_records(session_id);
create index if not exists idx_records_student on public.attendance_records(student_id);

alter table public.attendance_records enable row level security;

drop policy if exists "Authenticated users full access to records" on public.attendance_records;
create policy "Authenticated users full access to records"
  on public.attendance_records for all
  to authenticated
  using (true)
  with check (true);


-- ════════════════════════════════════════════════════════════════
-- 7. HELPFUL VIEWS
-- ════════════════════════════════════════════════════════════════

-- View: attendance_summary — per session stats
create or replace view public.attendance_summary as
select
  s.id          as session_id,
  s.date,
  s.subject,
  sec.label     as section,
  y.label       as year,
  count(r.id)   as total_students,
  sum(case when (r.p1 or r.p2 or r.p3 or r.p4 or r.p5 or r.p6 or r.p7) then 1 else 0 end) as present_count,
  sum(case when not (r.p1 or r.p2 or r.p3 or r.p4 or r.p5 or r.p6 or r.p7) then 1 else 0 end) as absent_count,
  round(
    100.0 * sum(case when (r.p1 or r.p2 or r.p3 or r.p4 or r.p5 or r.p6 or r.p7) then 1 else 0 end)
    / nullif(count(r.id), 0), 1
  ) as attendance_pct
from public.attendance_sessions s
join public.sections sec on sec.id = s.section_id
join public.years y      on y.id = sec.year_id
left join public.attendance_records r on r.session_id = s.id
group by s.id, s.date, s.subject, sec.label, y.label;

-- View: student_attendance_pct — overall per-student attendance
create or replace view public.student_attendance_pct as
select
  st.id,
  st.roll_no,
  st.name,
  sec.label  as section,
  y.label    as year,
  count(r.id) * 7                                as total_periods,
  (
    coalesce(sum(r.p1::int),0) + coalesce(sum(r.p2::int),0) +
    coalesce(sum(r.p3::int),0) + coalesce(sum(r.p4::int),0) +
    coalesce(sum(r.p5::int),0) + coalesce(sum(r.p6::int),0) +
    coalesce(sum(r.p7::int),0)
  )                                              as present_periods,
  round(
    100.0 * (
      coalesce(sum(r.p1::int),0) + coalesce(sum(r.p2::int),0) +
      coalesce(sum(r.p3::int),0) + coalesce(sum(r.p4::int),0) +
      coalesce(sum(r.p5::int),0) + coalesce(sum(r.p6::int),0) +
      coalesce(sum(r.p7::int),0)
    ) / nullif(count(r.id) * 7, 0), 1
  )                                              as attendance_pct
from public.students st
join public.sections sec  on sec.id = st.section_id
join public.years y       on y.id = st.year_id
left join public.attendance_records r on r.student_id = st.id
group by st.id, st.roll_no, st.name, sec.label, y.label;
