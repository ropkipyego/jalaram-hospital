-- Jalaram Hospital careers and recruitment module
-- Import into the same MySQL database used by the Node.js operations API.
-- No candidate CV files are stored in MySQL; store private file paths/keys only.

CREATE TABLE IF NOT EXISTS job_openings (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  department VARCHAR(120) NOT NULL,
  employment_type ENUM('full_time','part_time','contract','internship','locum') NOT NULL DEFAULT 'full_time',
  location VARCHAR(180) NOT NULL DEFAULT 'Nakuru, Kenya',
  description TEXT NOT NULL,
  requirements TEXT NULL,
  application_instructions TEXT NULL,
  closes_at DATETIME NULL,
  status ENUM('draft','published','closed','archived') NOT NULL DEFAULT 'draft',
  created_by BIGINT UNSIGNED NULL,
  published_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_job_openings_status_close (status, closes_at),
  INDEX idx_job_openings_department (department)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS job_applications (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  job_id BIGINT UNSIGNED NOT NULL,
  applicant_name VARCHAR(180) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(24) NOT NULL,
  cover_letter TEXT NULL,
  cv_storage_key VARCHAR(500) NOT NULL,
  cv_original_name VARCHAR(255) NOT NULL,
  cv_mime_type VARCHAR(120) NOT NULL,
  cv_size_bytes BIGINT UNSIGNED NOT NULL,
  status ENUM('submitted','under_review','shortlisted','interview_scheduled','interviewed','offered','hired','rejected','withdrawn') NOT NULL DEFAULT 'submitted',
  assigned_to BIGINT UNSIGNED NULL,
  consent_at DATETIME NOT NULL,
  retention_review_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_job_applications_job FOREIGN KEY (job_id) REFERENCES job_openings(id),
  INDEX idx_job_applications_status_created (status, created_at),
  INDEX idx_job_applications_job (job_id),
  INDEX idx_job_applications_assigned (assigned_to)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS job_application_history (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  application_id BIGINT UNSIGNED NOT NULL,
  previous_status VARCHAR(40) NULL,
  new_status VARCHAR(40) NOT NULL,
  action_type ENUM('status_change','note','call','email','interview','assignment') NOT NULL,
  action_note TEXT NULL,
  performed_by BIGINT UNSIGNED NULL,
  follow_up_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_job_application_history_application FOREIGN KEY (application_id) REFERENCES job_applications(id) ON DELETE CASCADE,
  INDEX idx_job_application_history_application (application_id, created_at),
  INDEX idx_job_application_history_followup (follow_up_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
