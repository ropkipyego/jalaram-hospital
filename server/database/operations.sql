-- Jalaram Node.js operations API schema.
-- Import into a NEW/approved cPanel MySQL database after backing up any existing database.
-- This file is a schema only: it does not create a database or seed real patient data.

CREATE TABLE IF NOT EXISTS staff_users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(160) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('super_admin','admin','reception','department_staff','hr','editor') NOT NULL DEFAULT 'reception',
  department VARCHAR(120) NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_staff_role_active (role, is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ops_appointments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  reference_code VARCHAR(40) NOT NULL UNIQUE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NULL,
  email VARCHAR(254) NULL,
  phone VARCHAR(24) NOT NULL,
  department VARCHAR(120) NOT NULL,
  doctor VARCHAR(160) NOT NULL DEFAULT 'First Available Specialist',
  preferred_date DATE NOT NULL,
  preferred_time VARCHAR(30) NULL,
  confirmed_at DATETIME NULL,
  confirmed_by BIGINT UNSIGNED NULL,
  reason VARCHAR(1000) NULL,
  is_emergency BOOLEAN NOT NULL DEFAULT FALSE,
  status ENUM('new','contacted','awaiting_response','confirmed','rescheduled','cancelled','checked_in','completed','no_show') NOT NULL DEFAULT 'new',
  assigned_to BIGINT UNSIGNED NULL,
  next_follow_up_at DATETIME NULL,
  contact_attempts SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  payment_status ENUM('not_required','unpaid','pending','paid','failed','refunded') NOT NULL DEFAULT 'not_required',
  payment_method ENUM('mpesa','cash','card_terminal','bank_transfer','sha_insurance','other') NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_ops_appointment_assignee FOREIGN KEY (assigned_to) REFERENCES staff_users(id) ON DELETE SET NULL,
  CONSTRAINT fk_ops_appointment_confirmer FOREIGN KEY (confirmed_by) REFERENCES staff_users(id) ON DELETE SET NULL,
  INDEX idx_ops_appt_queue (status, department, created_at),
  INDEX idx_ops_appt_date (preferred_date),
  INDEX idx_ops_appt_followup (next_follow_up_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ops_appointment_history (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  appointment_id BIGINT UNSIGNED NOT NULL,
  action_type ENUM('created','status_change','call','note','assignment','follow_up','payment') NOT NULL,
  previous_status VARCHAR(40) NULL,
  new_status VARCHAR(40) NULL,
  note TEXT NULL,
  performed_by BIGINT UNSIGNED NULL,
  follow_up_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ops_history_appointment FOREIGN KEY (appointment_id) REFERENCES ops_appointments(id) ON DELETE CASCADE,
  CONSTRAINT fk_ops_history_staff FOREIGN KEY (performed_by) REFERENCES staff_users(id) ON DELETE SET NULL,
  INDEX idx_ops_history_timeline (appointment_id, created_at),
  INDEX idx_ops_history_followup (follow_up_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS news_articles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(220) NOT NULL UNIQUE,
  title VARCHAR(220) NOT NULL,
  category VARCHAR(100) NOT NULL,
  excerpt VARCHAR(600) NULL,
  content MEDIUMTEXT NOT NULL,
  image_url VARCHAR(500) NULL,
  author_name VARCHAR(160) NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status ENUM('draft','review','published','archived') NOT NULL DEFAULT 'draft',
  publish_at DATETIME NULL,
  published_at DATETIME NULL,
  created_by BIGINT UNSIGNED NULL,
  updated_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_news_created_by FOREIGN KEY (created_by) REFERENCES staff_users(id) ON DELETE SET NULL,
  CONSTRAINT fk_news_updated_by FOREIGN KEY (updated_by) REFERENCES staff_users(id) ON DELETE SET NULL,
  INDEX idx_news_publication (status, publish_at, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ops_audit_log (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  staff_user_id BIGINT UNSIGNED NULL,
  action VARCHAR(120) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(80) NULL,
  ip_address VARCHAR(45) NULL,
  user_agent VARCHAR(500) NULL,
  details JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ops_audit_staff FOREIGN KEY (staff_user_id) REFERENCES staff_users(id) ON DELETE SET NULL,
  INDEX idx_ops_audit_entity (entity_type, entity_id, created_at),
  INDEX idx_ops_audit_staff (staff_user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
