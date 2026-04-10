import { supabase } from './supabase';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';

const TIMEZONE = 'Europe/Rome';
const BUFFER_MINUTES = 10;
const SLOT_INTERVAL = 15; // Generiamo disponibilità ogni 15 minuti

// Configurazione orari di apertura in minuti dalla mezzanotte
const SCHEDULE_RULES = {
  1: null, // Lunedì: Chiuso
  2: { open: 9 * 60, close: 21 * 60 }, // Martedì: 09:00 - 21:00
  3: { open: 9 * 60, close: 21 * 60 }, // Mercoledì: 09:00 - 21:00
  4: { open: 9 * 60, close: 21 * 60 }, // Giovedì: 09:00 - 21:00
  5: { open: 9 * 60, close: 21 * 60 }, // Venerdì: 09:00 - 21:00
  6: { open: 9 * 60, close: 17 * 60 }, // Sabato: 09:00 - 17:00
  0: { open: 17 * 60, close: 21 * 60 } // Domenica: 17:00 - 21:00
};

const minutesToTime = (mins: number) => {
  const h = Math.floor(mins / 60).toString().padStart(2, '0');
  const m = (mins % 60).toString().padStart(2, '0');
  return `${h}:${m}`;
};

export async function getAvailableSlots(dateStr: string, serviceDuration: number): Promise<string[]> {
  const targetDate = new Date(dateStr);
  const dayOfWeek = targetDate.getDay();
  const rules = SCHEDULE_RULES[dayOfWeek as keyof typeof SCHEDULE_RULES];

  if (!rules) return [];

  const startOfDayUtc = fromZonedTime(`${dateStr}T00:00:00`, TIMEZONE).toISOString();
  const endOfDayUtc = fromZonedTime(`${dateStr}T23:59:59`, TIMEZONE).toISOString();

  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('start_time, end_time')
    .gte('start_time', startOfDayUtc)
    .lte('end_time', endOfDayUtc);

  if (error) {
    console.error('Errore fetch bookings:', error);
    return [];
  }

  const bookedIntervals = (bookings || []).map(b => {
    const startLocal = toZonedTime(new Date(b.start_time), TIMEZONE);
    const endLocal = toZonedTime(new Date(b.end_time), TIMEZONE);

    return {
      startMins: startLocal.getHours() * 60 + startLocal.getMinutes(),
      endMins: endLocal.getHours() * 60 + endLocal.getMinutes()
    };
  });

  const availableSlots: string[] = [];
  const requiredTotalDuration = serviceDuration + BUFFER_MINUTES;

  for (let mins = rules.open; (mins + requiredTotalDuration) <= rules.close; mins += SLOT_INTERVAL) {
    const slotStart = mins;
    const slotEnd = mins + requiredTotalDuration;

    const isOverlapping = bookedIntervals.some(booking => {
      return slotStart < booking.endMins && slotEnd > booking.startMins;
    });

    if (!isOverlapping) {
      availableSlots.push(minutesToTime(slotStart));
    }
  }

  return availableSlots;
}

export async function createOnlineBooking(
  dateStr: string,
  timeStr: string,
  duration: number,
  customer: { name: string, email: string, phone: string, service: string, note: string }
) {
  const startLocalString = `${dateStr}T${timeStr}:00`;
  const startUtcDate = fromZonedTime(startLocalString, TIMEZONE);
  
  const totalMinutes = duration + BUFFER_MINUTES;
  const endUtcDate = new Date(startUtcDate.getTime() + (totalMinutes * 60 * 1000));

  const { data, error } = await supabase
    .from('bookings')
    .insert([{
      start_time: startUtcDate.toISOString(),
      end_time: endUtcDate.toISOString(),
      booking_type: 'online',
      service_id: customer.service,
      service_duration: duration,
      buffer_minutes: BUFFER_MINUTES,
      customer_name: customer.name,
      customer_email: customer.email,
      customer_phone: customer.phone,
      notes: customer.note
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}