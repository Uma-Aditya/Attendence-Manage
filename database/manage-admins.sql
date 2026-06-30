-- ════════════════════════════════════════════════════════════════
--  AttendAura — Admin Management Queries
--  Run these in Supabase SQL Editor > New Query
-- ════════════════════════════════════════════════════════════════

-- ── Sync existing Auth users to admin_profiles ─────────────────
-- Run this if you created auth users through the Supabase dashboard
-- but their admin profiles were not created yet.
insert into public.admin_profiles (id, email)
select id, email from auth.users
on conflict (id) do nothing;

-- ── List all registered admin profiles ──────────────────────────
select id, email, full_name, created_at from public.admin_profiles;

-- ── Update an admin's full name ────────────────────────────────
update public.admin_profiles
set full_name = 'Dr. John Smith'
where email = 'admin@school.edu';

-- ── Delete an admin profile ────────────────────────────────────
-- Note: It is best to delete users from Supabase Auth UI directly,
-- which will cascade-delete their profile record here.
delete from public.admin_profiles where email = 'oldadmin@school.edu';
