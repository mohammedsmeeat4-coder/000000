import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const { t, isRtl, language } = useLanguage();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <div className="relative bg-luxury-beige">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden bg-luxury-ink">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0 opacity-60"
        >
          <img 
            src="/src/assets/images/luxury_red_rose_hero_1779108343932.png" 
            alt="Red Gouri Rose" 
            className="w-full h-full object-cover grayscale brightness-50 contrast-150 transition-all duration-[3s] hover:grayscale-0 hover:brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-ink/80 via-transparent to-luxury-beige" />
        </motion.div>

        <div className="container mx-auto px-12 relative z-10 w-full">
          <div className={`max-w-5xl ${isRtl ? 'mr-auto text-right' : 'ml-auto text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 100, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
              className="space-y-16"
            >
              <div className="flex items-center gap-8 overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: 100 }}
                   transition={{ duration: 1.5, delay: 0.5 }}
                   className="h-[1px] bg-luxury-gold origin-left shadow-[0_0_10px_rgba(197,160,89,1)]"
                />
                <span className="text-[12px] uppercase tracking-[0.8em] font-black text-luxury-gold gold-glow font-sans">
                  {t('hero.badge')}
                </span>
              </div>

              <h1 className="text-7xl md:text-[13rem] font-royal font-black mb-8 leading-[0.8] uppercase tracking-tighter text-white gold-glow">
                {language === 'ar' ? (
                  <>ماري <br /> <span className="text-luxury-gold italic font-serif font-light lowercase">للزهور</span></>
                ) : (
                  <>Marie <br /> <span className="text-luxury-gold italic font-serif font-light transform -translate-x-10 inline-block capitalize">Flowers</span></>
                )}
              </h1>

              <div className="flex flex-col md:flex-row items-center gap-12 pt-8">
                <Link to="/products" className="luxury-button group flex items-center gap-6">
                  <span>{t('hero.cta')}</span>
                  {isRtl ? <ArrowLeft size={18} className="group-hover:-translate-x-4 transition-transform duration-500" /> : <ArrowRight size={18} className="group-hover:translate-x-4 transition-transform duration-500" />}
                </Link>
                <Link to="/contact" className="text-[11px] uppercase tracking-[0.6em] font-black text-white hover:text-luxury-gold transition-all duration-700 underline underline-offset-8 decoration-luxury-gold/30 hover:decoration-luxury-gold">
                  {t('hero.contact')}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Parallax Floating Text */}
        <motion.div 
          style={{ y: y2 }}
          className="absolute top-1/4 left-1/4 opacity-5 pointer-events-none"
        >
           <span className="text-[30rem] font-royal text-white select-none italic">Royal</span>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-60 px-12 relative bg-white overflow-hidden">
        <div className="max-w-[100rem] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className="relative group"
            >
              <div className="absolute inset-[-40px] border border-luxury-gold/10 pointer-events-none group-hover:inset-[-20px] transition-all duration-1000" />
              <div className="relative p-6 bg-luxury-beige shadow-gold animate-royal-float">
                <img 
                  src="/src/assets/images/luxury_bouquet_white_pink_1779108362707.png" 
                  alt="Luxury Bouquet" 
                  className="w-full mix-blend-multiply opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-10 right-10 mix-blend-difference text-white flex flex-col items-end gap-2">
                 <Sparkles className="text-luxury-gold" />
                 <span className="vertical-text text-[9px] uppercase tracking-[0.8em] font-black opacity-40">Handpicked Masterpiece</span>
              </div>
            </motion.div>

            <div className="space-y-24">
              <div className="space-y-10">
                <div className="text-[11px] uppercase tracking-[1em] font-black text-luxury-red opacity-60">Legacy of Elegance</div>
                <h2 className="text-7xl md:text-[8rem] font-royal italic text-luxury-ink leading-[0.8] transition-all duration-1000 hover:text-luxury-gold">
                  {t('about.title')}
                </h2>
              </div>
              
              <div className="space-y-16">
                <p className="text-3xl font-serif italic leading-relaxed text-luxury-ink/70 border-l-4 border-luxury-gold/40 pl-16 py-4">
                  {t('about.text')}
                </p>
                <div className="flex gap-20">
                  <div className="space-y-6">
                    <div className="text-7xl font-cinzel font-black text-luxury-gold gold-glow">24H</div>
                    <div className="text-[10px] uppercase tracking-[0.5em] font-black opacity-30">Prime Freshness</div>
                  </div>
                  <div className="space-y-6">
                    <div className="text-7xl font-cinzel font-black text-luxury-gold gold-glow">UX</div>
                    <div className="text-[10px] uppercase tracking-[0.5em] font-black opacity-30">Elite Designers</div>
                  </div>
                </div>
                <Link to="/products" className="luxury-button !bg-transparent !text-luxury-ink hover:!bg-luxury-ink hover:!text-white border-luxury-ink/20">
                  {isRtl ? 'اكتشف المجموعة' : 'Discover Collection'}
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Floating Gallery Section */}
      <section className="py-40 bg-luxury-ink text-white overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />
         
         <div className="flex gap-20 whitespace-nowrap overflow-hidden py-10 opacity-10">
            <motion.div 
               animate={{ x: [0, -2000] }}
               transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
               className="flex gap-20 text-[15rem] font-royal font-black uppercase italic"
            >
               <span>Marie Flowers Royal Boutique</span>
               <span>Exquisite Petals</span>
               <span>Aristocratic Blooms</span>
            </motion.div>
         </div>

         <div className="container mx-auto px-12 relative z-10 py-20 text-center space-y-12">
            <h3 className="text-5xl md:text-8xl font-royal italic text-luxury-gold gold-glow leading-none">
               {isRtl ? 'الورد لغة الملوك' : 'Flowers: The Language of Kings'}
            </h3>
            <div className="h-[2px] w-32 bg-luxury-gold mx-auto shadow-[0_0_15px_rgba(197,160,89,0.8)]" />
         </div>
      </section>
    </div>
  );
}

