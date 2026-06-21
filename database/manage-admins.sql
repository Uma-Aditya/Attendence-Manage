-- ════════════════════════════════════════════════════════════════
--  AttendAura — Admin Management Queries
--  Run these in Supabase SQL Editor > New Query
-- ════════════════════════════════════════════════════════════════

-- ── Add a new admin ───────────────────────────────────────────
-- Replace the values with the real email/password/name you want.
insert into public.admins (username, password, full_name)
values ('newadmin@school.edu', 'yourpassword', 'Dr. John Smith');

-- ── List all admins ───────────────────────────────────────────
select id, username, full_name, created_at from public.admins;

-- ── Change a password ─────────────────────────────────────────
update public.admins
set password = 'newpassword'
where username = 'admin@school.edu';

-- ── Delete an admin ───────────────────────────────────────────
delete from public.admins where username = 'oldadmin@school.edu';
