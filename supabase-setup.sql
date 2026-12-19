-- ============================================================================
-- ABATA — QIRO'ATI QUEST (SUPABASE DATABASE & RLS SETUP v1.0)
-- Jalankan skrip ini di SQL Editor pada dashboard proyek Supabase Anda.
-- ============================================================================

-- 1. Tabel Profil Orang Tua, Santri & Status Langganan
CREATE TABLE IF NOT EXISTS public.abata_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  parent_email TEXT,
  student_name TEXT NOT NULL DEFAULT 'Sahabat',
  role_type TEXT NOT NULL DEFAULT 'student' CHECK (role_type IN ('student', 'parent')),
  active_coach TEXT NOT NULL DEFAULT 'kiko',
  active_world TEXT NOT NULL DEFAULT 'tropical',
  coins INTEGER NOT NULL DEFAULT 450,
  gems INTEGER NOT NULL DEFAULT 12,
  hearts INTEGER NOT NULL DEFAULT 5,
  plan_type TEXT NOT NULL DEFAULT 'free' CHECK (plan_type IN ('free', 'trial', 'monthly', 'yearly')),
  premium_until TIMESTAMPTZ,
  is_trial_used BOOLEAN NOT NULL DEFAULT FALSE,
  completed_pages JSONB NOT NULL DEFAULT '{"1":[1],"2":[],"3":[]}'::jsonb,
  weekly_minutes JSONB NOT NULL DEFAULT '[20,15,25,30,40,22,12]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Aktifkan Row Level Security (RLS)
ALTER TABLE public.abata_profiles ENABLE ROW LEVEL SECURITY;

-- 3. Kebijakan Keamanan (User hanya dapat membaca & mengubah profilnya sendiri)
DROP POLICY IF EXISTS "Users can view own profile" ON public.abata_profiles;
CREATE POLICY "Users can view own profile"
  ON public.abata_profiles
  FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.abata_profiles;
CREATE POLICY "Users can insert own profile"
  ON public.abata_profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own safe progress" ON public.abata_profiles;
CREATE POLICY "Users can update own safe progress"
  ON public.abata_profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 4. Trigger Otomatis saat User Baru Mendaftar di Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_abata_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.abata_profiles (id, parent_email, student_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'student_name', 'Sahabat')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created_abata ON auth.users;
CREATE TRIGGER on_auth_user_created_abata
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_abata_user();
