import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-950 text-white pt-40 pb-12 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-500/5 blur-[100px] rounded-full -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="text-6xl md:text-8xl font-serif font-bold mb-10 leading-[0.9] tracking-tighter">
              {t('Hablemos de', 'Let\'s talk about')}<br />
              <span className="brand-gradient-text">{t('tu proyecto.', 'your project.')}</span>
            </h2>
            <Link 
              to="/contacto" 
              className="inline-flex items-center gap-4 text-2xl font-medium border-b-2 border-brand-500 pb-2 hover:text-brand-500 transition-all duration-500 group"
            >
              {t('Iniciar una conversación', 'Start a conversation')}
              <ArrowUpRight className="w-8 h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-12 lg:pt-8">
            <div>
              <h4 className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-8">{t('Navegación', 'Navigation')}</h4>
              <ul className="space-y-5">
                {[
                  { name: t('Inicio', 'Home'), path: '/' },
                  { name: t('Servicios', 'Services'), path: '/servicios' },
                  { name: t('Proyectos', 'Projects'), path: '/proyectos' },
                  { name: t('Nosotros', 'About'), path: '/nosotros' }
                ].map((link, i) => (
                  <li key={i}>
                    <Link to={link.path} className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                      <span className="w-0 h-[1px] bg-brand-500 group-hover:w-4 transition-all duration-300"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-8">{t('Contacto', 'Contact')}</h4>
              <ul className="space-y-6">
                <li>
                  <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-1">{t('Teléfono', 'Phone')}</p>
                  <a href="tel:7879429032" className="text-gray-300 hover:text-brand-400 transition-colors text-lg">787-942-9032</a>
                </li>
                <li>
                  <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:rdsolutions2022@hotmail.com" className="text-gray-300 hover:text-brand-400 transition-colors text-lg break-all">rdsolutions2022@hotmail.com</a>
                </li>
                <li>
                  <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-1">{t('Ubicación', 'Location')}</p>
                  <p className="text-gray-300 text-lg">Guayama, Puerto Rico</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Massive Footer Text */}
        <div className="border-t border-white/5 pt-20 pb-12">
          <h2 className="text-[15vw] leading-none font-serif font-bold text-white/[0.02] tracking-tighter text-center select-none pointer-events-none">
            RD SOLUTIONS
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-medium text-gray-600 tracking-widest uppercase border-t border-white/5 pt-12">
          <p>&copy; {new Date().getFullYear()} RD Solutions. {t('Todos los derechos reservados.', 'All rights reserved.')}</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors duration-300 flex items-center gap-2 group">
              <Facebook className="w-4 h-4" />
              <span className="hidden sm:inline">Facebook</span>
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300 flex items-center gap-2 group">
              <Instagram className="w-4 h-4" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
