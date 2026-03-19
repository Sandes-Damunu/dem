-- ============================================================
-- server/src/db/schema.sql
-- Run once to initialise PostgreSQL database
-- Tech stack from SRS CS-96: PostgreSQL for structured data
-- ============================================================

-- Drop tables if re-creating (dev only)
DROP TABLE IF EXISTS reminders       CASCADE;
DROP TABLE IF EXISTS health_records  CASCADE;
DROP TABLE IF EXISTS timetable_slots CASCADE;
DROP TABLE IF EXISTS students        CASCADE;

-- ── students ────────────────────────────────────────────────
CREATE TABLE students (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  age         INT,
  class_name  VARCHAR(50)  DEFAULT 'Kindergarten A',
  status      VARCHAR(20)  DEFAULT 'Present'
                CHECK (status IN ('Present','Absent')),
  created_at  TIMESTAMP    DEFAULT NOW()
);

-- ── timetable_slots ─────────────────────────────────────────
CREATE TABLE timetable_slots (
  id          SERIAL PRIMARY KEY,
  day         VARCHAR(10)  NOT NULL
                CHECK (day IN ('Monday','Tuesday','Wednesday','Thursday','Friday')),
  time_from   TIME         NOT NULL,
  time_to     TIME         NOT NULL,
  subject     VARCHAR(100) NOT NULL,
  type        VARCHAR(20)  NOT NULL
                CHECK (type IN ('lesson','activity','break','play')),
  created_at  TIMESTAMP    DEFAULT NOW()
);

-- ── health_records ──────────────────────────────────────────
-- SRS: Digital Emergency Data
CREATE TABLE health_records (
  id                SERIAL PRIMARY KEY,
  student_id        INT REFERENCES students(id) ON DELETE CASCADE,
  condition         VARCHAR(200) DEFAULT 'None',
  allergy           VARCHAR(200) DEFAULT 'None',
  medication        VARCHAR(200) DEFAULT 'None',
  emergency_contact VARCHAR(200),
  contact_phone     VARCHAR(50),
  created_at        TIMESTAMP DEFAULT NOW()
);

-- ── reminders ───────────────────────────────────────────────
-- SRS: Parent Reminder System
CREATE TABLE reminders (
  id         SERIAL PRIMARY KEY,
  message    TEXT         NOT NULL,
  type       VARCHAR(20)  DEFAULT 'reminder'
               CHECK (type IN ('reminder','announcement')),
  sent_by    VARCHAR(100) DEFAULT 'Teacher',
  created_at TIMESTAMP    DEFAULT NOW()
);

-- ── SEED: students ───────────────────────────────────────────
INSERT INTO students (name, age, status) VALUES
  ('Aiden Lim',4,'Present'),('Bella Tan',5,'Present'),('Caleb Ng',4,'Absent'),
  ('Diana Koh',5,'Present'),('Ethan Lee',4,'Present'),('Fiona Chen',5,'Present'),
  ('Gabriel Yeo',4,'Present'),('Hannah Ong',5,'Absent'),('Ivan Teo',4,'Present'),
  ('Jasmine Wu',5,'Present'),('Kai Lau',4,'Present'),('Luna Chua',5,'Present'),
  ('Max Heng',4,'Present'),('Nina Sim',5,'Present'),('Oscar Foo',4,'Present'),
  ('Priya Raj',5,'Present'),('Quinn Ho',4,'Present'),('Ryan Soh',5,'Present'),
  ('Sara Poh',4,'Present'),('Tyler Goh',5,'Present');

-- ── SEED: timetable ──────────────────────────────────────────
INSERT INTO timetable_slots (day,time_from,time_to,subject,type) VALUES
  ('Monday','08:00','09:00','Morning Circle','activity'),
  ('Monday','09:00','10:00','Language Arts','lesson'),
  ('Monday','10:00','10:30','Snack Time','break'),
  ('Monday','10:30','11:30','Math Activities','lesson'),
  ('Monday','12:00','13:00','Lunch Break','break'),
  ('Monday','13:00','14:00','Arts & Crafts','activity'),
  ('Monday','14:00','15:00','Outdoor Play','play'),
  ('Tuesday','08:00','09:00','Morning Circle','activity'),
  ('Tuesday','09:00','10:00','Science Discovery','lesson'),
  ('Tuesday','10:00','10:30','Snack Time','break'),
  ('Tuesday','10:30','11:30','Music & Movement','activity'),
  ('Tuesday','12:00','13:00','Lunch Break','break'),
  ('Tuesday','13:00','14:00','Sensory Play','activity'),
  ('Tuesday','14:00','15:00','Outdoor Play','play'),
  ('Wednesday','08:00','09:00','Morning Circle','activity'),
  ('Wednesday','09:00','10:00','Phonics Practice','lesson'),
  ('Wednesday','10:00','10:30','Snack Time','break'),
  ('Wednesday','10:30','11:30','Number Games','lesson'),
  ('Wednesday','12:00','13:00','Lunch Break','break'),
  ('Wednesday','13:00','14:00','Drama & Role Play','activity'),
  ('Wednesday','14:00','15:00','Outdoor Play','play'),
  ('Thursday','08:00','09:00','Morning Circle','activity'),
  ('Thursday','09:00','10:00','Creative Writing','lesson'),
  ('Thursday','10:00','10:30','Snack Time','break'),
  ('Thursday','10:30','11:30','PE & Movement','activity'),
  ('Thursday','12:00','13:00','Lunch Break','break'),
  ('Thursday','13:00','14:00','Cooking Activity','activity'),
  ('Thursday','14:00','15:00','Outdoor Play','play'),
  ('Friday','08:00','09:00','Morning Circle','activity'),
  ('Friday','09:00','10:00','Show & Tell','activity'),
  ('Friday','10:00','10:30','Snack Time','break'),
  ('Friday','10:30','11:30','Art Project','activity'),
  ('Friday','12:00','13:00','Lunch Break','break'),
  ('Friday','13:00','14:00','Free Play','play'),
  ('Friday','14:00','15:00','Outdoor Play','play');

-- ── SEED: health_records ─────────────────────────────────────
INSERT INTO health_records (student_id,condition,allergy,medication,emergency_contact,contact_phone) VALUES
  (1,'None','Peanuts','EpiPen (as needed)','Mrs Lim','+65 9123 4567'),
  (3,'Asthma (mild)','None','Ventolin (as needed)','Mr Ng','+65 9234 5678'),
  (8,'None','Dairy, Eggs','None','Mrs Ong','+65 9345 6789'),
  (12,'Eczema','Dust mites','Hydrocortisone cream','Mr Chua','+65 9456 7890');
