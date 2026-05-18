import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, MessageSquare, Phone, Home, Menu, X, Languages, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Petals from './Petals';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t, toggleLanguage, language, isRtl } = useLanguage();

  const navItems = [
    { name: t('nav.home'), path: '/', icon: Home },
    { name: t('nav.products'), path: '/products', icon: ShoppingBag },
    { name: t('nav.contact'), path: '/contact', icon: Phone },
    { name: t('nav.notes'), path: '/notes', icon: MessageSquare },
  ];

  return (
    <div className={`min-h-screen relative overflow-hidden flex flex-col ${isRtl ? 'font-serif' : 'font-sans'}`}>
      <div className="grain-overlay" />
      <Petals />
      
      {/* Navigation Rail (Desktop) */}
      <aside className={`fixed top-0 h-screen w-24 hidden md:flex flex-col items-center justify-between py-12 z-[60] bg-luxury-ink transition-all duration-1000 ${isRtl ? 'right-0 shadow-[-10px_0_40px_-10px_rgba(197,160,89,0.3)]' : 'left-0 shadow-[10px_0_40px_-10px_rgba(197,160,89,0.3)]'}`}>
        <Link to="/" className="font-royal text-3xl font-black text-luxury-gold hover:text-white transition-all duration-700 hover:scale-110 gold-glow">
          M
        </Link>
        <div className="flex flex-col gap-12">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className="relative group flex items-center justify-center p-2"
              >
                <Icon size={22} strokeWidth={isActive ? 2 : 1.5} className={`${isActive ? 'text-luxury-gold' : 'text-white/40'} group-hover:text-luxury-gold transition-all duration-500`} />
                <span className={`absolute px-4 py-2 bg-luxury-gold text-luxury-ink text-[10px] uppercase tracking-widest font-black whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-500 font-sans z-[100] ${isRtl ? 'right-20' : 'left-20'}`}>
                  {item.name}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className={`absolute w-1 bg-luxury-gold h-10 shadow-[0_0_15px_rgba(197,160,89,0.8)] ${isRtl ? 'left-0' : 'right-0'}`}
                  />
                )}
              </Link>
            );
          })}
        </div>
        
        <div className="flex flex-col items-center gap-8">
          <button 
            onClick={toggleLanguage}
            className="p-3 border border-luxury-gold/30 rounded-none hover:bg-luxury-gold hover:text-luxury-ink text-luxury-gold transition-all duration-700 group relative"
          >
            <Languages size={18} />
            <span className={`absolute px-4 py-2 bg-luxury-gold text-luxury-ink text-[10px] uppercase tracking-widest font-black whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-500 font-sans z-[100] ${isRtl ? 'right-16' : 'left-16'}`}>
              {language === 'ar' ? 'English' : 'العربية'}
            </span>
          </button>
          <div className="vertical-text text-[8px] uppercase tracking-[0.5em] font-black text-luxury-gold/30">
            Royal Bouquet Boutique
          </div>
        </div>
      </aside>

      {/* Header (Mobile) */}
      <header className="md:hidden fixed top-0 w-full h-24 px-8 flex items-center justify-between z-50 bg-luxury-ink text-white border-b border-luxury-gold/20">
        <Link to="/" className="font-royal text-xl font-bold tracking-widest uppercase text-luxury-gold gold-glow">Marie Flowers</Link>
        <div className="flex items-center gap-4">
          <button onClick={toggleLanguage} className="p-2 text-luxury-gold">
            <Languages size={20} />
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-luxury-gold p-2">
            {isOpen ? <X size={32} strokeWidth={1} /> : <Menu size={32} strokeWidth={1} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 bg-luxury-ink z-[55] pt-32 p-10 flex flex-col items-center gap-12 md:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="font-royal text-3xl font-light text-luxury-gold hover:text-white transition-all duration-500 tracking-tight text-center w-full pb-6 border-b border-luxury-gold/10"
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-auto pb-10 flex flex-col items-center gap-4 opacity-40">
               <ShieldCheck size={32} className="text-luxury-gold" />
               <span className="text-[10px] uppercase tracking-[0.5em] text-white">Authentic Royal Quality</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className={`flex-grow transition-all duration-700 md:mt-0 ${isRtl ? 'md:mr-24' : 'md:ml-24'} mt-24`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname + language}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="w-full flex-grow"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className={`transition-all duration-700 py-32 px-12 border-t border-luxury-gold/10 bg-luxury-ink text-white ${isRtl ? 'md:mr-24' : 'md:ml-24'}`}>
        <div className="max-w-[100rem] mx-auto grid grid-cols-1 md:grid-cols-4 gap-24">
          <div className="md:col-span-2 space-y-12">
            <h3 className="font-royal text-5xl font-bold italic text-luxury-gold gold-glow">{t('hero.title')}</h3>
            <p className="text-white/40 font-serif text-2xl leading-relaxed max-w-lg italic">
              {t('footer.description')}
            </p>
          </div>
          <div className="space-y-10">
             <h4 className="text-[10px] font-sans uppercase tracking-[0.6em] font-black text-luxury-gold">{isRtl ? 'استكشف' : 'Explore'}</h4>
             <ul className="space-y-6 font-serif text-2xl italic text-white/60">
               {navItems.map(item => (
                 <li key={item.path}>
                   <Link to={item.path} className="hover:text-luxury-gold transition-all duration-700 hover:pl-4 inline-block">{item.name}</Link>
                 </li>
               ))}
             </ul>
          </div>
          <div className="space-y-10">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.6em] font-black text-luxury-gold">{isRtl ? 'اتصل بنا' : 'Connect'}</h4>
            <div className="space-y-6 font-sans text-xs tracking-[0.3em] text-white/40 uppercase">
              <p className="flex items-center gap-6"><MapPin size={16} className="text-luxury-gold" /> {t('common.address')}</p>
              <p className="flex items-center gap-6"><Phone size={16} className="text-luxury-gold" /> {t('common.phone')}</p>
              <p className="flex items-center gap-6"><Mail size={16} className="text-luxury-gold" /> {t('common.email')}</p>
            </div>
          </div>
        </div>
        <div className="mt-40 pt-16 border-t border-luxury-gold/5 flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] uppercase tracking-[0.8em] text-white/20 font-black">
          <div>© {new Date().getFullYear()} MARIE FLOWERS ROYAL BOUTIQUE</div>
          <div className="flex gap-16">
            <a href="#" className="hover:text-luxury-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { MapPin, Mail } from 'lucide-react';

