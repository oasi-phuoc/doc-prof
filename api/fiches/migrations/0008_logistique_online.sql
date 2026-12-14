ALTER TABLE users ADD COLUMN manage_students INTEGER NOT NULL DEFAULT 0 CHECK (manage_students IN (0, 1));
ALTER TABLE users ADD COLUMN create_fiches INTEGER NOT NULL DEFAULT 1 CHECK (create_fiches IN (0, 1));

CREATE TABLE logistique_students (
 id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, given_name TEXT NOT NULL, family_name TEXT NOT NULL,
 password_hash TEXT NOT NULL, password_salt TEXT NOT NULL,
 active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
 failed_logins INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0, credential_version INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE logistique_student_sessions (
 token_hash TEXT PRIMARY KEY, student_id TEXT NOT NULL REFERENCES logistique_students(id), expires_at INTEGER NOT NULL,
 credential_version INTEGER NOT NULL
);
CREATE INDEX logistique_student_sessions_student_idx ON logistique_student_sessions(student_id);
CREATE INDEX logistique_student_sessions_expiry_idx ON logistique_student_sessions(expires_at);

CREATE TABLE logistique_evaluations (
 id TEXT PRIMARY KEY, source_id TEXT NOT NULL UNIQUE, title TEXT NOT NULL, questions TEXT NOT NULL,
 published INTEGER NOT NULL DEFAULT 1 CHECK (published IN (0, 1)), created_at INTEGER NOT NULL
);
CREATE TABLE logistique_attempts (
 evaluation_id TEXT NOT NULL REFERENCES logistique_evaluations(id),
 student_id TEXT NOT NULL REFERENCES logistique_students(id),
 status TEXT NOT NULL CHECK (status IN ('ready', 'active', 'locked', 'submitted', 'validated')),
 answers TEXT NOT NULL DEFAULT '[]', sequence INTEGER NOT NULL DEFAULT 0,
 window_key TEXT, lease_until INTEGER, submitted_at INTEGER, validated_at INTEGER,
 review TEXT, validated_by TEXT,
 PRIMARY KEY (evaluation_id, student_id)
);
CREATE INDEX logistique_attempts_student_idx ON logistique_attempts(student_id);
CREATE INDEX logistique_attempts_active_idx ON logistique_attempts(lease_until) WHERE status = 'active';
