-- Run once after 001, as the migration owner. No file-storage grants.
BEGIN;
CREATE ROLE elan_app NOLOGIN NOINHERIT NOBYPASSRLS;

GRANT elan_app TO CURRENT_USER;

CREATE TABLE elan.student_state (
 user_id text NOT NULL REFERENCES elan.student_profiles(user_id),
 state_key text NOT NULL CHECK (state_key IN ('ufar-year-one-v1','ufar-flexible-gradebook-v1','ufar-flexible-gradebook-selected-year-v1','ufar-flexible-gradebook-selected-faculty-v1','ufar-workbook-law-track','ufar-assessments-v1')),
 value text NOT NULL CHECK (octet_length(value) <= 131072),
 revision integer NOT NULL DEFAULT 1 CHECK (revision > 0),
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (user_id,state_key)
);

ALTER TABLE elan.student_state ENABLE ROW LEVEL SECURITY;

ALTER TABLE elan.student_state FORCE ROW LEVEL SECURITY;

CREATE POLICY state_owner ON elan.student_state FOR ALL TO elan_app USING (user_id = nullif(current_setting('elan.user_id', true), '')) WITH CHECK (user_id = nullif(current_setting('elan.user_id', true), ''));

GRANT USAGE ON SCHEMA elan TO elan_app;

GRANT SELECT, INSERT, UPDATE ON elan.student_profiles, elan.student_state TO elan_app;
COMMIT;
