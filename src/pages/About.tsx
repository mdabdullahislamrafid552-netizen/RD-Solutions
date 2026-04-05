import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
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
            {t('Conócenos', 'Get to know us')}
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-gray-950 mb-8 leading-[0.9] tracking-tighter">
            {t('Nuestra', 'Our')} <span className="brand-gradient-text">{t('Historia', 'Story')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('Construyendo confianza y transformando espacios en Puerto Rico, un proyecto a la vez.', 'Building trust and transforming spaces in Puerto Rico, one project at a time.')}
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-brand-500/10 rounded-[3rem] -z-10 transform rotate-3"></div>
            <div className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.71878-15/657372492_963099822853468_891780377984415584_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=108&ig_cache_key=Mzg2MzcyMDM1MjQ3OTc1MzQ1OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=-7aXpNgZzfwQ7kNvwEJ5u05&_nc_oc=AdrZopUC-PNgDs086YUHe6YIg_mRoglY5zhNC2bRTC8BBH1ovu54M6SPvSPF7HPaNWY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac2-1.fna&_nc_gid=crLdj8jJYzqiAivO5byy6w&_nc_ss=7a32e&oh=00_Af0bwJT1Z3IK849au-6Rh-GUb3SR38bkdoelqoIFuuV8_A&oe=69D838A4" 
                alt="Equipo trabajando" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-gray-950 text-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-white/10">
              <p className="text-5xl md:text-6xl font-serif font-bold mb-2 text-brand-400">+10</p>
              <p className="font-bold uppercase tracking-widest text-xs text-gray-400">{t('Años de', 'Years of')}<br/>{t('Experiencia', 'Experience')}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[1px] bg-brand-500"></span>
              <span className="text-brand-500 font-bold tracking-widest uppercase text-xs">
                {t('Nuestra Misión', 'Our Mission')}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-950 mb-8 leading-tight">
              {t('Más que constructores, somos creadores de espacios.', 'More than builders, we are space creators.')}
            </h2>
            <div className="space-y-8 text-lg md:text-xl text-gray-600 leading-relaxed">
              <p>
                {t('RD Solutions nació con una visión clara: elevar el estándar de la construcción y remodelación en el área sur de Puerto Rico. Desde nuestros inicios en Guayama, nos hemos dedicado a ofrecer un servicio que combina la artesanía tradicional con las técnicas más modernas.', 'RD Solutions was born with a clear vision: to elevate the standard of construction and remodeling in the southern area of Puerto Rico. Since our beginnings in Guayama, we have been dedicated to offering a service that combines traditional craftsmanship with the most modern techniques.')}
              </p>
              <p>
                {t('Entendemos que tu hogar o negocio es una de tus inversiones más importantes. Por eso, tratamos cada proyecto con el máximo respeto, atención al detalle y profesionalismo que merece.', 'We understand that your home or business is one of your most important investments. That is why we treat each project with the utmost respect, attention to detail, and professionalism it deserves.')}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease }}
          className="bg-gray-950 rounded-[4rem] p-12 md:p-24 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="text-center mb-20 relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">{t('Nuestros Valores', 'Our Values')}</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t('Los principios que guían cada martillazo y cada losa instalada.', 'The principles that guide every hammer strike and every installed tile.')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              {
                title: t('Calidad Sin Compromiso', 'Uncompromising Quality'),
                desc: t('Utilizamos los mejores materiales y técnicas para asegurar resultados duraderos.', 'We use the best materials and techniques to ensure lasting results.')
              },
              {
                title: t('Transparencia', 'Transparency'),
                desc: t('Comunicación clara y honesta desde el estimado inicial hasta la entrega del proyecto.', 'Clear and honest communication from the initial estimate to project delivery.')
              },
              {
                title: t('Puntualidad', 'Punctuality'),
                desc: t('Respetamos tu tiempo. Cumplimos con los plazos establecidos sin sacrificar calidad.', 'We respect your time. We meet established deadlines without sacrificing quality.')
              }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-colors duration-500 group"
              >
                <div className="w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center mb-8 transform group-hover:rotate-6 transition-transform duration-500">
                  <CheckCircle2 className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed text-lg">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
