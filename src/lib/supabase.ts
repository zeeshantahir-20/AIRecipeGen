import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type UserProfile = {
  id: string
  email: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export type Recipe = {
  id: string
  user_id: string
  title: string
  ingredients: string[]
  instructions: string[]
  prep_time: number
  cook_time: number
  servings: number
  difficulty: 'easy' | 'medium' | 'hard'
  image_url: string
  prompt: string
  created_at: string
}

export type FeaturedRecipe = {
  id: string
  recipe_id: string
  admin_id: string
  featured_at: string
  display_order: number
  recipes: Recipe
}

export type HomepageContent = {
  id: string
  type: 'banner' | 'announcement' | 'featured_section'
  title: string
  content: string
  image_url: string
  is_active: boolean
  display_order: number
  created_at: string
}