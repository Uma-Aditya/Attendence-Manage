-- ════════════════════════════════════════════════════════════════
--  AttendAura — Dynamic Demo Data Seed Script
--  Run this in your Supabase SQL Editor AFTER setting up at least one user
--  in Supabase Auth. It will associate attendance records with the first
--  available profile.
-- ════════════════════════════════════════════════════════════════

do $$
declare
  v_year_id_1 uuid;
  v_year_id_2 uuid;
  v_sec_csea uuid;
  v_sec_cseb uuid;
  v_sec_ecea uuid;
  r_student record;
  r_session_id uuid;
  v_date date;
  v_subject text;
  v_days_back int;
  v_admin_id uuid;
begin
  -- Get the first registered administrator profile
  select id into v_admin_id from public.admin_profiles limit 1;

  -- 1. Insert years
  insert into public.years (label) values ('2024-25') on conflict (label) do nothing;
  insert into public.years (label) values ('2025-26') on conflict (label) do nothing;
  
  select id into v_year_id_1 from public.years where label = '2024-25';
  select id into v_year_id_2 from public.years where label = '2025-26';
  
  -- 2. Insert sections
  insert into public.sections (year_id, label) values (v_year_id_2, 'CSE-A') on conflict (year_id, label) do nothing;
  insert into public.sections (year_id, label) values (v_year_id_2, 'CSE-B') on conflict (year_id, label) do nothing;
  insert into public.sections (year_id, label) values (v_year_id_1, 'ECE-A') on conflict (year_id, label) do nothing;
  
  select id into v_sec_csea from public.sections where label = 'CSE-A' and year_id = v_year_id_2;
  select id into v_sec_cseb from public.sections where label = 'CSE-B' and year_id = v_year_id_2;
  select id into v_sec_ecea from public.sections where label = 'ECE-A' and year_id = v_year_id_1;
  
  -- 3. Insert students
  insert into public.students (roll_no, name, year_id, section_id)
  values 
    ('25CS001', 'Aarav Mehta', v_year_id_2, v_sec_csea),
    ('25CS002', 'Aditi Sharma', v_year_id_2, v_sec_csea),
    ('25CS003', 'Bhavya Patel', v_year_id_2, v_sec_csea),
    ('25CS004', 'Chirag Gupta', v_year_id_2, v_sec_csea),
    ('25CS005', 'Divya Nair', v_year_id_2, v_sec_csea)
  on conflict (roll_no) do nothing;
  
  insert into public.students (roll_no, name, year_id, section_id)
  values 
    ('25CS101', 'Ishaan Rao', v_year_id_2, v_sec_cseb),
    ('25CS102', 'Kavya Sen', v_year_id_2, v_sec_cseb),
    ('25CS103', 'Lokesh Reddy', v_year_id_2, v_sec_cseb)
  on conflict (roll_no) do nothing;
  
  insert into public.students (roll_no, name, year_id, section_id)
  values 
    ('24EC001', 'Neha Verma', v_year_id_1, v_sec_ecea),
    ('24EC002', 'Rahul Kumar', v_year_id_1, v_sec_ecea)
  on conflict (roll_no) do nothing;

  -- 4. Generate relative attendance sessions & records for last 10 days
  for v_days_back in 0..9 loop
    v_date := current_date - v_days_back;
    
    -- Skip weekends
    if extract(dow from v_date) not in (0, 6) then
      -- --- CSE-A ---
      v_subject := case (v_days_back % 3)
                     when 0 then 'Data Structures'
                     when 1 then 'DBMS'
                     else 'Computer Networks'
                   end;
      
      insert into public.attendance_sessions (section_id, date, subject, created_by)
      values (v_sec_csea, v_date, v_subject, v_admin_id)
      returning id into r_session_id;

      for r_student in (select id from public.students where section_id = v_sec_csea) loop
        insert into public.attendance_records (session_id, student_id, p1, p2, p3, p4, p5, p6, p7, marked_by, marked_at)
        values (
          r_session_id, 
          r_student.id,
          (random() > 0.12), -- ~88% present rate
          (random() > 0.12),
          (random() > 0.12),
          (random() > 0.12),
          (random() > 0.12),
          (random() > 0.12),
          (random() > 0.12),
          v_admin_id,
          now()
        );
      end loop;

      -- --- CSE-B ---
      v_subject := case (v_days_back % 2)
                     when 0 then 'Discrete Math'
                     else 'Operating Systems'
                   end;
      
      insert into public.attendance_sessions (section_id, date, subject, created_by)
      values (v_sec_cseb, v_date, v_subject, v_admin_id)
      returning id into r_session_id;

      for r_student in (select id from public.students where section_id = v_sec_cseb) loop
        -- Give one of the CSE-B students low attendance so they show up under Dips!
        declare
          v_roll text;
          v_abs_rate double precision;
        begin
          select roll_no into v_roll from public.students where id = r_student.id;
          if v_roll = '25CS101' then
            v_abs_rate := 0.45; -- ~55% attendance (shows under critical dips!)
          else
            v_abs_rate := 0.10;
          end if;
          
          insert into public.attendance_records (session_id, student_id, p1, p2, p3, p4, p5, p6, p7, marked_by, marked_at)
          values (
            r_session_id, 
            r_student.id,
            (random() > v_abs_rate),
            (random() > v_abs_rate),
            (random() > v_abs_rate),
            (random() > v_abs_rate),
            (random() > v_abs_rate),
            (random() > v_abs_rate),
            (random() > v_abs_rate),
            v_admin_id,
            now()
          );
        end;
      end loop;

      -- --- ECE-A ---
      v_subject := case (v_days_back % 2)
                     when 0 then 'Digital Electronics'
                     else 'Signals & Systems'
                   end;
      
      insert into public.attendance_sessions (section_id, date, subject, created_by)
      values (v_sec_ecea, v_date, v_subject, v_admin_id)
      returning id into r_session_id;

      for r_student in (select id from public.students where section_id = v_sec_ecea) loop
        insert into public.attendance_records (session_id, student_id, p1, p2, p3, p4, p5, p6, p7, marked_by, marked_at)
        values (
          r_session_id, 
          r_student.id,
          (random() > 0.08),
          (random() > 0.08),
          (random() > 0.08),
          (random() > 0.08),
          (random() > 0.08),
          (random() > 0.08),
          (random() > 0.08),
          v_admin_id,
          now()
        );
      end loop;

    end if;
  end loop;

end $$;
