-- Jalaram Hospital Appointments Database Schema
-- Run this SQL in your cPanel phpMyAdmin or MySQL database

CREATE DATABASE IF NOT EXISTS jalaram_hospital;
USE jalaram_hospital;

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) DEFAULT NULL,
    phone VARCHAR(20) NOT NULL,
    department VARCHAR(100) NOT NULL,
    doctor VARCHAR(100) DEFAULT 'First Available Specialist',
    preferred_date DATE NOT NULL,
    preferred_time VARCHAR(20) DEFAULT NULL,
    reason TEXT DEFAULT NULL,
    is_emergency BOOLEAN DEFAULT FALSE,
    status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
    confirmed_date DATE DEFAULT NULL,
    confirmed_time TIME DEFAULT NULL,
    notes TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_preferred_date (preferred_date),
    INDEX idx_department (department),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- Departments table (optional - for managing available departments)
CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT DEFAULT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default departments
INSERT INTO departments (name, description) VALUES
('General Inquiry', 'General medical consultations and inquiries'),
('Physician Clinic', 'General physician consultations'),
('Pediatrics Clinic', 'Child healthcare and pediatric services'),
('Surgery / General Surgery', 'Surgical procedures and consultations'),
('Orthopedics Clinic', 'Bone, joint, and muscle treatments'),
('ENT (Ear, Nose & Throat)', 'ENT specialist consultations'),
('Gynecology & Obstetrics', 'Women\'s health and maternity services'),
('Endoscopy Clinic', 'Endoscopic procedures and diagnostics'),
('Pathology / Laboratory', 'Laboratory tests and pathology services'),
('Physiotherapy & Chiropractic', 'Physical therapy and chiropractic care');

-- Time slots table (optional - for managing available time slots)
CREATE TABLE IF NOT EXISTS time_slots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    time_slot VARCHAR(20) NOT NULL UNIQUE,
    is_active BOOLEAN DEFAULT TRUE
);

-- Insert default time slots
INSERT INTO time_slots (time_slot) VALUES
('8:00 AM'), ('8:30 AM'), ('9:00 AM'), ('9:30 AM'), ('10:00 AM'), ('10:30 AM'),
('11:00 AM'), ('11:30 AM'), ('12:00 PM'), ('12:30 PM'), ('1:00 PM'), ('1:30 PM'),
('2:00 PM'), ('2:30 PM'), ('3:00 PM'), ('3:30 PM'), ('4:00 PM'), ('4:30 PM');

-- Admin users table (optional - for appointment management)
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff') DEFAULT 'staff',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Appointment status history (optional - for tracking changes)
CREATE TABLE IF NOT EXISTS appointment_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL,
    old_status VARCHAR(20),
    new_status VARCHAR(20),
    changed_by VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE
);

-- Create a view for easy appointment management
CREATE VIEW appointment_summary AS
SELECT 
    a.id,
    CONCAT(a.first_name, ' ', a.last_name) as patient_name,
    a.email,
    a.phone,
    a.department,
    a.preferred_date,
    a.preferred_time,
    a.status,
    a.is_emergency,
    a.created_at,
    CASE 
        WHEN a.is_emergency THEN 'URGENT'
        WHEN a.preferred_date = CURDATE() THEN 'TODAY'
        WHEN a.preferred_date = DATE_ADD(CURDATE(), INTERVAL 1 DAY) THEN 'TOMORROW'
        ELSE 'SCHEDULED'
    END as priority
FROM appointments a
ORDER BY 
    a.is_emergency DESC,
    a.preferred_date ASC,
    a.created_at ASC;

-- Sample queries for appointment management:

-- Get all pending appointments
-- SELECT * FROM appointment_summary WHERE status = 'pending';

-- Get today's appointments
-- SELECT * FROM appointment_summary WHERE preferred_date = CURDATE();

-- Get emergency appointments
-- SELECT * FROM appointment_summary WHERE is_emergency = TRUE AND status = 'pending';

-- Get appointments by department
-- SELECT * FROM appointment_summary WHERE department = 'Physician Clinic' AND status = 'pending';

-- Update appointment status
-- UPDATE appointments SET status = 'confirmed', confirmed_date = '2024-01-15', confirmed_time = '10:00:00' WHERE id = 1;
