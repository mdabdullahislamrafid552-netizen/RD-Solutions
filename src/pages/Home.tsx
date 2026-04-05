import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

export default function Home() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-gray-950">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img 
            src="https://karinrossdesigns.com/wp-content/uploads/2023/02/bathroom-remodel.jpg" 
            alt="Arquitectura moderna" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/10 via-gray-950/40 to-gray-950 z-10"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left mt-20 flex flex-col items-start">
          <div className="overflow-hidden mb-6">
            <motion.p 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
              className="text-brand-400 font-medium tracking-widest uppercase text-sm"
            >
              Guayama, Puerto Rico
            </motion.p>
          </div>
          
          <div className="overflow-hidden mb-4">
            <motion.h1 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease, delay: 0.3 }}
              className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tight leading-[0.9]"
            >
              {t('Creamos Espacios.', 'We Create Spaces.')}
            </motion.h1>
          </div>
          
          <div className="overflow-hidden mb-12">
            <motion.h1 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease, delay: 0.4 }}
              className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-brand-500 tracking-tight leading-[0.9]"
            >
              {t('Construimos Sueños.', 'We Build Dreams.')}
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-6"
          >
            <Link 
              to="/contacto" 
              className="group relative px-8 py-4 bg-brand-500 text-white rounded-full font-medium text-lg overflow-hidden transition-all hover:scale-105"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <span className="relative flex items-center gap-2">
                {t('Solicitar Estimado', 'Request Estimate')}
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
              </span>
            </Link>
            <a 
              href="tel:7879429032" 
              className="text-white hover:text-brand-400 transition-colors font-medium text-lg flex items-center gap-2"
            >
              {t('Llamar:', 'Call:')} 787-942-9032
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-xs uppercase tracking-widest">{t('Descubrir', 'Discover')}</span>
          <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
            <motion.div 
              animate={{ y: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-full bg-brand-500"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro / Stats */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-950 mb-8 leading-tight">
                {t('Elevando el estándar de la construcción en Puerto Rico.', 'Elevating the standard of construction in Puerto Rico.')}
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-10">
                {t('En RD Solutions, combinamos artesanía tradicional con diseño moderno. Cada losa, cada pared y cada detalle es ejecutado con precisión milimétrica.', 'At RD Solutions, we combine traditional craftsmanship with modern design. Every tile, every wall, and every detail is executed with pinpoint precision.')}
              </p>
              <div className="grid grid-cols-2 gap-10">
                <div>
                  <p className="text-5xl font-serif font-bold text-brand-500 mb-2">+10</p>
                  <p className="text-gray-900 font-medium uppercase tracking-wider text-sm">{t('Años de Experiencia', 'Years of Experience')}</p>
                </div>
                <div>
                  <p className="text-5xl font-serif font-bold text-brand-500 mb-2">100%</p>
                  <p className="text-gray-900 font-medium uppercase tracking-wider text-sm">{t('Satisfacción', 'Satisfaction')}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80" 
                alt="Detalle de baño moderno" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border border-black/10 rounded-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease }}
            className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-950 max-w-2xl">
              {t('Nuestra', 'Our')} <span className="text-brand-500">{t('Experiencia', 'Expertise')}</span>
            </h2>
            <Link to="/servicios" className="group flex items-center gap-2 text-gray-900 font-medium hover:text-brand-500 transition-colors">
              {t('Ver todos los servicios', 'View all services')}
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="group relative bg-gray-950 text-white p-8 md:p-10 rounded-[2.5rem] overflow-hidden min-h-[400px] flex flex-col"
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110">
                <img src="https://lirp.cdn-website.com/05cefc6e/dms3rep/multi/opt/Professional+Bathroom+Tile+Installation-640w.jpg" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-end flex-grow">
                <div className="mb-auto flex justify-between items-start">
                  <span className="text-brand-400 font-medium tracking-widest uppercase text-[10px] md:text-xs bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">{t('Especialidad', 'Specialty')}</span>
                  <span className="text-4xl md:text-5xl font-serif font-bold opacity-20">01</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">{t('Instalación de Losas', 'Tile Installation')}</h3>
                <p className="text-gray-300 text-sm md:text-base mb-6 line-clamp-2">{t('Acabados perfectos en pisos y paredes. Precisión que se siente en cada paso.', 'Perfect finishes on floors and walls. Precision you can feel in every step.')}</p>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-brand-500 transition-all duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
              className="group relative bg-gray-950 text-white p-8 md:p-10 rounded-[2.5rem] overflow-hidden lg:col-span-2 min-h-[400px] flex flex-col"
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110">
                <img src="https://prestigecontractorsinc.com/wp-content/uploads/2025/06/bathroom-remodeling-1.jpg" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-end flex-grow">
                <div className="mb-auto flex justify-between items-start">
                  <span className="text-brand-400 font-medium tracking-widest uppercase text-[10px] md:text-xs bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">{t('Especialidad', 'Specialty')}</span>
                  <span className="text-4xl md:text-5xl font-serif font-bold opacity-20">02</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-3">{t('Remodelación de Baños', 'Bathroom Remodeling')}</h3>
                <p className="text-gray-300 text-sm md:text-base max-w-md mb-6">{t('Diseño contemporáneo y ejecución impecable para crear tu oasis personal.', 'Contemporary design and flawless execution to create your personal oasis.')}</p>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-brand-500 transition-all duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
              className="group relative bg-gray-950 text-white p-8 md:p-10 rounded-[2.5rem] overflow-hidden lg:col-span-3 flex flex-col md:flex-row items-center justify-between gap-10 min-h-[300px]"
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110">
                <img src="https://amcohi.com/wp-content/uploads/2024/11/Bathroom-Remodeling-Services-Featured-Image.jpg" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/60 to-transparent"></div>

              <div className="relative z-10 flex-1">
                <span className="text-brand-400 font-medium tracking-widest uppercase text-[10px] md:text-xs bg-white/10 backdrop-blur-md px-3 py-1 rounded-full mb-4 inline-block">{t('Mantenimiento', 'Maintenance')}</span>
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">{t('Servicios Handyman', 'Handyman Services')}</h3>
                <p className="text-gray-300 text-sm md:text-base max-w-xl">{t('Soluciones rápidas y profesionales para mantener tu propiedad en estado óptimo. Desde pintura hasta reparaciones generales.', 'Fast and professional solutions to keep your property in optimal condition. From painting to general repairs.')}</p>
              </div>
              <div className="relative z-10 w-14 h-14 md:w-16 md:h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-brand-500 transition-all duration-500 group-hover:rotate-45 shrink-0">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-950 mb-6">
              {t('El Arte de la', 'The Art of')} <span className="text-brand-500">{t('Transformación', 'Transformation')}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('Desliza para ver la diferencia. Resultados que superan expectativas.', 'Swipe to see the difference. Results that exceed expectations.')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease }}
              className="group"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl mb-8 border border-gray-100">
                <BeforeAfterSlider 
                  beforeImage="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80"
                  afterImage="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80"
                  beforeAlt={t('Antes', 'Before')}
                  afterAlt={t('Después', 'After')}
                />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-950">{t('Baño Principal Moderno', 'Modern Master Bath')}</h3>
              <p className="text-gray-500 mt-2">Guayama, PR</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease, delay: 0.2 }}
              className="group lg:mt-24"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl mb-8 border border-gray-100">
                <BeforeAfterSlider 
                  beforeImage="https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80"
                  afterImage="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80"
                  beforeAlt={t('Antes', 'Before')}
                  afterAlt={t('Después', 'After')}
                />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-950">{t('Instalación Porcelanato', 'Porcelain Installation')}</h3>
              <p className="text-gray-500 mt-2">Salinas, PR</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Premium CTA */}
      <section className="relative py-32 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-500/20 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-10"
          >
            {t('Iniciemos tu próximo', 'Let\'s start your next')} <br />
            <span className="text-brand-400">{t('gran proyecto.', 'great project.')}</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            <Link 
              to="/contacto" 
              className="inline-flex items-center gap-3 bg-white text-gray-950 px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-500 hover:text-white transition-colors duration-500"
            >
              {t('Solicitar Estimado', 'Request Estimate')}
              <ArrowUpRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
