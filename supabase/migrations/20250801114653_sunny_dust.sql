/*
  # Recipe Generator Database Schema

  1. New Tables
    - `user_profiles`
      - `id` (uuid, references auth.users)
      - `email` (text)
      - `role` (text, default 'user')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `recipes`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `title` (text)
      - `ingredients` (text[])
      - `instructions` (text[])
      - `prep_time` (integer)
      - `cook_time` (integer)
      - `servings` (integer)
      - `difficulty` (text)
      - `image_url` (text)
      - `prompt` (text)
      - `created_at` (timestamp)
    
    - `featured_recipes`
      - `id` (uuid, primary key)
      - `recipe_id` (uuid, references recipes)
      - `admin_id` (uuid, references user_profiles)
      - `featured_at` (timestamp)
      - `display_order` (integer)
    
    - `homepage_content`
      - `id` (uuid, primary key)
      - `type` (text) -- 'banner', 'announcement', etc.
      - `title` (text)
      - `content` (text)
      - `image_url` (text)
      - `is_active` (boolean)
      - `display_order` (integer)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access
    - Users can only access their own recipes
    - Admins can access all data
</Sql>

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  ingredients text[] NOT NULL DEFAULT '{}',
  instructions text[] NOT NULL DEFAULT '{}',
  prep_time integer DEFAULT 0,
  cook_time integer DEFAULT 0,
  servings integer DEFAULT 1,
  difficulty text DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  image_url text DEFAULT '',
  prompt text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create featured_recipes table
CREATE TABLE IF NOT EXISTS featured_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id uuid NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  admin_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  featured_at timestamptz DEFAULT now(),
  display_order integer DEFAULT 0
);

-- Create homepage_content table
CREATE TABLE IF NOT EXISTS homepage_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('banner', 'announcement', 'featured_section')),
  title text NOT NULL,
  content text DEFAULT '',
  image_url text DEFAULT '',
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_content ENABLE ROW LEVEL SECURITY;

-- User profiles policies
CREATE POLICY "Users can read own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Recipes policies
CREATE POLICY "Users can read own recipes"
  ON recipes
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own recipes"
  ON recipes
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can read all recipes"
  ON recipes
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Featured recipes policies
CREATE POLICY "Everyone can read featured recipes"
  ON featured_recipes
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage featured recipes"
  ON featured_recipes
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Homepage content policies
CREATE POLICY "Everyone can read active homepage content"
  ON homepage_content
  FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Admins can manage homepage content"
  ON homepage_content
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Function to handle user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'user');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Insert sample homepage content
INSERT INTO homepage_content (type, title, content, is_active, display_order) VALUES
('banner', 'Welcome to AI Recipe Generator', 'Discover delicious recipes powered by artificial intelligence', true, 1),
('announcement', 'New Features Available', 'Try our enhanced recipe generation with dietary preferences!', true, 2)
ON CONFLICT DO NOTHING;