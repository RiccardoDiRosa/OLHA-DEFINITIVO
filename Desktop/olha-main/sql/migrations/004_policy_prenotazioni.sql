-- Migration: enable RLS and policies for 'prenotazioni'

-- Abilita Row Level Security
ALTER TABLE public.prenotazioni ENABLE ROW LEVEL SECURITY;

-- Permetti SELECT pubblici (tutti vedono tutte le prenotazioni per calcolare disponibilità)
DROP POLICY IF EXISTS public_select_prenotazioni ON public.prenotazioni;
CREATE POLICY public_select_prenotazioni ON public.prenotazioni
  FOR SELECT USING (true);

-- Permetti INSERT pubblici (clienti possono prenotare)
DROP POLICY IF EXISTS public_insert_prenotazioni ON public.prenotazioni;
CREATE POLICY public_insert_prenotazioni ON public.prenotazioni
  FOR INSERT WITH CHECK (true);

-- Nota: per produzione considera di:
-- 1. Limitare UPDATE/DELETE solo al proprietario (con autenticazione custom)
-- 2. Usare rate limiting per evitare abusi
-- 3. Aggiungere validazione lato server (Supabase Function)
