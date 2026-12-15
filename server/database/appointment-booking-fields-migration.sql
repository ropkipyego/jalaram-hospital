-- Run only when ops_appointments already exists without these two columns.
-- Back up the database first. Do not run after importing the updated operations.sql.
ALTER TABLE ops_appointments
  ADD COLUMN doctor VARCHAR(160) NOT NULL DEFAULT 'First Available Specialist' AFTER department,
  ADD COLUMN is_emergency BOOLEAN NOT NULL DEFAULT FALSE AFTER reason;
