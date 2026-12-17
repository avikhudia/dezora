USE dezora_erp;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  admin_image MEDIUMBLOB NULL,
  admin_image_mime VARCHAR(40) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS certificates (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  certificate_id VARCHAR(80) NOT NULL UNIQUE,
  student_id VARCHAR(80) NOT NULL UNIQUE,
  student_name VARCHAR(160) NOT NULL,
  guardian_name VARCHAR(160) NULL,
  city VARCHAR(120) NULL,
  course_name VARCHAR(160) NOT NULL,
  batch_name VARCHAR(160) NULL,
  internship_duration VARCHAR(120) NOT NULL,
  start_date DATE NULL,
  end_date DATE NULL,
  training_mode VARCHAR(40) NULL,
  mentor_name VARCHAR(160) NULL,
  grade VARCHAR(80) NULL,
  performance TEXT NULL,
  issue_date DATE NOT NULL,
  student_image MEDIUMBLOB NULL,
  student_image_mime VARCHAR(40) NULL,
  status ENUM('Valid', 'Revoked') NOT NULL DEFAULT 'Valid',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  course_name VARCHAR(160) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO courses (course_name) VALUES
  ('Web Development'),
  ('Digital Marketing'),
  ('Video Editing'),
  ('Graphic Design'),
  ('Basic Computer'),
  ('Typing Course'),
  ('UI/UX Designing'),
  ('App Development');
