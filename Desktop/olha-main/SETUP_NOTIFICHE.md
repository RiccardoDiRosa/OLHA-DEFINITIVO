# Setup Notifiche Prenotazioni - Supabase

Quando un cliente effettua una prenotazione, il proprietario deve ricevere una notifica sul telefono.

## Opzioni Disponibili

### Option 1: Webhook + Twilio SMS (Consigliato)
**Vantaggio:** Notifica istantanea via SMS al telefono

1. Iscritti a Twilio (https://www.twilio.com/en-us) e ottieni:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - Un numero Twilio

2. In Supabase, vai su **Database** → **Webhooks**
   - Crea webhook su tabella `prenotazioni`
   - Evento: `INSERT`
   - URL: `https://your-function-url` (vedi sotto)
   - Headers: `Authorization: Bearer YOUR_SECRET`

3. Crea una Supabase Edge Function:
   ```bash
   supabase functions new send-notification
   ```

   File: `supabase/functions/send-notification/index.ts`
   ```typescript
   import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
   import { Client } from "https://deno.land/x/twilio@0.5.0/mod.ts";

   const twilio = new Client({
     accountSid: Deno.env.get("TWILIO_ACCOUNT_SID")!,
     authToken: Deno.env.get("TWILIO_AUTH_TOKEN")!,
   });

   serve(async (req) => {
     if (req.method !== "POST") {
       return new Response("Not Found", { status: 404 });
     }

     try {
       const payload = await req.json();
       const { data: prenotazione } = payload.record;

       const message = await twilio.messages.create({
         body: `Nuova prenotazione! ${prenotazione.nome_cliente} - ${prenotazione.data} alle ${prenotazione.ora}`,
         from: "+1234567890", // Numero Twilio
         to: "+39123456789", // Tuo numero
       });

       return new Response(JSON.stringify({ success: true }), { status: 200 });
     } catch (error) {
       console.error(error);
       return new Response(JSON.stringify({ error }), { status: 500 });
     }
   });
   ```

4. Distribuisci la funzione:
   ```bash
   supabase functions deploy send-notification
   ```

### Option 2: Webhook + Firebase Cloud Messaging (App Mobile)
**Vantaggio:** Notifica in-app su app mobile personalizzata

Richiede una app mobile React Native o Flutter. Simile a Twilio ma con push notification all'app.

### Option 3: Email + Cron Job (Semplice)
**Vantaggio:** Facile da implementare, no API esterne

Usa un trigger PostgreSQL + `pg_cron` per inviare email su nuove prenotazioni:
```sql
-- In Supabase SQL Editor
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Funzione per inviare email (usa Supabase Auth email o SendGrid)
CREATE OR REPLACE FUNCTION notify_admin_email()
RETURNS TRIGGER AS $$
BEGIN
  -- Qui puoi integrare SendGrid, Postmark, o un servizio email
  -- Esempio con SendGrid:
  PERFORM http_post(
    'https://api.sendgrid.com/v3/mail/send',
    jsonb_build_object(
      'personalizations', jsonb_build_array(
        jsonb_build_object('to', jsonb_build_array(jsonb_build_object('email', 'admin@example.com')))
      ),
      'from', jsonb_build_object('email', 'noreply@example.com'),
      'subject', format('Nuova prenotazione: %s', NEW.nome_cliente),
      'content', jsonb_build_array(
        jsonb_build_object('type', 'text/html', 'value', 
          format('Cliente: %s<br>Data: %s<br>Ora: %s', NEW.nome_cliente, NEW.data, NEW.ora))
      )
    ),
    jsonb_build_object('Authorization', 'Bearer YOUR_SENDGRID_API_KEY')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER send_email_on_prenotazione
  AFTER INSERT ON public.prenotazioni
  FOR EACH ROW
  EXECUTE FUNCTION notify_admin_email();
```

---

## Step per Attivare le Notifiche

1. **Scegli un'opzione** (consiglio Twilio SMS)
2. **Configura le credenziali** in Supabase:
   - Vai su **Settings** → **Secrets**
   - Aggiungi `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, ecc.
3. **Crea la funzione** (Edge Function o database trigger)
4. **Testa** facendo una prenotazione di test

---

## Per una App Proprietario (Futuro)

Se vuoi un'app separata per il proprietario:
- Crea un dashboard React privato con autenticazione Supabase
- Monitora la tabella `prenotazioni` in real-time via Supabase Realtime
- Mostra le prenotazioni confermando/cancellando manualmente
- Sincronizza con Google Calendar o Calendly (opzionale)

Esempio snippet per real-time:
```typescript
import { supabase } from '@/src/lib/supabase';

const subscription = supabase
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'prenotazioni',
  }, (payload) => {
    console.log('Nuova prenotazione:', payload.new);
    // Qui mostra notifica push o browser notification
  })
  .subscribe();
```

---

## Testing

1. Esegui SQL migration in Supabase: `003_create_prenotazioni.sql` e `004_policy_prenotazioni.sql`
2. Apri il sito, accedi alla sezione Prenota
3. Seleziona data/ora e invia modulo
4. Verifica che ricevi notifica (SMS, email, o log)

