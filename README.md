# AttendAura Attendance Management System

AttendAura is a modern, web-based attendance tracking and management application designed for academic environments. Built with a modular component architecture, it leverages Supabase for secure data storage, authentication, and authorization.

---

## Key Features

* **Secure Authentication:** Built on standard Supabase Auth with Row-Level Security (RLS) policies.
* **Attendance Auditing:** Tracks when records are created or edited and associates them with the authenticated administrator profile.
* **XSS Protection:** Automatic HTML escaping on all dynamic user-controlled inputs.
* **Optimized Data Access:** Memory-grouped queries to eliminate N+1 fetch patterns.
* **Task Board:** Integrated Kanban board for planning admin duties.
* **Import & Export:** Excel roster importing and CSV reporting exports.

---

## Directory Structure

* **`src/`**: Core application logic.
  * **`src/main.js`**: Central bootstrap and navigation router.
  * **`src/components/`**: Reusable templates (login, sidebar, topbar, modals).
  * **`src/pages/`**: View-specific controllers and templates.
  * **`src/utils/`**: Helper utilities (date formatter, sanitization, export scripts).
* **`database/`**: SQL blueprints.
  * **`database/schema.sql`**: Production schema with RLS policies and user profile trigger.
  * **`database/seed.sql`**: Optional SQL script to seed mock data.
* **`supabase-config.js`**: Supabase client initialization.
* **`index.html`**: Host markup.
* **`style.css`**: Styling directives.

---

## Setup Instructions

### 1. Database Setup
1. Create a new project in the [Supabase Dashboard](https://supabase.com).
2. Open the **SQL Editor** in your Supabase project.
3. Copy and run the queries in [database/schema.sql](file:///h:/Attendence-Manage-main/Attendence-Manage-main/database/schema.sql) to set up tables, indices, and RLS rules.
4. Set up an administrator user under the **Authentication > Users** tab in Supabase.
5. (Optional) Run the query in [database/seed.sql](file:///h:/Attendence-Manage-main/Attendence-Manage-main/database/seed.sql) to populate mock data for testing.

### 2. Environment Configuration
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Populate `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with your project's credentials.

### 3. Local Development
Run the local dev server using:
```bash
npm install
npm run dev
```

---

## Automated Testing

To run the unit tests:
```bash
npm run test
```
