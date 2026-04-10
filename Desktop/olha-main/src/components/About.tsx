import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // Frecce

export function About() {
  // Aggiungi questo subito all'interno del tuo componente (es. function About() { ... })

const images = [
  '/diplomiolga.jpeg',
  '/diploma1.jpeg', // Sostituisci con le tue immagini
  '/diploma2.jpeg',
  '/diploma3.jpeg',
  '/diploma4.jpeg',
  '/diploma5.jpeg',
  '/diploma6.jpeg',
];

const [currentIndex, setCurrentIndex] = useState(0);

// Funzione per andare avanti
const nextSlide = () => {
  setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
};

// Funzione per andare indietro
const prevSlide = () => {
  setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
};

// Autoplay ogni 6 secondi (6000 millisecondi)
useEffect(() => {
  const timer = setInterval(() => {
    nextSlide();
  }, 6000);

  // Pulisce il timer se l'utente cambia pagina o smonta il componente
  return () => clearInterval(timer);
}, [currentIndex]); // Si resetta ogni volta che cambi foto manualmente
  return (
    <section id="chi-sono" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
              <div className="aspect-[4/4] rounded-2xl overflow-hidden shadow-2xl relative group">
              {/* Immagine Dinamica */}
              <img
                src={images[currentIndex]}
                alt="Elena - Professionista Massaggi"
                className="w-full h-full object-cover transition-all duration-500 ease-in-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply pointer-events-none"></div>

              {/* Freccia Sinistra */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-stone-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 shadow-md"
                aria-label="Foto precedente"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Freccia Destra */}
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-stone-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 shadow-md"
                aria-label="Foto successiva"
              >
                <ChevronRight size={24} />
              </button>

              {/* Pallini indicatori in basso */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      index === currentIndex ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Vai alla foto ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-8 bg-stone-900 text-stone-50 p-4 sm:p-8 rounded-full shadow-xl flex flex-col items-center justify-center w-28 h-28 sm:w-40 sm:h-40 border-4 sm:border-8 border-white z-10">
              <span className="text-2xl sm:text-4xl font-serif font-bold">21</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest mt-1 text-center leading-tight">Anni di<br/>Esperienza</span>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-sm font-medium tracking-widest uppercase text-stone-500 mb-3">Chi Sono</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
                La passione per il benessere del corpo
              </h3>
            </div>
            
            <div className="prose prose-stone prose-lg text-stone-600 font-light">
              <p>
                Ciao, sono Olha. Da oltre 21 anni mi dedico con passione all'arte del massaggio, 
                aiutando le persone a ritrovare l'equilibrio psicofisico e a sciogliere le tensioni 
                accumulate nella vita quotidiana.
              </p>
              <p>
                Il mio approccio è olistico e personalizzato: ogni corpo ha una storia diversa e 
                necessita di un trattamento specifico. Ascolto le tue esigenze per offrirti 
                un'esperienza che va oltre il semplice rilassamento muscolare.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
