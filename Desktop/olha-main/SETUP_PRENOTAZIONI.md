# Setup Completo Sistema Prenotazioni

Hai il sistema di prenotazioni pronto! Ecco i passaggi per attivarlo completamente.

## 🎯 Cosa è stato Fatto

1. ✅ Creato componente `Booking.tsx` con calendario interattivo
2. ✅ Aggiunto il componente alla home page (tra Gallery e Reviews)
3. ✅ Aggiunto link "Prenota" nella navbar
4. ✅ Creato le tabelle SQL e policy RLS in Supabase
5. ✅ Integrazione completa con Supabase

---

## 📋 Passaggi Rimanenti

### Step 1: Eseguire le Migration SQL su Supabase

Apri la **Console SQL** di Supabase:
1. Vai su: https://app.supabase.com → Seleziona il tuo progetto
2. Nel menu laterale: **SQL Editor**
3. Clicca **"New Query"**
4. Incolla e esegui i seguenti SQL (uno alla volta):

#### Migration 1: Crea Tabella Prenotazioni
```sql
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

CREATE INDEX IF NOT EXISTS idx_prenotazioni_data ON public.prenotazioni(data);
```

#### Migration 2: Abilita RLS e Crea Policy
```sql
ALTER TABLE public.prenotazioni ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS public_select_prenotazioni ON public.prenotazioni;
CREATE POLICY public_select_prenotazioni ON public.prenotazioni
  FOR SELECT USING (true);

DROP POLICY IF EXISTS public_insert_prenotazioni ON public.prenotazioni;
CREATE POLICY public_insert_prenotazioni ON public.prenotazioni
  FOR INSERT WITH CHECK (true);
```

✅ **Risultato:** La tabella è pronta!, i clienti possono vedere e creare prenotazioni.

---

### Step 2: Riavvia il Dev Server

Nel terminale del progetto:
```bash
npm run dev
```

Se il server è già in esecuzione, premi `Ctrl+C` per fermarlo, poi riavvia.

---

### Step 3: Test della Funzionalità

1. Apri http://localhost:3000
2. Scorri fino a **"Scegli il tuo orario preferito"** (tra Galleria e Recensioni)
3. Seleziona una data (verde = disponibile, grigio/disabilitato = pieno)
4. Seleziona un orario
5. Compila il form:
   - Nome *
   - Email *
   - Telefono (opzionale)
   - Servizio
   - Note (opzionale)
6. Spunta la privacy policy
7. Clicca **"Conferma Prenotazione"**

**Se vedi**: "Prenotazione confermata!" ✅ → **È Tutto OK!**

**Se vedi**: "Errore nella prenotazione" → Controlla:
- Console del browser (F12 → Console) — Vedi l'errore preciso?
- Che le variabili in `.env` siano caricate (riavvia dev server)
- Che le policy SQL siano state applicate

---

### Step 4 (Opzionale): Setup Notifiche al Proprietario

Quando un cliente effettua una prenotazione, il proprietario (tu) ricevi una notifica.

Leggi il file: `SETUP_NOTIFICHE.md` per le opzioni:
- **SMS via Twilio** (consigliato, immediato)
- **Email automatica** (semplice, no setup)
- **App mobile custom** (avanzato)

---

## 📁 File Creati/Modificati

- ✅ `src/components/Booking.tsx` — Componente calendario/prenotazioni
- ✅ `src/App.tsx` — Aggiunto Booking alla home page
- ✅ `src/components/Navbar.tsx` — Aggiunto link "Prenota" nel menu
- ✅ `sql/migrations/003_create_prenotazioni.sql` — Tabella prenotazioni
- ✅ `sql/migrations/004_policy_prenotazioni.sql` — Policy RLS
- ✅ `SETUP_NOTIFICHE.md` — Guida notifiche (SMS, email, etc)

---

## 🔒 Sicurezza / Note Importanti

1. **RLS (Row Level Security):** Abilitato. Tutti possono leggere e inserire (no modifica/cancellazione senza autenticazione).
2. **Validazione:** Il form valida lato client. Per produzione, aggiungi validazione server-side con Supabase Functions.
3. **Spam/Abuse:** Considera rate limiting per evitare prenotazioni multiple in pochi secondi.
4. **Dati Sensibili:** Email e telefono memorizzati in plain text. Per GDPR, implementa retention policy e crittografia.

---

## 🚀 Prossimi Passi (Opzionali)

1. **Admin Dashboard** — App/sito separato per il proprietario vedere/gestire prenotazioni
2. **Google Calendar Sync** — Sincronizza prenotazioni con calendario
3. **Email Conferma** — Invia automaticamente email di conferma/cambio orario al cliente
4. **SMS Reminder** — Ripasso SMS 24h prima dell'appuntamento
5. **Pagamento Online** — Integra Stripe/PayPal per pagare al momento della prenotazione

---

## 📞 Supporto

Se qualcosa non funziona:
1. Controlla i **log Supabase**: vai su **Logs** nel dashboard
2. Apri **Developer Tools** del browser (F12) → Console → Vedi l'errore
3. Verifica che `.env` abbia `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`

