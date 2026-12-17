-- ============================================================================
-- Health and Care Hospital & Specialist Medical Complex (Kot Sultan, Layyah)
-- Normalized MySQL Database Schema & Initial Seed Data
-- Engine: InnoDB | Charset: utf8mb4_unicode_ci
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `health_and_care`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `health_and_care`;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `medical_records`;
DROP TABLE IF EXISTS `appointments`;
DROP TABLE IF EXISTS `feedback`;
DROP TABLE IF EXISTS `contact_messages`;
DROP TABLE IF EXISTS `patients`;
DROP TABLE IF EXISTS `doctors`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `site_settings`;

SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE (Authentication & Role-Based Access Control)
-- ----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(30) DEFAULT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('patient', 'doctor', 'admin') NOT NULL DEFAULT 'patient',
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `last_login_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_role_status` (`role`, `status`),
  KEY `idx_users_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. PATIENTS TABLE (Extended Patient Profile linked to users)
-- ----------------------------------------------------------------------------
CREATE TABLE `patients` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `mr_number` VARCHAR(30) NOT NULL,
  `date_of_birth` DATE DEFAULT NULL,
  `gender` ENUM('Male', 'Female', 'Other') DEFAULT NULL,
  `blood_group` VARCHAR(10) DEFAULT NULL,
  `address` VARCHAR(255) DEFAULT NULL,
  `emergency_contact` VARCHAR(30) DEFAULT NULL,
  `allergies` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_patients_user` (`user_id`),
  UNIQUE KEY `uq_patients_mr` (`mr_number`),
  CONSTRAINT `fk_patients_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. DOCTORS TABLE (Specialists linked optionally to users)
-- ----------------------------------------------------------------------------
CREATE TABLE `doctors` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `full_name` VARCHAR(150) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `department` VARCHAR(100) NOT NULL,
  `dept_id` VARCHAR(50) NOT NULL,
  `specialization` VARCHAR(255) NOT NULL,
  `education` VARCHAR(255) DEFAULT NULL,
  `hospital` VARCHAR(255) NOT NULL DEFAULT 'Health and Care Hospital, Kot Sultan, Layyah',
  `experience` VARCHAR(80) NOT NULL DEFAULT '10+ Years Experience',
  `consultation_fee` DECIMAL(10,2) NOT NULL DEFAULT 1500.00,
  `fee_display` VARCHAR(40) NOT NULL DEFAULT 'Rs. 1,500',
  `avatar` VARCHAR(255) NOT NULL DEFAULT 'images/dr-tariq.jpg',
  `badge` VARCHAR(80) NOT NULL DEFAULT 'Specialist Consultant',
  `tags` VARCHAR(255) DEFAULT NULL,
  `bio` TEXT DEFAULT NULL,
  `working_days` VARCHAR(120) NOT NULL DEFAULT 'Mon - Sat',
  `working_hours` VARCHAR(100) NOT NULL DEFAULT '09:00 AM - 07:00 PM',
  `next_available` VARCHAR(100) NOT NULL DEFAULT 'Today, 3:00 PM',
  `is_available` TINYINT(1) NOT NULL DEFAULT 1,
  `rating` DECIMAL(3,2) NOT NULL DEFAULT 4.95,
  `reviews_count` INT UNSIGNED NOT NULL DEFAULT 120,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_doctors_slug` (`slug`),
  UNIQUE KEY `uq_doctors_user` (`user_id`),
  KEY `idx_doctors_dept_avail` (`dept_id`, `is_available`),
  CONSTRAINT `fk_doctors_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. APPOINTMENTS TABLE (Booking, Slot Conflict Control & Lifecycle)
-- ----------------------------------------------------------------------------
CREATE TABLE `appointments` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `token_code` VARCHAR(30) NOT NULL,
  `patient_id` INT UNSIGNED DEFAULT NULL,
  `doctor_id` INT UNSIGNED NOT NULL,
  `patient_name` VARCHAR(150) NOT NULL,
  `patient_email` VARCHAR(150) NOT NULL,
  `patient_phone` VARCHAR(30) NOT NULL,
  `patient_address` VARCHAR(255) DEFAULT NULL,
  `department` VARCHAR(100) NOT NULL,
  `visit_type` VARCHAR(80) NOT NULL DEFAULT 'Hospital OPD (Kot Sultan)',
  `appointment_date` DATE NOT NULL,
  `appointment_time` VARCHAR(30) NOT NULL,
  `message` TEXT DEFAULT NULL,
  `status` ENUM('Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Pending',
  `doctor_notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_appointments_token` (`token_code`),
  KEY `idx_appointments_conflict` (`doctor_id`, `appointment_date`, `appointment_time`, `status`),
  KEY `idx_appointments_patient` (`patient_id`, `status`),
  KEY `idx_appointments_email` (`patient_email`),
  KEY `idx_appointments_date` (`appointment_date`),
  CONSTRAINT `fk_appointments_patient`
    FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_appointments_doctor`
    FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. MEDICAL RECORDS TABLE (Prescriptions, Diagnosis & Vitals)
