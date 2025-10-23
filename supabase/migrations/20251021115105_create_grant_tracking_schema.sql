/*
  # Grant Tracking System for Owlcraft

  ## Overview
  Database schema for managing grant applications and outreach to AI companies and traditional grant organizations.

  ## New Tables

  ### `organizations`
  Stores information about potential grant providers and sponsors
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Organization name
  - `type` (text) - Type: 'ai_company', 'traditional_grant', 'foundation', 'corporate'
  - `website` (text) - Organization website URL
  - `grant_program_name` (text) - Specific grant/program name
  - `contact_email` (text) - Primary contact email
  - `focus_areas` (text[]) - Array of focus areas (education, AI, humanitarian, etc.)
  - `estimated_support_value` (text) - Potential support level or estimated value
  - `notes` (text) - General notes about the organization
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `grant_applications`
  Tracks the status of grant applications and outreach efforts
  - `id` (uuid, primary key) - Unique identifier
  - `organization_id` (uuid, foreign key) - References organizations table
  - `status` (text) - Status: 'not_contacted', 'contacted', 'pending', 'approved', 'rejected', 'follow_up'
  - `application_date` (date) - Date application was submitted
  - `deadline` (date) - Application deadline if applicable
  - `response_date` (date) - Date of response received
  - `amount_requested` (text) - Tokens/credits or funding amount requested
  - `amount_approved` (text) - Actual amount approved
  - `priority` (text) - Priority level: 'high', 'medium', 'low'
  - `contact_person` (text) - Name of contact person
  - `next_action` (text) - Next step to take
  - `next_action_date` (date) - Date for next follow-up
  - `documents_submitted` (text[]) - Array of document names submitted
  - `notes` (text) - Application-specific notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `contact_history`
  Logs all communication with organizations
  - `id` (uuid, primary key) - Unique identifier
  - `application_id` (uuid, foreign key) - References grant_applications table
  - `contact_date` (timestamptz) - Date/time of contact
  - `contact_type` (text) - Type: 'email', 'call', 'meeting', 'response'
  - `summary` (text) - Summary of the contact
  - `outcome` (text) - Outcome or result of contact
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for organizations (for display on public site)
  - Authenticated-only write access for grant management
  
  ## Notes
  - All dates use appropriate defaults
  - Text arrays for flexible multi-value fields
  - Comprehensive tracking for professional grant management
*/

-- Create organizations table
CREATE TABLE IF NOT EXISTS organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL DEFAULT 'traditional_grant',
  website text,
  grant_program_name text,
  contact_email text,
  focus_areas text[] DEFAULT ARRAY[]::text[],
  estimated_support_value text,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create grant_applications table
CREATE TABLE IF NOT EXISTS grant_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'not_contacted',
  application_date date,
  deadline date,
  response_date date,
  amount_requested text,
  amount_approved text,
  priority text DEFAULT 'medium',
  contact_person text,
  next_action text,
  next_action_date date,
  documents_submitted text[] DEFAULT ARRAY[]::text[],
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contact_history table
CREATE TABLE IF NOT EXISTS contact_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid REFERENCES grant_applications(id) ON DELETE CASCADE,
  contact_date timestamptz DEFAULT now(),
  contact_type text NOT NULL,
  summary text NOT NULL,
  outcome text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE grant_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_history ENABLE ROW LEVEL SECURITY;

-- Organizations policies (public read, authenticated write)
CREATE POLICY "Anyone can view organizations"
  ON organizations FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert organizations"
  ON organizations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update organizations"
  ON organizations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete organizations"
  ON organizations FOR DELETE
  TO authenticated
  USING (true);

-- Grant applications policies (authenticated only)
CREATE POLICY "Authenticated users can view grant applications"
  ON grant_applications FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert grant applications"
  ON grant_applications FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update grant applications"
  ON grant_applications FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete grant applications"
  ON grant_applications FOR DELETE
  TO authenticated
  USING (true);

-- Contact history policies (authenticated only)
CREATE POLICY "Authenticated users can view contact history"
  ON contact_history FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert contact history"
  ON contact_history FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update contact history"
  ON contact_history FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete contact history"
  ON contact_history FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_grant_applications_organization_id ON grant_applications(organization_id);
CREATE INDEX IF NOT EXISTS idx_grant_applications_status ON grant_applications(status);
CREATE INDEX IF NOT EXISTS idx_contact_history_application_id ON contact_history(application_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_grant_applications_updated_at BEFORE UPDATE ON grant_applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();