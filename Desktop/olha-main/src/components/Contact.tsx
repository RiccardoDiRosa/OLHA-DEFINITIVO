import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from './ui/Button';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Grazie per il tuo messaggio! Ti ricontatterò al più presto.");
  };

  return (
    <section id="contatti" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Titolo più compatto */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-sm font-medium tracking-widest uppercase text-stone-500 mb-2">Contatti</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-stone-900 leading-tight mb-4">
            Prenota il tuo momento di relax
          </h3>
          <p className="text-base text-stone-600 font-light">
            Scegli il modo che preferisci per contattarmi. Sono a tua disposizione per informazioni o per fissare un appuntamento.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-stone-50 p-6 md:p-8 rounded-3xl border border-stone-100"
          >
            {/* Informazioni su 4 colonne invece di 2 (sui PC) e 2 colonne sui tablet */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              
              {/* Telefono */}
              <div className="flex flex-col items-center text-center">
                <div className="bg-white p-3 rounded-full shadow-sm text-stone-900 mb-3">
                  <Phone size={32} />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">Telefono</p>
                  <a href="tel:+393517050410" className="text-base text-stone-900 hover:text-stone-600 transition-colors">
                    +39 351 705 0410
                  </a>
                </div>
              </div>
              
              {/* Email */}
              <div className="flex flex-col items-center text-center">
                <div className="bg-white p-3 rounded-full shadow-sm text-stone-900 mb-3">
                  <Mail size={32} />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">Email</p>
                  <a href="mailto:olhatsymbal10@gmail.com" className="text-base text-stone-900 hover:text-stone-600 transition-colors break-words">
                    olhatsymbal10@gmail.com
                  </a>
                </div>
              </div>
              
              {/* Studio */}
              <div className="flex flex-col items-center text-center">
                <div className="bg-white p-3 rounded-full shadow-sm text-stone-900 mb-3">
                  <MapPin size={32} />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">Studio</p>
                  <p className="text-base text-stone-900">
                    Via Monte Resegone <br />
                    20044 Arese MI
                  </p>
                </div>
              </div>
              
              {/* Orari */}
              <div className="flex flex-col items-center text-center">
                <div className="bg-white p-3 rounded-full shadow-sm text-stone-900 mb-3">
                  <Clock size={32} />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">Orari</p>
                  <p className="text-sm text-stone-900 leading-snug">
                    Mar - Ven: 9:00 - 21:00<br />
                    Sabato: 9:00 - 17:00<br />
                    Domenica: 17:00 - 21:00
                  </p>
                </div>
              </div>

            </div>

            {/* Separatore visivo */}
            <div className="h-px bg-stone-200 w-full mb-8"></div>

            {/* Pulsanti Social - Impaginati su 3 colonne nei PC e 1 colonna nei telefoni */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              
              {/* Pulsante WhatsApp */}
              <Button 
                onClick={() => window.open("https://wa.me/393517050410", "_blank", "noopener,noreferrer")}
                className="w-full h-14 rounded-xl bg-[#25D366] hover:bg-[#40DF7C] hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg hover:shadow-[#25D366]/30 transition-all duration-300 border-none"
              >
                <div 
                  className="flex items-center justify-center text-white text-[20px] lg:text-[22px] font-normal leading-none w-full h-full"
                  style={{ fontFamily: '"ADLaM Display", sans-serif' }}
                >
                  WhatsApp
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="ml-2 shrink-0">
                    <path d="M10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20C8.29798 20.0024 6.62372 19.5686 5.13701 18.74L4.83201 18.562L1.80001 19.454C1.63501 19.5026 1.46033 19.5083 1.29252 19.4705C1.12472 19.4327 0.969349 19.3526 0.841145 19.238C0.712942 19.1233 0.616152 18.9778 0.559951 18.8152C0.503751 18.6526 0.490002 18.4784 0.520008 18.309L0.546008 18.2L1.43801 15.168C0.495062 13.6093 -0.00231244 11.8218 8.08285e-06 10C8.08285e-06 4.477 4.47701 0 10 0ZM10 2C8.56764 1.99974 7.16146 2.38406 5.92834 3.11281C4.69521 3.84157 3.68036 4.88804 2.98977 6.14294C2.29918 7.39784 1.95817 8.81514 2.00237 10.2468C2.04656 11.6785 2.47433 13.0721 3.24101 14.282C3.43901 14.594 3.52401 14.978 3.45701 15.359L3.41801 15.522L2.97701 17.023L4.47801 16.582C4.91101 16.454 5.36101 16.532 5.71801 16.759C6.76634 17.4228 7.9547 17.8336 9.18915 17.959C10.4236 18.0844 11.6703 17.921 12.8307 17.4816C13.9911 17.0422 15.0334 16.3389 15.8752 15.4273C16.717 14.5157 17.3352 13.4208 17.6809 12.2291C18.0266 11.0374 18.0904 9.78168 17.8673 8.56111C17.6441 7.34053 17.14 6.1886 16.395 5.19638C15.65 4.20415 14.6843 3.39883 13.5744 2.84408C12.4645 2.28933 11.2408 2.00036 10 2ZM7.10201 5.184C7.21283 5.13654 7.33403 5.11851 7.45386 5.13165C7.57369 5.14479 7.68811 5.18866 7.78601 5.259C8.29001 5.627 8.69001 6.121 9.03401 6.603L9.36101 7.077L9.51401 7.302C9.60261 7.43096 9.64614 7.58557 9.63782 7.74182C9.6295 7.89806 9.5698 8.04718 9.46801 8.166L9.39301 8.242L8.46901 8.928C8.42504 8.9606 8.39414 9.00781 8.38186 9.06115C8.36958 9.11449 8.37672 9.17046 8.40201 9.219C8.61201 9.599 8.98301 10.166 9.40901 10.592C9.83601 11.018 10.429 11.414 10.835 11.647C10.923 11.697 11.029 11.681 11.101 11.616L11.139 11.571L11.74 10.656C11.8502 10.5088 12.0131 10.4101 12.1946 10.3806C12.3761 10.3512 12.5619 10.3932 12.713 10.498L13.256 10.877C13.796 11.262 14.315 11.676 14.726 12.201C14.8021 12.2997 14.8504 12.4168 14.866 12.5404C14.8817 12.664 14.8641 12.7895 14.815 12.904C14.419 13.828 13.416 14.615 12.374 14.577L12.215 14.567L12.024 14.549L11.916 14.535L11.678 14.495C10.754 14.321 9.27301 13.797 7.73801 12.263C6.20401 10.728 5.68001 9.247 5.50601 8.323L5.46601 8.085L5.44101 7.877L5.42801 7.702L5.42401 7.627C5.38601 6.583 6.17701 5.58 7.10201 5.184Z" fill="white"/>
                  </svg>
                </div>
              </Button>

              {/* Pulsante Instagram */}
              <Button 
                onClick={() => window.open("https://www.instagram.com/olha_tsymbal?igsh=MXQxMzlwbzh6anE5OQ%3D%3D", "_blank", "noopener,noreferrer")}
                className="w-full h-14 rounded-xl bg-[linear-gradient(270deg,#E6683C_0%,#DC2743_27.4%,#CC2366_50%,#BC1888_75%,#F09433_100%)] hover:saturate-150 hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] hover:shadow-xl hover:shadow-[#CC2366]/30 transition-all duration-300 border-none"
              >
                <div 
                  className="flex items-center justify-center text-white text-[20px] lg:text-[22px] font-normal leading-none w-full h-full"
                  style={{ fontFamily: '"ADLaM Display", sans-serif' }}
                >
                  Instagram
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="ml-2 shrink-0">
                    <path d="M5.8 0H14.2C17.4 0 20 2.6 20 5.8V14.2C20 15.7383 19.3889 17.2135 18.3012 18.3012C17.2135 19.3889 15.7383 20 14.2 20H5.8C2.6 20 0 17.4 0 14.2V5.8C0 4.26174 0.61107 2.78649 1.69878 1.69878C2.78649 0.61107 4.26174 0 5.8 0ZM5.6 2C4.64522 2 3.72955 2.37928 3.05442 3.05442C2.37928 3.72955 2 4.64522 2 5.6V14.4C2 16.39 3.61 18 5.6 18H14.4C15.3548 18 16.2705 17.6207 16.9456 16.9456C17.6207 16.2705 18 15.3548 18 14.4V5.6C18 3.61 16.39 2 14.4 2H5.6ZM15.25 3.5C15.5815 3.5 15.8995 3.6317 16.1339 3.86612C16.3683 4.10054 16.5 4.41848 16.5 4.75C16.5 5.08152 16.3683 5.39946 16.1339 5.63388C15.8995 5.8683 15.5815 6 15.25 6C14.9185 6 14.6005 5.8683 14.3661 5.63388C14.1317 5.39946 14 5.08152 14 4.75C14 4.41848 14.1317 4.10054 14.3661 3.86612C14.6005 3.6317 14.9185 3.5 15.25 3.5ZM10 5C11.3261 5 12.5979 5.52678 13.5355 6.46447C14.4732 7.40215 15 8.67392 15 10C15 11.3261 14.4732 12.5979 13.5355 13.5355C12.5979 14.4732 11.3261 15 10 15C8.67392 15 7.40215 14.4732 6.46447 13.5355C5.52678 12.5979 5 11.3261 5 10C5 8.67392 5.52678 7.40215 6.46447 6.46447C7.40215 5.52678 8.67392 5 10 5ZM10 7C9.20435 7 8.44129 7.31607 7.87868 7.87868C7.31607 8.44129 7 9.20435 7 10C7 10.7956 7.31607 11.5587 7.87868 12.1213C8.44129 12.6839 9.20435 13 10 13C10.7956 13 11.5587 12.6839 12.1213 12.1213C12.6839 11.5587 13 10.7956 13 10C13 9.20435 12.6839 8.44129 12.1213 7.87868C11.5587 7.31607 10.7956 7 10 7Z" fill="white"/>
                  </svg>
                </div>
              </Button>

              {/* Pulsante Facebook */}
              <Button 
                onClick={() => window.open("https://www.facebook.com/olha.tsymbal?locale=it_IT", "_blank", "noopener,noreferrer")}
                className="w-full h-14 rounded-xl bg-[#3B5998] hover:bg-[#4C70BA] hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg hover:shadow-[#3B5998]/30 transition-all duration-300 border-none"
              >
                <div 
                  className="flex items-center justify-center text-white text-[20px] lg:text-[22px] font-normal leading-none w-full h-full"
                  style={{ fontFamily: '"ADLaM Display", sans-serif' }}
                >
                  Facebook
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-2 shrink-0">
                    <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" fill="white"/>
                  </svg>
                </div>
              </Button>

            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}