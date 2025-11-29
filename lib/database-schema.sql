-- Enable RLS
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create users table
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  primary_domain TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create domains table
CREATE TABLE domains (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  label TEXT NOT NULL,
  description TEXT
);

-- Insert default domains
INSERT INTO domains (key, label, description) VALUES
('fullstack', 'Full-Stack Developer', 'Build end-to-end web applications'),
('datascientist', 'Data Scientist', 'Analyze data and build ML models');

-- Create portfolios table
CREATE TABLE portfolios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  domain_id UUID REFERENCES domains(id),
  is_published BOOLEAN DEFAULT FALSE,
  slug TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create sections table
CREATE TABLE sections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  position INTEGER NOT NULL,
  is_visible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create section_content table
CREATE TABLE section_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section_id UUID REFERENCES sections(id) ON DELETE CASCADE,
  data JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create templates table
CREATE TABLE templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  key TEXT UNIQUE NOT NULL,
  is_default BOOLEAN DEFAULT FALSE,
  preview_image_url TEXT,
  status TEXT DEFAULT 'active'
);

-- Insert default template
INSERT INTO templates (name, key, is_default, status) VALUES
('Modern Clean', 'modern-clean', TRUE, 'active'),
('Minimal Pro', 'minimal-pro', FALSE, 'coming_soon'),
('Creative Bold', 'creative-bold', FALSE, 'coming_soon');

-- Create custom_domains table (future feature)
CREATE TABLE custom_domains (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  domain TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE section_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_domains ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own portfolios" ON portfolios FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own portfolios" ON portfolios FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own sections" ON sections FOR SELECT USING (
  auth.uid() = (SELECT user_id FROM portfolios WHERE id = portfolio_id)
);
CREATE POLICY "Users can manage own sections" ON sections FOR ALL USING (
  auth.uid() = (SELECT user_id FROM portfolios WHERE id = portfolio_id)
);

CREATE POLICY "Users can view own section content" ON section_content FOR SELECT USING (
  auth.uid() = (SELECT p.user_id FROM portfolios p JOIN sections s ON p.id = s.portfolio_id WHERE s.id = section_id)
);
CREATE POLICY "Users can manage own section content" ON section_content FOR ALL USING (
  auth.uid() = (SELECT p.user_id FROM portfolios p JOIN sections s ON p.id = s.portfolio_id WHERE s.id = section_id)
);

-- Public access for published portfolios
CREATE POLICY "Anyone can view published portfolios" ON portfolios FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Anyone can view sections of published portfolios" ON sections FOR SELECT USING (
  is_visible = TRUE AND (SELECT is_published FROM portfolios WHERE id = portfolio_id) = TRUE
);
CREATE POLICY "Anyone can view content of published sections" ON section_content FOR SELECT USING (
  (SELECT p.is_published FROM portfolios p JOIN sections s ON p.id = s.portfolio_id WHERE s.id = section_id) = TRUE
  AND (SELECT s.is_visible FROM sections s WHERE s.id = section_id) = TRUE
);

-- Domains and templates are publicly readable
ALTER TABLE domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view domains" ON domains FOR SELECT TO PUBLIC USING (TRUE);
CREATE POLICY "Anyone can view templates" ON templates FOR SELECT TO PUBLIC USING (TRUE);