CREATE TABLE journal_saves (
  user_id TEXT PRIMARY KEY NOT NULL,
  code TEXT NOT NULL,
  revision INTEGER NOT NULL CHECK (revision > 0)
);
