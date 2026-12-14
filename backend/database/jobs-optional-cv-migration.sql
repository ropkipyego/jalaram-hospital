-- Run once on an existing Jalaram database to make CV attachments optional.
-- Back up the database before applying this change.
ALTER TABLE job_applications
  MODIFY cv_storage_key VARCHAR(500) NULL,
  MODIFY cv_original_name VARCHAR(255) NULL,
  MODIFY cv_mime_type VARCHAR(120) NULL,
  MODIFY cv_size_bytes BIGINT UNSIGNED NULL;
