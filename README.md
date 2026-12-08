# Sweety — Blood Glucose Tracker

Sweety is a React app for recording up to four blood glucose readings per day. It uses a Node.js and Express API, PostgreSQL, and cookie-based sessions. Each user can manage only their own readings and reports.

## Local setup

Use Node.js 24, PostgreSQL with `psql`, and npm. The frontend uses pnpm 12.26.0, which the commands below launch through `npx`.

### Database and API

From `backend`, copy `.env.example` to `.env`. Set `DATABASE_URL` to your PostgreSQL connection URL and `SESSION_SECRET` to a random secret. For example, generate a secret with `node -p "require('node:crypto').randomBytes(32).toString('hex')"`. Keep `.env` local.

From the `backend` folder, run the following. Replace `postgres` with your PostgreSQL username if needed. Run `createdb` and the migration once per new database.

```sh
npm ci
createdb -h localhost -U postgres sweety
psql -h localhost -U postgres -d sweety -v ON_ERROR_STOP=1 -f db/migrations/001_create_users_and_readings.sql
psql -h localhost -U postgres -d sweety -v ON_ERROR_STOP=1 -f db/seeds/001_demo_data.sql
psql -h localhost -U postgres -d sweety -v ON_ERROR_STOP=1 -f db/seeds/002_pagination_demo.sql
npm start
```

The API listens on `http://localhost:3000`. If PowerShell blocks the npm or npx launchers, use `npm.cmd` or `npx.cmd` in the commands above and below.

### Frontend

In a second terminal, from `frontend`:

```sh
npx --yes pnpm@12.26.0 install --frozen-lockfile
npx --yes pnpm@12.26.0 dev
```

Open the address Vite prints, normally `http://localhost:5173`. Its development proxy forwards `/api` to the backend on port 3000.

### Tests and build

Run `npm test` from `backend`. The automated tests cover glucose bounds, invalid and future dates, slot limits, report ranges, summary rounding, and empty reports. They run without a database. Run `npx --yes pnpm@12.26.0 build` from `frontend` to check the production build.

## Demo accounts

Both sample accounts use the local demo password `SweetyDemo123!`.

| Email | What to try |
| --- | --- |
| `demo@sweety.test` | Daily, month-to-date, and previous-month reports. Select the UTC date when you ran the seed. |
| `pagination@sweety.test` | Browse 50 readings in pages of 20, 20, and 10. Search for `After lunch` to see matches from across the full list. |

## Features

- Register and log in with a bcrypt-hashed password. A PostgreSQL-backed session keeps the user signed in on reload.
- Add, view, edit, and delete readings. Glucose values must be whole numbers from 40 to 600 mg/dl. Each date allows one reading in each of four slots, and future dates are rejected.
- View the highest, lowest, average, and count for the selected day, month to date, or previous calendar month. Daily reports list readings by slot. For 15 October, the month-to-date range is 1–15 October and the monthly range is 1–30 September.
- Browse or search paginated readings. The Monthly report includes a Recharts line chart by time slot.

## Screenshots

- [Login](docs/screenshots/login.png)
- [Reading history and pagination](docs/screenshots/readings.png)
- [Monthly report and glucose chart](docs/screenshots/monthly-report.png)

See [Implementation coverage and bonus features](docs/implementation-coverage.md) for the feature checklist and demo steps.

## Notes

- Date-only values use `YYYY-MM-DD`. UTC defines today for reading validation and sample data.
- The app uses the PostgreSQL session store and the demo seeds are intended for local review.
- With more time, I’d add automated browser coverage for sign-in, cross-account access, and the full reading edit/delete flow, and improve accessibility testing across devices.
