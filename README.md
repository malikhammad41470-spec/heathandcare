# Health and Care — Bilingual Healthcare & Hospital Management System

A full-stack, **100% offline-capable** Hospital & Specialist Medical Complex web platform designed for **Kot Sultan, District Layyah**. Built cleanly with **HTML5, CSS3, Tailwind CSS, Vanilla JavaScript, Node.js (Express.js v5), and MySQL (`mysql2/promise`)** — with zero PHP dependencies and bundled local fonts/assets.

---

## Key Features

- **Bilingual English (LTR) & Pakistani Urdu Nastaleeq (RTL)**:
  - Instant header language switcher persisted via browser storage and the `hc_lang` cookie (`includes/i18n.js`, `js/translations.js`).
  - Locally bundled `Noto Nastaliq Urdu` and `Noto Naskh Arabic` (`.woff2`) fonts in `fonts/` with an optical Nastaleeq typography scale in `css/custom.css`.
- **Conflict-Checked OPD Appointment Booking**:
  - Public and authenticated appointment booking validates doctor availability inside MySQL transactions and rejects conflicting `(doctor_id, appointment_date, appointment_time)` slots with HTTP `409`, issuing unique `HC-XXXXXX` tokens.
- **Role-Based Portals & Security**:
  - **Patient Portal (`/patient/dashboard`)**: View active OPD tokens, appointment history, prescriptions/medical records, cancel bookings, and manage profile details.
  - **Doctor Portal (`/doctor/dashboard`)**: Approve, reject, or complete assigned appointments, record diagnoses/prescriptions, and update availability.
  - **Admin Control Center (`/admin/dashboard`)**: Live MySQL KPIs, appointment management, doctor CRUD with portrait uploads (`multer` with JPG/PNG/WEBP magic-byte validation), patient management, contact inbox moderation, feedback, and site content settings.
  - Security stack includes `bcryptjs` password hashing (`$2y$`/`$2b$` compatible), `mysql2/promise` prepared statements, `crypto.timingSafeEqual()` CSRF verification, HTTP-only session cookies, and HTML output escaping.
- **Offline Interactive Clinical Tools (`js/app.js`)**:
  - Client-side keyword-driven **Symptom Triage** assistant supporting English and Urdu symptom inputs.
  - Instant **BMI Health Calculator** and specialist department filtering.

---

## Technology Stack

- **Frontend**: Semantic HTML5, CSS3, bundled Tailwind CSS (`js/tailwind.min.js`), Lucide Icons (`js/lucide.min.js`), Vanilla JavaScript (`ES6+`)
- **Backend**: Node.js (`Express.js v5`, `express-session`, `cookie-parser`, `bcryptjs`, `multer`)
- **Database**: MySQL 8.x (`InnoDB`, `utf8mb4_unicode_ci`) via `mysql2/promise`

---

## Project Structure

```text
health-and-care/
|-- server.js                         # Express 5 server, session store, static mounts & routing
|-- package.json                      # Project metadata, scripts & dependencies
|-- Start_Health_And_Care.bat         # One-click Windows launcher for Node.js server
|-- Health_and_Care_Project_Report.pdf# Formal IT-603 project documentation
|-- config/
|   `-- database.js                   # MySQL connection pool & withTransaction() helper
|-- includes/
|   |-- auth.js                       # Session security, CSRF protection, RBAC & Multer uploads
|   |-- i18n.js                       # Server-side EN/UR dictionary & RTL helpers
|   `-- layout.js                     # Shared header, language switcher & footer layout
|-- views/
|   |-- home.js                       # Dynamic landing page renderer
|   `-- home.template.html            # Bilingual landing page template
|-- routes/
|   |-- public.js                     # /, /about, /services, /doctors, /appointments, /contact
|   |-- auth.js                       # /auth/login, /auth/register, /auth/logout
|   |-- portals.js                    # /patient/dashboard, /doctor/dashboard
|   |-- admin.js                      # /admin/dashboard, doctors, patients, messages, content
|   `-- api.js                        # /api/csrf, /api/auth/*, /api/doctors, /api/appointments, ...
|-- css/
|   `-- custom.css                    # Custom styling, glassmorphism & Nastaleeq typography
|-- js/
|   |-- translations.js               # Client bilingual EN/UR dictionary & cookie persistence
|   |-- app.js                        # Symptom triage, BMI tool, booking modal & Fetch API logic
|   |-- tailwind.min.js               # Offline Tailwind CSS runtime
|   |-- lucide.min.js                 # Offline Lucide icons
|   `-- confetti.min.js               # Offline UI feedback effect
|-- fonts/                            # Offline NotoNastaliqUrdu-*.woff2 & NotoNaskhArabic-*.woff2
|-- images/                           # Doctor portraits & hospital media
|-- database/
|   `-- health_and_care.sql           # Normalized 8-table MySQL schema & seed records
|-- docs/                             # Report HTML source & application screenshots
`-- tests/
    `-- verify_node_app.js            # Automated full-stack Node.js + MySQL integration tests
```

---

## Database Schema (`health_and_care`)

Import `database/health_and_care.sql` into MySQL (`utf8mb4`). The normalized schema defines 8 tables:

- `users`
- `patients`
- `doctors`
- `appointments`
- `medical_records`
- `contact_messages`
- `feedback`
- `site_settings`

Default database settings in `config/database.js` (overridable via `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`):

- **Host**: `127.0.0.1`
- **Port**: `3306`
- **Database**: `health_and_care`
- **User**: `root`

---

## Setup & Running Locally

### 1. Start MySQL
Ensure your local MySQL server (e.g., WAMP MySQL or standalone MySQL 8.x) is running on port `3306`, and import `database/health_and_care.sql`.

> **Note**: WAMP only runs Apache and MySQL (`3306`) — it does **not** automatically start this Node.js app (`3000`). Run `server.js` with Node.js alongside MySQL.

### 2. Install Dependencies (first time only)
```bash
npm install
```

### 3. Start the Server
```bash
npm start
# or
node server.js
```
On Windows, you can also double-click `Start_Health_And_Care.bat`.

Once started, open **[http://localhost:3000/](http://localhost:3000/)** in your browser.

### 4. Run Integration Tests
```bash
npm test
```

---

## Main Routes & REST API

| Area | Endpoints |
| :--- | :--- |
| **Public Pages** | `GET /`, `GET /about`, `GET /services`, `GET /doctors`, `GET /appointments`, `POST /appointments`, `GET /contact`, `POST /contact` |
| **Authentication** | `GET/POST /auth/login`, `GET/POST /auth/register`, `GET/POST /auth/logout` |
| **Role Dashboards** | `GET/POST /patient/dashboard`, `GET/POST /doctor/dashboard`, `GET/POST /admin/dashboard`, `/admin/appointments`, `/admin/doctors`, `/admin/patients`, `/admin/messages`, `/admin/content` |
| **JSON REST API** | `GET /api/csrf`, `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/doctors`, `GET/POST /api/appointments`, `POST /api/contact`, `GET/POST /api/feedback` |
