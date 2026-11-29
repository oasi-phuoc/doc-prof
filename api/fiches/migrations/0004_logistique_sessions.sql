CREATE TABLE logistique_sessions (
  token_hash TEXT PRIMARY KEY NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX logistique_sessions_expires ON logistique_sessions (expires_at);
