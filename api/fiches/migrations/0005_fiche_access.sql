ALTER TABLE fiches ADD COLUMN shared_with_full INTEGER NOT NULL DEFAULT 0
  CHECK (shared_with_full IN (0, 1) AND (shared_with_full = 0 OR owner_id IS NOT NULL));

CREATE INDEX fiches_shared_with_full ON fiches(shared_with_full) WHERE shared_with_full = 1;
