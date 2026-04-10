-- Migration: create table 'recensioni'
-- Esegui questo SQL nella console SQL di Supabase o con 'supabase db query'

CREATE TABLE IF NOT EXISTS public.recensioni (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  stelle integer NOT NULL CHECK (stelle >= 1 AND stelle <= 5),
  testo text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Permetti inserimenti pubblici solo se vuoi (attento ai permessi anon)
-- Esempio di policy che permette l'inserimento anonimo controllato:
-- ALTER TABLE public.recensioni ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow insert public" ON public.recensioni
--   FOR INSERT USING (true) WITH CHECK (true);

-- Nota: per sicurezza valuta di richiedere una function server-side o
-- l'uso di Supabase Functions per validare/filtrare input prima dell'inserimento.
