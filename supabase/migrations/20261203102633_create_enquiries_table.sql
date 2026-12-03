/*
# Create enquiries table (single-tenant, no auth)

1. New Tables
- `enquiries`
  - `id` (uuid, primary key)
  - `name` (text, not null) - visitor's name from the enquiry form
  - `phone` (text, not null) - contact number
  - `email` (text, nullable)
  - `project` (text, nullable) - project they are interested in
  - `message` (text, nullable) - optional message
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `enquiries`.
- Grant SELECT, INSERT to `anon` + `authenticated` (no sign-in app; the form is public).
- INSERT allowed for anyone (public enquiry form), SELECT allowed so the app can read submitted enquiries back.

3. Notes
- No user_id columns: the site has no accounts; enquiries are shared business leads.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  project text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries" ON enquiries
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_enquiries" ON enquiries;
CREATE POLICY "anon_select_enquiries" ON enquiries
FOR SELECT TO anon, authenticated USING (true);
