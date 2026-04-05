import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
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
            {t('Contacto', 'Contact')}
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-gray-950 mb-8 leading-[0.9] tracking-tighter">
            {t('Inicia tu', 'Start your')} <span className="brand-gradient-text">{t('Proyecto', 'Project')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('Estamos listos para escuchar tus ideas y convertirlas en realidad. Solicita tu estimado gratis hoy.', 'We are ready to listen to your ideas and turn them into reality. Request your free estimate today.')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-gray-950 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-3xl font-serif font-bold mb-12 relative z-10">{t('Contacto Directo', 'Direct Contact')}</h3>
              
              <div className="space-y-10 relative z-10">
                {[
                  { icon: Phone, label: t('Teléfono', 'Phone'), value: '787-942-9032', href: 'tel:7879429032' },
                  { icon: Mail, label: 'Email', value: 'rdsolutions2022@hotmail.com', href: 'mailto:rdsolutions2022@hotmail.com' },
                  { icon: MapPin, label: t('Ubicación', 'Location'), value: 'Guayama, Puerto Rico' },
                  { icon: Clock, label: t('Horario', 'Hours'), value: t('Lunes - Viernes 8:00 AM - 5:00 PM', 'Monday - Friday 8:00 AM - 5:00 PM') }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-500 transition-all duration-500 transform group-hover:rotate-6">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-xl font-medium hover:text-brand-400 transition-colors break-all leading-tight">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-xl font-medium leading-tight">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="lg:col-span-3 bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-gray-100 relative"
          >
            <h3 className="text-4xl font-serif font-bold text-gray-950 mb-10">{t('Solicitar Estimado', 'Request Estimate')}</h3>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-sm font-bold text-gray-900 tracking-wide uppercase">{t('Nombre Completo', 'Full Name')}</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 outline-none transition-all bg-gray-50 focus:bg-white text-lg"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="phone" className="text-sm font-bold text-gray-900 tracking-wide uppercase">{t('Teléfono', 'Phone')}</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 outline-none transition-all bg-gray-50 focus:bg-white text-lg"
                    placeholder="(787) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="service" className="text-sm font-bold text-gray-900 tracking-wide uppercase">{t('Servicio de Interés', 'Service of Interest')}</label>
                <div className="relative">
                  <select 
                    id="service" 
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 outline-none transition-all bg-gray-50 focus:bg-white appearance-none text-lg"
                  >
                    <option value="">{t('Selecciona un servicio...', 'Select a service...')}</option>
                    <option value="losas">{t('Instalación de Losas', 'Tile Installation')}</option>
                    <option value="banos">{t('Remodelación de Baños', 'Bathroom Remodeling')}</option>
                    <option value="handyman">{t('Servicios Handyman', 'Handyman Services')}</option>
                    <option value="otro">{t('Otro', 'Other')}</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-sm font-bold text-gray-900 tracking-wide uppercase">{t('Detalles del Proyecto', 'Project Details')}</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 outline-none transition-all bg-gray-50 focus:bg-white resize-none text-lg"
                  placeholder={t('Cuéntanos brevemente sobre lo que necesitas...', 'Tell us briefly about what you need...')}
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-gray-950 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-brand-500 transition-all duration-500 group shadow-xl hover:shadow-brand-500/20"
              >
                {t('Enviar Mensaje', 'Send Message')}
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
