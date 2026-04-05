import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: '01',
      title: t('Instalación de Losas', 'Tile Installation'),
      description: t('Especialistas en instalación de porcelanato, cerámica y losas de gran formato para interiores y exteriores. Garantizamos nivelación perfecta y acabados duraderos.', 'Specialists in porcelain, ceramic, and large-format tile installation for interiors and exteriors. We guarantee perfect leveling and durable finishes.'),
      features: [
        t('Pisos y paredes', 'Floors and walls'),
        t('Baños y cocinas', 'Bathrooms and kitchens'),
        t('Terrazas y exteriores', 'Terraces and exteriors'),
        t('Remoción de losas existentes', 'Removal of existing tiles')
      ],
      image: "https://lirp.cdn-website.com/05cefc6e/dms3rep/multi/opt/Professional+Bathroom+Tile+Installation-640w.jpg"
    },
    {
      id: '02',
      title: t('Remodelación de Baños', 'Bathroom Remodeling'),
      description: t('Transformamos tu baño anticuado en un oasis moderno y funcional. Manejamos todo el proceso, desde la demolición hasta los toques finales.', 'We transform your outdated bathroom into a modern and functional oasis. We handle the entire process, from demolition to the final touches.'),
      features: [
        t('Diseño y planificación', 'Design and planning'),
        t('Instalación de duchas y bañeras', 'Shower and bathtub installation'),
        t('Plomería básica', 'Basic plumbing'),
        t('Instalación de vanities y espejos', 'Vanity and mirror installation')
      ],
      image: "https://prestigecontractorsinc.com/wp-content/uploads/2025/06/bathroom-remodeling-1.jpg"
    },
    {
      id: '03',
      title: t('Servicios Handyman', 'Handyman Services'),
      description: t('Soluciones confiables para el mantenimiento y reparación de tu hogar o negocio. Ningún trabajo es demasiado pequeño para nuestro equipo de profesionales.', 'Reliable solutions for the maintenance and repair of your home or business. No job is too small for our team of professionals.'),
      features: [
        t('Pintura interior y exterior', 'Interior and exterior painting'),
        t('Reparaciones de gypsum board', 'Drywall repairs'),
        t('Instalación de puertas y ventanas', 'Door and window installation'),
        t('Mantenimiento general', 'General maintenance')
      ],
      image: "https://amcohi.com/wp-content/uploads/2024/11/Bathroom-Remodeling-Services-Featured-Image.jpg"
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-4xl mx-auto mb-32"
        >
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 bg-brand-50 text-brand-500 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
          >
            {t('Nuestra Oferta', 'Our Offering')}
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-gray-950 mb-8 leading-[0.9] tracking-tighter">
            {t('Nuestros', 'Our')} <span className="brand-gradient-text">{t('Servicios', 'Services')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('Soluciones profesionales en construcción y remodelación, adaptadas a tus necesidades y presupuesto.', 'Professional solutions in construction and remodeling, adapted to your needs and budget.')}
          </p>
        </motion.div>

        <div className="space-y-40">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-6 bg-brand-500/5 rounded-[3rem] -z-10 transform -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
                <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
                <div className="absolute -bottom-10 -right-10 text-[10rem] md:text-[14rem] font-serif font-bold text-gray-900/[0.03] leading-none select-none pointer-events-none">
                  {service.id}
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-12 h-[1px] bg-brand-500"></span>
                  <span className="text-brand-500 font-bold tracking-widest uppercase text-xs">
                    {t('Servicio', 'Service')} {service.id}
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-950 mb-8 leading-tight">{service.title}</h2>
                <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-12">
                  {service.features.map((feature, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 text-gray-900 font-medium group/item"
                    >
                      <div className="w-6 h-6 rounded-full bg-brand-50 flex items-center justify-center group-hover/item:bg-brand-500 transition-colors duration-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-sm md:text-base">{feature}</span>
                    </motion.div>
                  ))}
                </div>
                <Link 
                  to="/contacto" 
                  className="inline-flex items-center gap-3 bg-gray-950 text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-500 transition-all duration-500 group shadow-lg hover:shadow-brand-500/20"
                >
                  {t('Solicitar estimado', 'Request estimate')}
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
