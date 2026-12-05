CREATE DATABASE IF NOT EXISTS codomax_students;
USE codomax_students;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_number VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  department VARCHAR(100) NOT NULL,
  year VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO students (roll_number, full_name, email, phone, department, year)
VALUES
  ('CS202601', 'Sai Santhosh', 'saisanthosh@panimalar.edu', '9876543210', 'Computer Science', '3rd Year'),
  ('IT202614', 'Ananya Krishnan', 'ananya.k@panimalar.edu', '9845012345', 'Information Technology', '2nd Year')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);
