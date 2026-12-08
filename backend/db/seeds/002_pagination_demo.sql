BEGIN;

WITH demo_user AS (
    INSERT INTO users (name, email, password_hash)
    VALUES (
        'Sweety Pagination Demo',
        'pagination@sweety.test',
        '$2b$12$W7B7uhVnGTiIby8ctxoY7OZFlYpKMuYa5XE1A68/tTs/pCJZoDA9O'
    )
    ON CONFLICT (email) DO NOTHING
    RETURNING id
)
INSERT INTO readings (user_id, date, slot, value)
SELECT
    demo_user.id,
    (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date - (sample_number / 4),
    (ARRAY['Morning (fasting)', 'After breakfast', 'After lunch', 'After dinner'])[(sample_number % 4) + 1]::enum_readings_slot,
    85 + ((sample_number * 11) % 95)
FROM demo_user
CROSS JOIN generate_series(0, 49) AS samples(sample_number);

COMMIT;
