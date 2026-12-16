# AttendAura : Academic Attendance Management System

AttendAura is a web-based attendance tracking and academic administration application built for colleges and educational institutions. It provides administrators with tools to manage academic years and sections, bulk-import student rosters from spreadsheets, mark 7-period daily attendance, inspect and edit historical records, and export attendance reports.

## Overview

Traditional paper-based or spreadsheet-only attendance tracking makes it difficult to aggregate period-wise attendance across sections and identify students falling below institutional attendance thresholds. AttendAura centralizes student rosters and 7-period daily attendance (morning periods P1–P4 and afternoon periods P5–P7) in a Supabase PostgreSQL backend with a browser-based single-page interface.

## Features

### Implemented
- **Authentication:** Email and password login powered by Supabase Auth (`signInWithPassword`, `signOut`, and session state listener).
- **Academic Structure Management:** Create and manage academic years (`years`) and class sections (`sections`).
- **Student Roster & Bulk Import:** Add students individually or import rosters from `.xlsx` / `.csv` files using SheetJS (`xlsx`) with a pre-import preview.
- **7-Period Attendance Marking:** Mark daily attendance across periods P1–P7, including quick absentee entry by roll-number suffix (`roll_suffix`).
- **Record Viewing & Editing:** Browse historical `attendance_sessions` and update individual period records with audit metadata (`marked_by`, `marked_at`, `last_edited_by`, `last_edited_at`).
- **Reports & CSV Export:** Generate section-level, student-level, and low-attendance reports using PostgreSQL views (`attendance_summary`, `student_attendance_pct`) and export results to CSV.
- **Input Sanitization & Unit Tests:** HTML escaping helpers (`src/utils/sanitize.js`) and Vitest unit tests (`src/utils/attendance.test.js`).

### Client-Only / Partially Implemented
- **Task Board (`src/pages/calendar.js`):** Kanban-style task board persists only to browser `localStorage` (`attendaura_kanban_v2`), not Supabase.
- **Settings (`src/pages/settings.js`):** Institution name, attendance threshold, and period timings are stored in browser `localStorage` (`attendaura_settings`).
- **Unused UI Prototype Files:** `components/ui/` (`.tsx`), `lib/utils.ts`, and `src/components/Doodles.jsx` exist in the repository as unused React/TypeScript files; the active application uses vanilla ES modules and raw HTML templates without a React runtime.

## Technology Stack

- **Frontend:** Vanilla JavaScript (ES Modules), HTML5, CSS3, Tailwind CSS (loaded via Play CDN)
- **Client Libraries (CDN):** SheetJS `xlsx` (`0.18.5`), FileSaver.js (`2.0.5`), `@supabase/supabase-js` (`2.49.4` via `esm.sh` in `supabase-config.js`)
- **Backend / Database:** Supabase (PostgreSQL + Auth)
- **Build & Testing (`package.json`):** Vite (`^5.2.0`), Vitest (`^4.1.9`), `@supabase/supabase-js` (`^2.99.1`)

## Project Folder Structure

```text
Attendence-Manage/
├── .env.example                  # Environment variable template
├── CNAME                         # Custom domain configuration
├── PROJECT_AUDIT_PLAN.md         # Internal architecture and security audit notes
├── README.md
├── index.html                    # Main HTML shell and CDN script imports
├── package.json                  # Project manifest and Vite/Vitest scripts
├── style.css                     # Custom application styles
├── supabase-config.js            # Supabase client initialization
├── components/ui/                # Unused TSX UI prototype components
├── database/
│   ├── schema.sql                # Tables, triggers, views, and RLS policies
│   ├── seed.sql                  # Sample seed data
│   └── manage-admins.sql         # Admin profile management queries
├── lib/utils.ts                  # Unused TypeScript utility file
├── src/
│   ├── main.js                   # Application bootstrap and auth state routing
│   ├── state.js                  # Shared client-side state
│   ├── components/               # Login, sidebar, topbar, modals, unused Doodles.jsx
│   ├── pages/                    # Dashboard, mark-attendance, view-records, students,
│   │                             # manage-classes, reports, calendar, settings
│   └── utils/                    # Date, export, sanitize, toast, confirm, attendance.test.js
└── test_data/
    ├── comprehensive_students.csv
    └── sample_students.csv
```

## Prerequisites

- Node.js and npm
- A Supabase project (PostgreSQL database + Auth enabled)

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Uma-Aditya/Attendence-Manage.git
   cd Attendence-Manage
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables by copying `.env.example` to `.env`:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Set up the database in the Supabase SQL Editor:
   - Run `database/schema.sql` to create tables (`admin_profiles`, `years`, `sections`, `students`, `attendance_sessions`, `attendance_records`), triggers (`handle_new_user`), and views (`attendance_summary`, `student_attendance_pct`).
   - Optionally run `database/seed.sql` for sample data.
   - Create an authenticated admin user in Supabase Auth (or use `database/manage-admins.sql` as needed).

## How to Run

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run unit tests:

```bash
npm run test
```

*Note: Setup and runtime commands are documented from `package.json` and `database/schema.sql`; they have not been executed against a live Supabase instance during this documentation pass.*

## Known Limitations

- **Permissive RLS Policies:** `database/schema.sql` grants `for all to authenticated using (true) with check (true)` across core tables without role-based or ownership-based restrictions.
- **Mixed Dependency Loading:** `supabase-config.js` imports `@supabase/supabase-js@2.49.4` from `esm.sh` CDN rather than the `@supabase/supabase-js` (`^2.99.1`) package listed in `package.json`, and `index.html` relies on external CDNs for Tailwind CSS, SheetJS, and FileSaver.
- **Local-Only Persistence for Secondary Modules:** The Kanban task board (`calendar.js`) and institutional settings (`settings.js`) are not synced to Supabase.
- **Audit Notes:** `PROJECT_AUDIT_PLAN.md` documents known security and architecture gaps in the current codebase.

## License

No license file is currently present in this repository.
