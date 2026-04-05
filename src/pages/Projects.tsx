import { motion } from 'motion/react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

export default function Projects() {
  const { t } = useLanguage();

  const featuredProjects = [
    {
      id: 1,
      title: t('Renovación de Baño Principal', 'Master Bath Renovation'),
      location: 'Guayama, PR',
      category: t('Remodelación', 'Remodeling'),
      before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80",
      after: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      title: t('Instalación de Pisos en Sala', 'Living Room Floor Installation'),
      location: 'Salinas, PR',
      category: t('Losas', 'Tiles'),
      before: "https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80",
      after: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      title: t('Modernización de Cocina', 'Kitchen Modernization'),
      location: 'Arroyo, PR',
      category: t('Remodelación', 'Remodeling'),
      before: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80",
      after: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80"
    }
  ];

  const galleryImages = [
    "https://scontent.fdac2-1.fna.fbcdn.net/v/t39.30808-6/486055271_122186126852109736_8806741306393789060_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_ohc=ngA8vHAnNtcQ7kNvwG7shVq&_nc_oc=Adrxxb1DXlPSNdMYwWpA3LZvlevg9V5Jo6rniGV_AyEwJUWGF2KODPtPLaa6njnPEiI&_nc_zt=23&_nc_ht=scontent.fdac2-1.fna&_nc_gid=qAMTGR6IB4PJa5ct_OBxLA&_nc_ss=7a389&oh=00_Af25Z1hC2C1Ddd5vXgDU1-20jjeEvQgwKl3DKcCJrdGXzw&oe=69D846FE",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/485955261_122186126864109736_805208753077548618_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_ohc=HwFO4I4EJSEQ7kNvwHV1Y9Z&_nc_oc=AdqN60jNwVJBExtXP71wCmUZUSZD45YCaokXXEBaSY1AVrWFpFvOdH_iCOBDfX55-E8&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=VD36JB1KW9GOFMcH2vKb1Q&_nc_ss=7a389&oh=00_Af1NhwbERrhSjl4cyYmlYEiS8dOsZJJ1YA7r69fszXxqqQ&oe=69D867D3",
    "https://scontent.fdac2-1.fna.fbcdn.net/v/t39.30808-6/485146080_122186126894109736_7657772218919542244_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_ohc=ZKZY2rAKHvkQ7kNvwH_J-GB&_nc_oc=AdoM1TbrJ3oo9ugiIvYolBLXnTjsDOsJH0brnqw2rCVxFGL9pJ-2ydSgWnm5jIVr-ks&_nc_zt=23&_nc_ht=scontent.fdac2-1.fna&_nc_gid=5AsbDafPHMKpN4gBArU7bw&_nc_ss=7a389&oh=00_Af29Q6ilno1iSaZon42zB6hDQoMW5-Gl5kRkPpbiFxD1Wg&oe=69D84FDA",
    "https://scontent.fdac2-1.fna.fbcdn.net/v/t39.30808-6/485956931_122186126996109736_3383447651706410897_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_ohc=7gBlROytHTwQ7kNvwGxAuX8&_nc_oc=AdpkJpNpf7zEGl6n2MHrrzOJc2K8IsMANuvwD4HVA2tbVhfb1xDFHA6A6SZgl2wWihs&_nc_zt=23&_nc_ht=scontent.fdac2-1.fna&_nc_gid=hB57dqEuojgaZ3FyNEn8XQ&_nc_ss=7a389&oh=00_Af1OG-VcOi9twFahDPjOb2pD1QlvpgHH5Yqpqgo5_lgUiQ&oe=69D85C63",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/485371033_122186127146109736_2986867912439579392_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_ohc=7jvZ0lcWdnAQ7kNvwFiEsPs&_nc_oc=Adp0ZXl9oBPZCzvPQhcCt7wrjOZpp99N64lGwFSYFSzzgikn-XL4uOra1SBEWuPQM2w&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=30eidtEOKzpyAa3K-coKvg&_nc_ss=7a389&oh=00_Af3O6DDpj3rDgm5JQGhKgn4togSEWoezsEpAs71utkVcrg&oe=69D86E75",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/485700472_122186127206109736_698351694496468380_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=107&ccb=1-7&_nc_sid=7b2446&_nc_ohc=R_frEmmUMRMQ7kNvwFPW1dx&_nc_oc=AdoT_2_Q2B4jNYGJ43ze0QMPFLFFCNcepm_Isu6FhLrayD7OrKYz5LUvHyj2gW7YdEo&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=jIUB1NB9o0x3R6l9Fia9Og&_nc_ss=7a389&oh=00_Af1BoaMSTynne8p2NsE_grLw__LZt6MVx8Kia00DEktqzA&oe=69D84F76",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/485063358_122186127236109736_8729323555247333552_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_ohc=icI3CryGcboQ7kNvwGaDpjJ&_nc_oc=AdqICevmFyBlkHhvUhW1Rn4pKF5rAXxX-HHPotAPfl6JZ2LAAIb_RHfrMmpCVK81vII&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=S04nyFIUO_D2AHn0rpH11g&_nc_ss=7a389&oh=00_Af2HIP44TUePACgyVFca-616OEIEtzhr6YbW5XuKVLcI2w&oe=69D86EA1",
    "https://scontent.fdac2-1.fna.fbcdn.net/v/t39.30808-6/485771261_122186127224109736_4974862101355570443_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_ohc=8cWGWSxnMPUQ7kNvwHm-PLV&_nc_oc=AdrGz8DPwsTTb58EL8zWistqufLE5Tw95fv9AklapW6rlP4cf7jfVUhKmKkynCrkeMQ&_nc_zt=23&_nc_ht=scontent.fdac2-1.fna&_nc_gid=mUsrfA3NIMmItCBrRsLWNQ&_nc_ss=7a389&oh=00_Af0GdO-4gjzXwSE9IIg0BYrWX8kFRYZb1OqUj4iiw0_VSA&oe=69D87308",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/486758921_122186957414109736_2176798113713105465_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_ohc=9xyP3H0n7NYQ7kNvwFFlyER&_nc_oc=AdokaISpLphzfgW8S_NdPAvhltEBVlCUf6xATcSmmzxHf_4CFf_LSAkn--Yh15Ib0eE&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=OprDi3ziRrbdiu7fGqhjkw&_nc_ss=7a389&oh=00_Af2dqnuaxHDFW0l0lCt3NzbvLeOq7khJwZTpZsxjbRwh9A&oe=69D86358",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/486530720_122186957486109736_8159348869460940933_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=_DPLyvZ-eRIQ7kNvwGENKpg&_nc_oc=AdrtmT5-reZoBEns0VB5G25gE3rEmXgNHBu6P1kzaOkJ0NBw7ErgY9_oSeoD9trCDF4&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=bn-onXu3wpBYW5wOkofOMQ&_nc_ss=7a389&oh=00_Af2ON55vD8tcSO8oJ6EGERrFBqQ5YUEjNpQIxXDS-ghDOQ&oe=69D86B89",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/486493094_122186957456109736_3721823732648012848_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_ohc=l6QAq7MDC0AQ7kNvwG7DuMy&_nc_oc=Adqxm7cws-3QQX6VfP-2cCKq88mhvclE_ngjeKUJU9a0PzMWQerJuqFh52U8vb1d57k&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=0atBFWpKeJmDM9m3WWZ7TA&_nc_ss=7a389&oh=00_Af0xqGLNopCLv5z2bhgmu_qVGzSZzFDgeC6dnSkfWjihPA&oe=69D857B2",
    "https://scontent.fdac2-2.fna.fbcdn.net/v/t39.30808-6/486684380_122186957468109736_2837715814200096137_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=dXcOMemSim4Q7kNvwFINdtT&_nc_oc=AdqgFu5pHMBob_IjA63y302ehEJa2a1BOHZf2GUvNUGeY8gCT9rdbepqqnARXEqJp_s&_nc_zt=23&_nc_ht=scontent.fdac2-2.fna&_nc_gid=FTLWNYdjU0tniLMHg2iRLQ&_nc_ss=7a389&oh=00_Af3GJSx4OWRWZKHYQCxM5gCxjtrR4pr0vfAQm56SIohpbw&oe=69D878D8"
  ];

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
            {t('Portafolio', 'Portfolio')}
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-gray-950 mb-8 leading-[0.9] tracking-tighter">
            {t('Nuestros', 'Our')} <span className="brand-gradient-text">{t('Proyectos', 'Projects')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('El arte de la transformación. Explora el antes y después de nuestros trabajos más recientes.', 'The art of transformation. Explore the before and after of our most recent work.')}
          </p>
        </motion.div>

        {/* Featured Before/After Projects */}
        <div className="space-y-40 mb-40">
          {featuredProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease }}
              className="group"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-[1px] bg-brand-500"></span>
                    <span className="text-brand-500 font-bold tracking-widest uppercase text-xs">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-950 leading-tight">{project.title}</h2>
                </div>
                <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></div>
                  <p className="text-gray-600 font-medium text-sm tracking-wide">{project.location}</p>
                </div>
              </div>
              
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100 bg-white p-4 md:p-6">
                <div className="rounded-2xl overflow-hidden">
                  <BeforeAfterSlider 
                    beforeImage={project.before}
                    afterImage={project.after}
                    beforeAlt={`${t('Antes', 'Before')} - ${project.title}`}
                    afterAlt={`${t('Después', 'After')} - ${project.title}`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gallery Section */}
        <div className="relative py-20">
          <div className="absolute inset-0 bg-gray-950 rounded-[4rem] -z-10"></div>
          <div className="px-6 md:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease }}
              className="text-center max-w-3xl mx-auto mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
                {t('Galería de', 'Gallery of')} <span className="text-brand-400">{t('Trabajos', 'Work')}</span>
              </h2>
              <p className="text-lg text-gray-400">
                {t('Un vistazo a nuestros proyectos recientes y la calidad de nuestros acabados.', 'A look at our recent projects and the quality of our finishes.')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, ease, delay: (index % 3) * 0.1 }}
                  className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl border border-white/5 group relative"
                >
                  <img 
                    src={img} 
                    alt={`Proyecto RD Solutions ${index + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
