BEGIN;

WITH demo_user AS (
    INSERT INTO users (name, email, password_hash)
    VALUES (
        'Sweety Demo',
        'demo@sweety.test',
        '$2b$12$W7B7uhVnGTiIby8ctxoY7OZFlYpKMuYa5XE1A68/tTs/pCJZoDA9O'
    )
    ON CONFLICT (email) DO NOTHING
    RETURNING id
),
seed_dates AS (
    SELECT (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date AS today
)
INSERT INTO readings (user_id, date, slot, value)
SELECT demo_user.id, sample.date, sample.slot::enum_readings_slot, sample.value
FROM demo_user
CROSS JOIN seed_dates
CROSS JOIN LATERAL (VALUES
    (seed_dates.today, 'Morning (fasting)', 98),
    (seed_dates.today, 'After breakfast', 132),
    (seed_dates.today, 'After lunch', 141),
    (seed_dates.today, 'After dinner', 126),
    (date_trunc('month', seed_dates.today::timestamp)::date, 'Morning (fasting)', 102),
    (date_trunc('month', seed_dates.today::timestamp)::date - 1, 'Morning (fasting)', 96),
    (date_trunc('month', seed_dates.today::timestamp)::date - 1, 'After dinner', 129)
) AS sample(date, slot, value)
ON CONFLICT (user_id, date, slot) DO NOTHING;

COMMIT;
