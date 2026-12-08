BEGIN;

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash VARCHAR(60) NOT NULL
);

CREATE TYPE enum_readings_slot AS ENUM (
    'Morning (fasting)',
    'After breakfast',
    'After lunch',
    'After dinner'
);

CREATE TABLE readings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users (id) ON DELETE RESTRICT,
    date DATE NOT NULL,
    slot enum_readings_slot NOT NULL,
    value INTEGER NOT NULL CHECK (value BETWEEN 40 AND 600),
    CONSTRAINT readings_user_id_date_slot_unique UNIQUE (user_id, date, slot)
);

COMMIT;
