import { Button } from './ui/Button';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-stone-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/massaggiosportivo.jpeg"
          alt="Massaggio sportivo professionale"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-200/50 via-stone-100/50 to-stone-100"></div>
      </div>

      {/* Aggiunto w-full per far sì che il contenitore prenda tutta la larghezza disponibile */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center lg:justify-between items-center">
        
        {/* Testo Centrale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center space-y-8"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-stone-200/50 text-stone-700 text-sm font-medium tracking-wider uppercase mb-4">
            Benessere & Relax
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-stone-900 leading-tight">
            Massaggi su misura per il tuo benessere
          </h1>
          <p className="text-lg md:text-xl text-stone-950 max-w-2xl mx-auto font-light">
            Ritrova l'equilibrio tra corpo e mente con trattamenti personalizzati.
            Dalla tensione muscolare al puro relax, un'esperienza dedicata a te.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 pt-10">
            {/* Bottone Primario: Sopra, più grande e più largo */}
            <Button onClick={() => window.location.href = '#booking'} size="lg" className="w-full sm:w-auto sm:min-w-[280px] text-lg font-medium h-16 px-10 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300">
              Prenota una sessione
            </Button>

            {/* Bottone Secondario: Sotto, più piccolo e discreto */}
            <Button onClick={() => window.location.href = '#servizi'} variant="outline" className="w-full sm:w-auto sm:min-w-[220px] text-base h-12 px-8 rounded-full border-stone-400 bg-stone-50/30 backdrop-blur-sm hover:bg-stone-50/60 text-stone-800 transition-all duration-300">
              Scopri i servizi
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-stone-500">Scorri</span>
        <div className="w-[1px] h-12 bg-stone-300 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-full h-1/2 bg-stone-600"
          />
        </div>
      </motion.div>
    </section>
  );
}