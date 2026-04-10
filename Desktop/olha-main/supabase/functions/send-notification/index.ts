import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import twilio from "npm:twilio";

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
    const prenotazione = payload.record;

    const message = await twilio.messages.create({
      body: `Nuova prenotazione! Cliente: ${prenotazione.nome_cliente} - Data: ${prenotazione.data} alle ${prenotazione.ora}`,
      from: "+19316162562", // SOSTITUISCI CON IL TUO NUMERO TWILIO
      to: "+393518666480", // SOSTITUISCI CON IL TUO NUMERO DI CELLULARE PERSONALE
    });

    return new Response(JSON.stringify({ success: true, messageId: message.sid }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error }), { status: 500 });
  }
});