-- ----------------------------------------------------------------------------
CREATE TABLE `medical_records` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `appointment_id` INT UNSIGNED DEFAULT NULL,
  `patient_id` INT UNSIGNED NOT NULL,
  `doctor_id` INT UNSIGNED NOT NULL,
  `diagnosis` VARCHAR(255) NOT NULL,
  `prescription` TEXT NOT NULL,
  `lab_tests_recommended` TEXT DEFAULT NULL,
  `vitals_bp` VARCHAR(30) DEFAULT NULL,
  `vitals_temp` VARCHAR(30) DEFAULT NULL,
  `follow_up_date` DATE DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_records_patient` (`patient_id`),
  KEY `idx_records_doctor` (`doctor_id`),
  KEY `idx_records_appointment` (`appointment_id`),
  CONSTRAINT `fk_records_appointment`
    FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_records_patient`
    FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_records_doctor`
    FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. CONTACT MESSAGES TABLE (Public Inquiries -> Admin Inbox)
-- ----------------------------------------------------------------------------
CREATE TABLE `contact_messages` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `sender_name` VARCHAR(120) NOT NULL,
  `sender_email` VARCHAR(150) NOT NULL,
  `sender_phone` VARCHAR(30) DEFAULT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `replied_note` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contact_read` (`is_read`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. FEEDBACK TABLE (Patient Reviews & Testimonials)
-- ----------------------------------------------------------------------------
CREATE TABLE `feedback` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `patient_id` INT UNSIGNED DEFAULT NULL,
  `doctor_id` INT UNSIGNED DEFAULT NULL,
  `patient_name` VARCHAR(120) NOT NULL,
  `patient_role` VARCHAR(100) NOT NULL DEFAULT 'Verified Patient',
  `department` VARCHAR(60) NOT NULL DEFAULT 'general',
  `rating` TINYINT UNSIGNED NOT NULL DEFAULT 5,
  `treatment` VARCHAR(150) DEFAULT NULL,
  `recovery_time` VARCHAR(100) DEFAULT NULL,
  `avatar` VARCHAR(255) NOT NULL DEFAULT 'images/patient-1.jpg',
  `comments` TEXT NOT NULL,
  `is_approved` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_feedback_approved` (`is_approved`, `department`),
  CONSTRAINT `fk_feedback_patient`
    FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_feedback_doctor`
    FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. SITE SETTINGS TABLE (Admin Website Content Management)
-- ----------------------------------------------------------------------------
CREATE TABLE `site_settings` (
  `setting_key` VARCHAR(80) NOT NULL,
  `setting_value` TEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED DATA
-- Password Hashes (generated with PHP password_hash PASSWORD_BCRYPT):
--   Admin@123   -> $2y$10$OMjjqrmtbrDi/yPZL65WuOiEoO3ffh.7.kCTxMvVXAGGFXU96hR9.
--   Doctor@123  -> $2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW
--   Patient@123 -> $2y$10$8tKxafhnKlWqjsYP28/qq.jy8VMgRCTAqZGapeAvQJ1H1ldXgldDK
-- ============================================================================

INSERT INTO `users` (`id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `status`) VALUES
(1, 'Hospital Administrator', 'admin@healthandcare.pk', '0606-820122', '$2y$10$OMjjqrmtbrDi/yPZL65WuOiEoO3ffh.7.kCTxMvVXAGGFXU96hR9.', 'admin', 'active'),
(2, 'Prof. Dr. Muhammad Tariq, MBBS, FCPS', 'dr.tariq@healthandcare.pk', '0300-8201001', '$2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW', 'doctor', 'active'),
(3, 'Dr. Asif Ali, MBBS, FCPS', 'dr.asif@healthandcare.pk', '0300-8201002', '$2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW', 'doctor', 'active'),
(4, 'Dr. Ayesha Siddiqa, MBBS, FCPS', 'dr.ayesha@healthandcare.pk', '0300-8201003', '$2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW', 'doctor', 'active'),
(5, 'Prof. Dr. Yasmin Rashid, MBBS, FRCOG, FCPS', 'dr.yasmin@healthandcare.pk', '0300-8201004', '$2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW', 'doctor', 'active'),
(6, 'Dr. Sania Nishtar, MBBS, FRCP, PhD', 'dr.sania@healthandcare.pk', '0300-8201005', '$2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW', 'doctor', 'active'),
(7, 'Dr. Faisal Sultan, MBBS, Dipl. ABIM', 'dr.faisal@healthandcare.pk', '0300-8201006', '$2y$10$ZTUN9f9UOW0nuROe9TbNG.dK2t6gCqD7seAlFufHZldusi71KUwqW', 'doctor', 'active'),
(8, 'Chaudhry Tariq Mehmood', 'patient.tariq@example.com', '0300-1234567', '$2y$10$8tKxafhnKlWqjsYP28/qq.jy8VMgRCTAqZGapeAvQJ1H1ldXgldDK', 'patient', 'active'),
(9, 'Mrs. Nasreen Akhtar', 'patient.nasreen@example.com', '0301-7654321', '$2y$10$8tKxafhnKlWqjsYP28/qq.jy8VMgRCTAqZGapeAvQJ1H1ldXgldDK', 'patient', 'active'),
(10, 'Malik Muhammad Imran', 'patient.imran@example.com', '0302-5554321', '$2y$10$8tKxafhnKlWqjsYP28/qq.jy8VMgRCTAqZGapeAvQJ1H1ldXgldDK', 'patient', 'active');

INSERT INTO `patients` (`id`, `user_id`, `mr_number`, `date_of_birth`, `gender`, `blood_group`, `address`, `emergency_contact`, `allergies`) VALUES
(1, 8, 'HC-MR-1001', '1968-05-14', 'Male', 'B+', 'Main Bazar, Kot Sultan, District Layyah', '0300-9988771', 'None known'),
(2, 9, 'HC-MR-1002', '1980-09-22', 'Female', 'O+', 'Ward No. 4, Kot Sultan, Layyah', '0301-9988772', 'Penicillin sensitivity'),
(3, 10, 'HC-MR-1003', '1992-03-11', 'Male', 'A+', 'Chak 156 TDA, Kot Sultan, Layyah', '0302-9988773', 'None');

INSERT INTO `doctors` (
  `id`, `user_id`, `slug`, `full_name`, `title`, `department`, `dept_id`, `specialization`,
  `education`, `hospital`, `experience`, `consultation_fee`, `fee_display`, `avatar`,
  `badge`, `tags`, `bio`, `working_days`, `working_hours`, `next_available`, `is_available`, `rating`, `reviews_count`
) VALUES
(1, 2, 'dr-muhammad-tariq', 'Prof. Dr. Muhammad Tariq, MBBS, FCPS', 'Professor & Senior Interventional Cardiologist', 'Cardiology', 'cardiology', 'Interventional Cardiology & Heart Attack Care', 'King Edward Medical University (KEMU) • Fellow CPSP (Cardiology)', 'Punjab Institute of Cardiology & Health and Care, Kot Sultan', '18+ Years Experience', 1500.00, 'Rs. 1,500', 'images/dr-tariq.jpg', 'Head of Cardiology', 'Angioplasty,Heart Attack Care,Echocardiography', 'Distinguished interventional cardiologist specializing in coronary angiography, emergency angioplasty, heart attack management, and 2D Echocardiography.', 'Mon - Sat', '09:00 AM - 06:00 PM', 'Today, 3:00 PM', 1, 4.98, 420),
(2, 3, 'dr-asif-ali', 'Dr. Asif Ali, MBBS, FCPS', 'Consultant Neurosurgeon & Spine Specialist', 'Neurology', 'neurology', 'Neurosurgery, Spine Surgery & Migraine Care', 'Nishtar Medical College Multan • Fellow CPSP (Neurosurgery)', 'Nishtar Medical University & Health and Care, Kot Sultan', '15+ Years Experience', 2000.00, 'Rs. 2,000', 'images/dr-asif.jpg', 'Senior Neurosurgeon', 'Spine Surgery,Stroke Management,Brain Trauma', 'Renowned expert in endoscopic spinal disc surgeries, cranial trauma triage, stroke rehabilitation, and chronic neurological migraine interventions.', 'Mon - Sat', '10:00 AM - 06:00 PM', 'Tomorrow, 11:00 AM', 1, 4.96, 310),
(3, 4, 'dr-ayesha-siddiqa', 'Dr. Ayesha Siddiqa, MBBS, FCPS', 'Consultant Pediatrician & Neonatologist', 'Pediatrics', 'pediatrics', 'Pediatrics, Neonatal Intensive Care & Immunization', 'Fatima Jinnah Medical University Lahore • Fellow CPSP (Pediatrics)', 'Children’s Hospital Multan & Health and Care, Kot Sultan', '12+ Years Experience', 1200.00, 'Rs. 1,200', 'images/dr-ayesha.jpg', 'Gold Medalist Pediatrician', 'Child Development,EPI Vaccination,Neonatal Care', 'Dedicated to compassionate child growth tracking, childhood immunization protocols, neonatal intensive care, and seasonal pediatric disease prevention.', 'Mon - Sun', '09:00 AM - 05:00 PM', 'Today, 4:30 PM', 1, 4.99, 480),
(4, 5, 'dr-yasmin-rashid', 'Prof. Dr. Yasmin Rashid, MBBS, FRCOG, FCPS', 'Professor & Consultant Surgeon', 'Orthopedics', 'orthopedics', 'Surgical Care, Orthopedics & Trauma Management', 'Fatima Jinnah Medical College • Royal College of Obstetricians & Gynaecologists (UK)', 'King Edward / Fatima Jinnah Medical & Health and Care, Kot Sultan', '24+ Years Experience', 1800.00, 'Rs. 1,800', 'images/dr-yasmin.jpg', 'Senior Professor', 'Surgical Care,Trauma Management,Maternal Health', 'Pioneer Pakistani medical academic and senior surgical consultant with decades of leadership in high-risk surgery, trauma care, and women’s health.', 'Mon - Fri', '10:00 AM - 04:00 PM', 'Wednesday, 12:00 PM', 1, 4.98, 620),
(5, 6, 'dr-sania-nishtar', 'Dr. Sania Nishtar, MBBS, FRCP, PhD', 'Consultant Cardiologist & Health Specialist', 'Dermatology', 'dermatology', 'Preventive Healthcare, Skin Allergy & Metabolic Care', 'Khyber Medical College • King''s College London • Royal College of Physicians (UK)', 'Khyber Medical College / CPSP & Health and Care, Kot Sultan', '20+ Years Experience', 1800.00, 'Rs. 1,800', 'images/dr-sania.jpg', 'Health Leadership Fellow', 'Preventive Care,Cardiovascular Risk,Clinical Health', 'Internationally recognized Pakistani physician, cardiologist, and health advocate specializing in cardiovascular prevention and chronic disease control.', 'Tue - Sat', '11:00 AM - 06:00 PM', 'Tomorrow, 2:00 PM', 1, 4.99, 510),
(6, 7, 'dr-faisal-sultan', 'Dr. Faisal Sultan, MBBS, Dipl. ABIM', 'Consultant Physician & Diabetologist', 'General Medicine', 'general', 'Internal Medicine, Diabetes & Infectious Diseases', 'King Edward Medical University • University of Connecticut • Washington University', 'King Edward / Shaukat Khanum & Health and Care, Kot Sultan', '19+ Years Experience', 1500.00, 'Rs. 1,500', 'images/dr-faisal.jpg', 'Diplomate American Board', 'Diabetes Management,Infectious Diseases,Internal Medicine', 'Senior consultant physician specializing in complex diabetes reversal protocols, infectious disease management (typhoid, dengue, hepatitis), and internal medicine.', 'Mon - Sat', '09:00 AM - 07:00 PM', 'Today, 5:00 PM', 1, 4.97, 580);

INSERT INTO `appointments` (
  `id`, `token_code`, `patient_id`, `doctor_id`, `patient_name`, `patient_email`, `patient_phone`,
  `patient_address`, `department`, `visit_type`, `appointment_date`, `appointment_time`, `message`, `status`, `doctor_notes`
) VALUES
(1, 'HC-104201', 1, 1, 'Chaudhry Tariq Mehmood', 'patient.tariq@example.com', '0300-1234567', 'Main Bazar, Kot Sultan', 'Cardiology', 'Hospital OPD (Kot Sultan)', DATE_ADD(CURDATE(), INTERVAL 1 DAY), '10:30 AM', 'Routine follow-up after cardiac stent & BP monitoring.', 'Approved', 'Continue prescribed cardiac medication and bring latest ECG.'),
(2, 'HC-104202', 2, 6, 'Mrs. Nasreen Akhtar', 'patient.nasreen@example.com', '0301-7654321', 'Ward No. 4, Kot Sultan', 'General Medicine', 'Online Telehealth Video', DATE_ADD(CURDATE(), INTERVAL 2 DAY), '03:00 PM', 'Fasting blood sugar review and HbA1c test report evaluation.', 'Pending', NULL),
(3, 'HC-104203', 3, 4, 'Malik Muhammad Imran', 'patient.imran@example.com', '0302-5554321', 'Chak 156 TDA, Kot Sultan', 'Orthopedics', 'Hospital OPD (Kot Sultan)', DATE_SUB(CURDATE(), INTERVAL 3 DAY), '11:45 AM', 'Post-fracture leg mobility checkup.', 'Completed', 'Bone healing satisfactory. Advised gentle physiotherapy for 2 weeks.');

INSERT INTO `medical_records` (
  `id`, `appointment_id`, `patient_id`, `doctor_id`, `diagnosis`, `prescription`, `lab_tests_recommended`, `vitals_bp`, `vitals_temp`, `follow_up_date`, `notes`
) VALUES
(1, 3, 3, 4, 'Healing Tibia Fracture — Post-Cast Mobilization', 'Tab. Calcium + Vitamin D3 (1 OD for 30 days), Cap. Cefixime 400mg if fever, Topical Diclofenac Gel BD.', 'Digital X-Ray Right Leg AP/Lat', '120/80 mmHg', '98.4 F', DATE_ADD(CURDATE(), INTERVAL 14 DAY), 'Full weight-bearing permitted gradually.');

INSERT INTO `contact_messages` (`id`, `sender_name`, `sender_email`, `sender_phone`, `subject`, `message`, `is_read`) VALUES
(1, 'Haji Muhammad Akram', 'akram.layyah@example.com', '0304-1122334', 'Ambulance Availability Inquiry', 'Assalam-o-Alaikum, please confirm if 24/7 cardiac ambulance is available for Chak 152 TDA near Kot Sultan.', 0),
(2, 'Sadia Bibi', 'sadia.kotsultan@example.com', '0333-4455667', 'Sehat Sahulat Card OPD Info', 'Does Health and Care Hospital provide maternity and surgery support under Sehat Sahulat card?', 1);

INSERT INTO `feedback` (
  `id`, `patient_id`, `doctor_id`, `patient_name`, `patient_role`, `department`, `rating`, `treatment`, `recovery_time`, `avatar`, `comments`, `is_approved`
) VALUES
(1, 1, 1, 'Chaudhry Tariq Mehmood', 'Cardiac Stent Patient • 58 y/o', 'cardiology', 5, 'Emergency Primary Angioplasty', 'Discharged in 48 Hours', 'images/patient-1.jpg', 'When I had severe chest pain, the emergency staff at Health and Care Kot Sultan acted within minutes. Prof. Dr. Muhammad Tariq performed primary angioplasty with outstanding precision. We no longer need to rush to Multan or Lahore for high-end heart emergencies.', 1),
(2, 2, 6, 'Mrs. Nasreen Akhtar', 'Telehealth Patient • 46 y/o', 'telehealth', 5, 'Consultation & Diabetes Management', 'Blood Sugar Stabilized', 'images/patient-2.jpg', 'Connecting with Dr. Faisal Sultan via the Health and Care portal from my home in Kot Sultan saved my elderly mother a painful journey. The prescription and lab instructions were clearly delivered on my phone.', 1),
(3, 3, 4, 'Malik Muhammad Imran', 'Orthopedic Patient • 34 y/o', 'orthopedics', 5, 'Complex Fracture Surgical Care', 'Full Mobility Restored', 'images/patient-3.jpg', 'After a motorcycle road accident on Indus Highway, my leg was badly fractured. Prof. Dr. Yasmin Rashid and the orthopedic surgical team treated me at Health and Care Kot Sultan. Today I am walking completely without support!', 1),
(4, NULL, 3, 'Zainab Bibi & Family', 'Pediatric Care Parent • Mother of Baby Hamza (2 y/o)', 'pediatrics', 5, 'Pediatric Pneumonia Recovery & Care', 'Fully Recovered in 5 Days', 'images/patient-4.jpg', 'Dr. Ayesha Siddiqa is a blessing for families in District Layyah. She treated our child during severe chest congestion with extreme kindness, clear guidance, and zero unnecessary medications.', 1);

INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('hospital_name', 'Health and Care'),
('hospital_tagline', 'Kot Sultan, District Layyah'),
('hero_title_1', 'Compassionate Care Meets'),
('hero_title_2', 'Health and Care.'),
('hero_description', 'Bringing Pakistan''s top-tier board-certified specialists to Kot Sultan, District Layyah. Experience 24/7 emergency response, modern diagnostic lab, ultrasound, digital X-ray, and compassionate clinical treatments under one roof.'),
('emergency_phone', '(0606) 820122'),
('mobile_whatsapp', '0300-1234567'),
('clinic_hours', 'Open 24/7 (OPD: 09:00 AM - 09:00 PM)'),
('hospital_address', 'Main Indus Highway, Kot Sultan, District Layyah, Punjab, Pakistan'),
('ticker_status', 'Kot Sultan Emergency & Trauma Bay: Open 24/7');
