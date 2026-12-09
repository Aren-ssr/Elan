-- Elan development schema. Run once as migration owner on a fresh database.
-- Server must verify identity, then set elan.user_id transaction-locally with a parameterized set_config call.
-- Never expose a database connection or runtime role to the browser; RLS is defense in depth.
-- Runtime role must be non-owner, non-superuser, NOBYPASSRLS; grants are withheld pending API deployment.
BEGIN;
CREATE SCHEMA elan;

REVOKE ALL ON SCHEMA elan FROM PUBLIC;

CREATE TABLE elan.student_profiles (
  user_id text PRIMARY KEY CHECK (char_length(user_id) BETWEEN 1 AND 255),
  display_name text NOT NULL CHECK (char_length(display_name) BETWEEN 1 AND 120),
  faculty_id text NOT NULL CHECK (char_length(faculty_id) BETWEEN 1 AND 80),
  academic_year smallint NOT NULL CHECK (academic_year BETWEEN 1 AND 8),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE elan.grade_entries (
  user_id text NOT NULL REFERENCES elan.student_profiles(user_id),
  course_key text NOT NULL CHECK (char_length(course_key) BETWEEN 1 AND 200),
  assessment_key text NOT NULL CHECK (char_length(assessment_key) BETWEEN 1 AND 200),
  score numeric(5,2) NOT NULL CHECK (score BETWEEN 0 AND 20),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, course_key, assessment_key)
);

CREATE TABLE elan.study_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL REFERENCES elan.student_profiles(user_id),
  object_key text NOT NULL UNIQUE CHECK (char_length(object_key) BETWEEN 1 AND 1024),
  display_name text NOT NULL CHECK (char_length(display_name) BETWEEN 1 AND 255),
  size_bytes bigint NOT NULL CHECK (size_bytes BETWEEN 1 AND 52428800),
  content_type text NOT NULL CHECK (content_type = 'application/pdf'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX study_files_user_created_idx ON elan.study_files (user_id, created_at DESC, id);

ALTER TABLE elan.student_profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE elan.student_profiles FORCE ROW LEVEL SECURITY;

ALTER TABLE elan.grade_entries ENABLE ROW LEVEL SECURITY;

ALTER TABLE elan.grade_entries FORCE ROW LEVEL SECURITY;

ALTER TABLE elan.study_files ENABLE ROW LEVEL SECURITY;

ALTER TABLE elan.study_files FORCE ROW LEVEL SECURITY;

CREATE POLICY profile_owner ON elan.student_profiles FOR ALL USING (user_id = nullif(current_setting('elan.user_id', true), '')) WITH CHECK (user_id = nullif(current_setting('elan.user_id', true), ''));

CREATE POLICY grades_owner ON elan.grade_entries FOR ALL USING (user_id = nullif(current_setting('elan.user_id', true), '')) WITH CHECK (user_id = nullif(current_setting('elan.user_id', true), ''));

CREATE POLICY files_owner ON elan.study_files FOR ALL USING (user_id = nullif(current_setting('elan.user_id', true), '')) WITH CHECK (user_id = nullif(current_setting('elan.user_id', true), ''));

REVOKE ALL ON ALL TABLES IN SCHEMA elan FROM PUBLIC;
COMMIT;
