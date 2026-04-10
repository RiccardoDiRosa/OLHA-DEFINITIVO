-- Migration: create table 'prenotazioni'
-- Prenotazioni con data, ora, cliente e stato

CREATE TABLE IF NOT EXISTS public.prenotazioni (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  data date NOT NULL,
  ora time NOT NULL,
  nome_cliente text NOT NULL,
  email_cliente text NOT NULL,
  telefono_cliente text,
  servizio text,
  note text,
  stato text DEFAULT 'confermata' CHECK (stato IN ('confermata', 'cancellata')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(data, ora)
);

-- Indice per ricerche efficaci per data
CREATE INDEX IF NOT EXISTS idx_prenotazioni_data ON public.prenotazioni(data);

-- Per le notifiche: crea una funzione che logga nuove prenotazioni
-- (puoi attivarla con webhooks di Supabase)
CREATE OR REPLACE FUNCTION public.log_prenotazione()
RETURNS TRIGGER AS $$
BEGIN
  -- Log per webhook: questa riga scatta quando c'è un INSERT
  RAISE NOTICE 'Nuova prenotazione: %, ore %', NEW.data, NEW.ora;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger per loggare inserimenti (opzionale)
DROP TRIGGER IF EXISTS prenotazione_inserted ON public.prenotazioni;
CREATE TRIGGER prenotazione_inserted
  AFTER INSERT ON public.prenotazioni
  FOR EACH ROW
  EXECUTE FUNCTION public.log_prenotazione();
