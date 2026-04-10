import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Mail, Phone } from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { getAvailableSlots, createOnlineBooking } from '@/src/lib/bookingService';

// Giorni della settimana disponibili (es. martedì - domenica, lunedì chiuso)
const GIORNI_CHIUSI = [1]; // 1 = lunedì

export function Booking() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Form state
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefono: '',
    servizio: 'Massaggio Sportivo',
    note: ''
  });
  

  const [privacy, setPrivacy] = useState(false);

  // Mappa per determinare la durata del massaggio in base alla scelta nel select
  const getServiceDuration = (servizio: string) => {
    if (servizio.toLowerCase().includes('rilassante')) return 80;
    if (servizio.toLowerCase().includes('fuoco')) return 120;
    return 60; // Durata standard per Sportivo, Olistico, Linfodrenante, ecc.
  };

  // Carica gli orari liberi ogni volta che cambia la data selezionata o il servizio
  useEffect(() => {
    async function fetchSlots() {
      if (!selectedDate) {
        setAvailableTimes([]);
        return;
      }
      setLoadingTimes(true);
      try {
        const duration = getServiceDuration(formData.servizio);
        const slots = await getAvailableSlots(selectedDate, duration);
        setAvailableTimes(slots);
      } catch (error) {
        console.error('Errore nel caricamento degli slot:', error);
      } finally {
        setLoadingTimes(false);
      }
    }
    
    setSelectedTime(''); // Resetta l'ora se si cambia la data/servizio
    fetchSlots();
  }, [selectedDate, formData.servizio]);

  // Genera le date disponibili (prossimi 30 giorni)
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dayOfWeek = date.getDay();
      // Salta lunedì (1) o altri giorni chiusi
      if (!GIORNI_CHIUSI.includes(dayOfWeek)) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }
    return dates;
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedTime('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !formData.nome || !formData.email || !privacy) {
      alert('Completa tutti i campi richiesti');
      return;
    }

    setSubmitting(true);
    setSubmitStatus('idle');

    try {
      const duration = getServiceDuration(formData.servizio);
      await createOnlineBooking(selectedDate, selectedTime, duration, {
        name: formData.nome,
        email: formData.email,
        phone: formData.telefono,
        service: formData.servizio,
        note: formData.note
      });

      // Ricarica per aggiornare subito le disponibilità per gli utenti successivi
      const slots = await getAvailableSlots(selectedDate, duration);
      setAvailableTimes(slots);

      setSubmitStatus('success');
      setFormData({ nome: '', email: '', telefono: '', servizio: 'Massaggio Sportivo', note: '' });
      setSelectedDate('');
      setSelectedTime('');
      setPrivacy(false);
    } catch (error) {
      console.error('Errore prenotazione:', error);
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const availableDates = generateDates();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-stone-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-medium tracking-widest uppercase text-stone-500 mb-3">Prenota Ora</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight mb-6">
            Scegli il tuo orario preferito
          </h3>
          <p className="text-lg text-stone-600 font-light">
            Seleziona una data e un orario disponibili. Riceverai una conferma via email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendario */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-stone-100">
              <h4 className="text-2xl font-serif text-stone-900 mb-8 flex items-center gap-3">
                <Calendar size={28} className="text-stone-600" />
                Seleziona Data e Ora
              </h4>

                <>
                  {/* Date Grid */}
                  <div className="mb-10">
                    <p className="text-sm font-medium text-stone-700 mb-4">Date Disponibili</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
                      {availableDates.map(date => {
                        const isSelected = selectedDate === date;
                        return (
                          <button
                            key={date}
                            onClick={() => handleDateSelect(date)}
                            className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                              isSelected
                                ? 'bg-stone-900 text-white ring-2 ring-stone-600'
                                : 'bg-stone-100 text-stone-900 hover:bg-stone-200'
                            }`}
                          >
                            <div className="text-sm">{formatDate(date)}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Grid */}
                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 pt-8 border-t border-stone-200"
                    >
                      <p className="text-sm font-medium text-stone-700 mb-4">Orari Disponibili</p>
                      {loadingTimes ? (
                        <div className="flex justify-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-stone-900"></div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {availableTimes.length > 0 ? (
                            availableTimes.map(time => {
                            const isSelected = selectedTime === time;
                            return (
                              <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={`p-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                                  isSelected
                                    ? 'bg-green-600 text-white ring-2 ring-green-400'
                                    : 'bg-stone-50 text-stone-900 border border-stone-200 hover:bg-stone-100'
                                }`}
                              >
                                <Clock size={16} />
                                {time}
                              </button>
                            );
                            })
                          ) : (
                            <p className="col-span-full text-center text-stone-500 italic py-4">Nessun orario disponibile per questa data</p>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </>
            </div>
          </motion.div>

          {/* Form Prenotazione */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100 sticky top-24">
              <h4 className="text-2xl font-serif text-stone-900 mb-6">Riepilogo Prenotazione</h4>

              {submitStatus === 'success' ? (
                <div className="bg-emerald-50 text-emerald-800 p-6 rounded-xl text-center border border-emerald-100">
                  <p className="font-medium mb-2">Prenotazione confermata!</p>
                  <p className="text-sm opacity-80 mb-4">Un'email di conferma è stata inviata.</p>
                  <Button
                    variant="outline"
                    className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                    onClick={() => setSubmitStatus('idle')}
                  >
                    Nuova prenotazione
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Data e Ora Selezionate */}
                  {selectedDate && selectedTime && (
                    <div className="bg-stone-50 p-4 rounded-lg border-l-4 border-stone-900 mb-6">
                      <p className="text-sm text-stone-600 mb-1">Data e Ora Selezionati</p>
                      <p className="text-lg font-semibold text-stone-900">
                        {formatDate(selectedDate)} alle {selectedTime}
                      </p>
                    </div>
                  )}

                  {/* Form Fields */}
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-stone-700 mb-2">
                      Nome *
                    </label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Es. Mario Rossi"
                      required
                      className="bg-stone-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="tua@email.it"
                      required
                      className="bg-stone-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-stone-700 mb-2">
                      Telefono
                    </label>
                    <Input
                      id="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="+39 3xx xxx xxxx"
                      className="bg-stone-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="servizio" className="block text-sm font-medium text-stone-700 mb-2">
                      Servizio
                    </label>
                    <select
                      id="servizio"
                      value={formData.servizio}
                      onChange={(e) => setFormData({ ...formData, servizio: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:ring-2 focus:ring-stone-900 focus:border-transparent"
                    >
                      <option>Massaggio Sportivo</option>
                      <option>Massaggio Rilassante</option>
                      <option>Antica Terapia Del Fuoco</option>
                      <option>Massaggio Linfodrenante</option>
                      <option>Massaggio "Plastica fasciale del corpo e viso"</option>
                      <option>Massaggio Olistico</option>
                      <option>Massaggio Con Il Piede</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="note" className="block text-sm font-medium text-stone-700 mb-2">
                      Note (opzionale)
                    </label>
                    <Textarea
                      id="note"
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      placeholder="Es. problemi specifici, allergie..."
                      className="min-h-[80px] bg-stone-50 resize-none"
                    />
                  </div>

                  <div className="flex items-start">
                    <input
                      id="privacy-booking"
                      type="checkbox"
                      checked={privacy}
                      onChange={(e) => setPrivacy(e.target.checked)}
                      required
                      className="mt-1 w-4 h-4 rounded border-stone-300 text-stone-900"
                    />
                    <label htmlFor="privacy-booking" className="ml-3 text-xs text-stone-600">
                      Acconsento al trattamento dei dati secondo la <a href="/privacy-policy" className="text-stone-900 underline">Privacy Policy</a>
                    </label>
                  </div>

                  {submitStatus === 'error' && (
                    <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md border border-red-100">
                      Errore nella prenotazione. Riprova.
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-12 text-base rounded-xl"
                    disabled={!selectedDate || !selectedTime || submitting}
                  >
                    {submitting ? 'In corso...' : 'Conferma Prenotazione'}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
