-- Table for admin login sessions (see server/sessionStore.ts).
-- Run once against the production Neon database before launch. Safe to re-run:
-- it only creates what is missing and never changes existing data.
CREATE TABLE IF NOT EXISTS "session" (
  "sid" varchar PRIMARY KEY NOT NULL,
  "sess" json NOT NULL,
  "expire" timestamp(6) NOT NULL
);

CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "session" ("expire");
