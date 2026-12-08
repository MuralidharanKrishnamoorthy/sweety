# Implementation coverage and bonus features

## Bonus features implemented

| Feature | What we implemented | How to verify |
| --- | --- | --- |
| Paginated reading history | The API returns 20 readings per page, ordered newest first. The UI lets users move between pages. | Sign in as `pagination@sweety.test` and open the reading history. The 50 seeded readings span three pages of 20, 20, and 10. [Screenshot](screenshots/readings.png) |
| Search across readings | Case-insensitive search matches the date, time slot, or glucose value. The API filters the user's full reading history before applying pagination. | In the same account, search for `After lunch`. |
| Monthly glucose chart | The Monthly report uses Recharts to plot the previous calendar month's readings, with one line per time slot and tooltips showing the date and glucose value. | Sign in as `demo@sweety.test`, select the UTC date when the seed ran, and open the Monthly report. [Screenshot](screenshots/monthly-report.png) |

The original bonus rubric was unavailable during this review. The table records the implemented features visible in the repository, and exact rubric wording and point values remain unverified.

## Core features covered

| Area | Implementation |
| --- | --- |
| Accounts | Registration, sign-in, and sign-out. Passwords are hashed with bcrypt, sessions are stored in PostgreSQL, and users can access only their own readings and reports. [Login screenshot](screenshots/login.png) |
| Glucose readings | Add, view, edit, and delete readings. Each date supports one reading per slot for morning fasting, after breakfast, after lunch, and after dinner. Values must be whole numbers from 40 to 600 mg/dl, and future dates are rejected. |
| Reports | Daily, month-to-date, and previous-calendar-month reports show the highest, lowest, average, and count. The daily report lists readings by time slot. |
| Local setup and verification | PostgreSQL migration, demo seeds, and backend tests for reading validation and report calculations. The README includes setup, demo credentials, and test and build commands. |

See the [README](../README.md) to set up the app and load both demo accounts.
