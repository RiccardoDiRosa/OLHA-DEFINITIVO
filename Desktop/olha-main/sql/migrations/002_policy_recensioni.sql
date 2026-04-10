-- Migration: enable RLS and create policies for 'recensioni'
-- Esegui questo SQL nella console SQL di Supabase o con 'supabase db query'

-- Abilita Row Level Security
ALTER TABLE public.recensioni ENABLE ROW LEVEL SECURITY;

-- Permetti SELECT pubblici
CREATE POLICY IF NOT EXISTS "public_select" ON public.recensioni
  FOR SELECT USING (true);

-- Permetti INSERT pubblici (attenzione: usa solo se sei consapevole dei rischi)
CREATE POLICY IF NOT EXISTS "public_insert" ON public.recensioni
  FOR INSERT WITH CHECK (true);

-- Nota: queste policy permettono lettura e inserimento anonimi.
-- Per produzione, considera policy più restrittive o l'uso di Supabase Functions per validazione.
