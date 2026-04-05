import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: t('Inicio', 'Home'), path: '/' },
    { name: t('Servicios', 'Services'), path: '/servicios' },
    { name: t('Proyectos', 'Projects'), path: '/proyectos' },
    { name: t('Nosotros', 'About'), path: '/nosotros' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6 pointer-events-none">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            'pointer-events-auto flex items-center justify-between w-full max-w-6xl transition-all duration-500 rounded-full px-6 py-3',
            isScrolled 
              ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)]' 
              : 'bg-transparent'
          )}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="https://i.imgur.com/sGhAbig.png" 
              alt="RD Solutions Logo" 
              className="h-16 md:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105" 
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-sm font-medium transition-all duration-300 relative group overflow-hidden',
                  isScrolled ? 'text-gray-600 hover:text-gray-950' : 'text-gray-300 hover:text-white'
                )}
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-500 transform origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
            ))}
            
            <div className="flex items-center gap-3 pl-2 border-l border-gray-300/30">
              <button
                onClick={toggleLanguage}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 font-medium text-xs tracking-wider",
                  isScrolled 
                    ? "border-gray-200 text-gray-600 hover:text-gray-950 hover:border-gray-400" 
                    : "border-white/20 text-white hover:bg-white/10"
                )}
              >
                <Globe className="w-3.5 h-3.5" />
                {language === 'es' ? 'EN' : 'ES'}
              </button>

              <Link
                to="/contacto"
                className="flex items-center gap-2 bg-brand-500 text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-gray-950 transition-all duration-500"
              >
                <span>{t('Estimado Gratis', 'Free Estimate')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className={cn(
                "flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 font-medium text-xs",
                isScrolled 
                  ? "border-gray-200 text-gray-600" 
                  : "border-white/20 text-white"
              )}
            >
              {language === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              className={cn(
                "p-2 transition-colors rounded-full",
                isScrolled ? "text-gray-950 bg-gray-100" : "text-white bg-white/10 backdrop-blur-md"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-gray-950 flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <img 
                src="https://i.imgur.com/sGhAbig.png" 
                alt="Logo" 
                className="h-12 w-auto object-contain" 
                referrerPolicy="no-referrer"
              />
              <button
                className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      "text-5xl font-serif font-bold transition-colors",
                      location.pathname === link.path ? "text-brand-500" : "text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto pt-12 border-t border-white/10">
              <div className="flex flex-col gap-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-gray-500 uppercase tracking-widest text-xs mb-4">{t('Contacto', 'Contact')}</p>
                  <a href="tel:7879429032" className="text-2xl text-white font-medium">787-942-9032</a>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Link
                    to="/contacto"
                    className="flex items-center justify-center gap-2 bg-brand-500 text-white w-full py-5 rounded-2xl font-bold text-lg"
                  >
                    <span>{t('Solicitar Estimado', 'Request Estimate')}</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </motion.div>

                <div className="flex justify-between items-center">
                  <button
                    onClick={toggleLanguage}
                    className="flex items-center gap-2 text-white/60 font-medium"
                  >
                    <Globe className="w-4 h-4" />
                    {language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
