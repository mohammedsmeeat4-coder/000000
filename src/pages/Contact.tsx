import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Send, Diamond, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t, isRtl } = useLanguage();

  return (
    <div className="min-h-screen pt-40 pb-40 px-12">
      <div className="max-w-[100rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-40">
        
        {/* Contact Info */}
        <div className="space-y-32">
          <header className="space-y-12">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 1 }}
               className="flex items-center gap-6"
            >
               <Diamond size={16} className="text-luxury-gold" />
               <span className="text-[11px] uppercase tracking-[1em] font-black text-luxury-red opacity-60">
                 {isRtl ? 'بوابة التواصل' : 'Imperial Laisons'}
               </span>
            </motion.div>
            
            <h1 className="text-8xl md:text-[11rem] font-royal font-black leading-[0.8] uppercase tracking-tighter">
              {isRtl ? (
                <>اتصل <br /> <span className="italic font-serif text-luxury-gold font-light lowercase">بنا</span></>
              ) : (
                <>Connect <br /> <span className="italic font-serif text-luxury-gold font-light transform translate-x-20 inline-block capitalize">With us</span></>
              )}
            </h1>
            <p className="text-3xl font-serif italic text-luxury-ink/40 leading-relaxed max-w-lg">
              {isRtl ? 'نحن هنا لنحقق رؤاكم الزهرية الأكثر فخامة.' : 'We are here to manifest your most luxurious floral visions.'}
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div className="space-y-6 group">
              <h4 className="text-[10px] uppercase tracking-[0.6em] font-black opacity-20 group-hover:opacity-100 transition-opacity duration-700">{t('contact.email')}</h4>
              <p className="text-3xl font-serif italic text-luxury-ink hover:text-luxury-gold transition-colors duration-700">{t('common.email')}</p>
            </div>
            <div className="space-y-6 group">
              <h4 className="text-[10px] uppercase tracking-[0.6em] font-black opacity-20 group-hover:opacity-100 transition-opacity duration-700">{t('common.phone')}</h4>
              <p className="text-3xl font-serif italic text-luxury-ink hover:text-luxury-gold transition-colors duration-700">+971 50 123 4567</p>
            </div>
            <div className="md:col-span-2 space-y-6 group">
              <h4 className="text-[10px] uppercase tracking-[0.6em] font-black opacity-20 group-hover:opacity-100 transition-opacity duration-700">{isRtl ? 'الأتيلييه الرئيسي' : 'Main Atelier'}</h4>
              <p className="text-4xl font-serif italic text-luxury-ink hover:text-luxury-gold transition-colors duration-700">{t('common.address')}</p>
            </div>
          </div>

          <div className="flex gap-16 pt-24 border-t border-luxury-gold/10">
            <a href="#" className="hover:text-luxury-gold transition-all duration-700 scale-150 gold-glow"><Instagram size={20} /></a>
            <a href="#" className="hover:text-luxury-gold transition-all duration-700 scale-150 gold-glow"><Facebook size={20} /></a>
            <a href="#" className="hover:text-luxury-gold transition-all duration-700 scale-150 gold-glow"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="bg-white p-24 md:p-40 relative overflow-hidden royal-border perspective-2000 shadow-gold"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <form className="space-y-20 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
              <label className="text-[10px] uppercase tracking-[0.8em] font-black opacity-40">{t('contact.name')}</label>
              <input type="text" className="luxury-input" placeholder={isRtl ? 'الاسم الفاخر...' : 'Noble Recipient...'} />
            </div>
            
            <div className="space-y-6">
              <label className="text-[10px] uppercase tracking-[0.8em] font-black opacity-40">{t('contact.email')}</label>
              <input type="email" className="luxury-input" placeholder="atelier@marieflowers.com" />
            </div>

            <div className="space-y-6">
              <label className="text-[10px] uppercase tracking-[0.8em] font-black opacity-40">{t('contact.message')}</label>
              <textarea rows={4} className="luxury-input resize-none" placeholder={isRtl ? 'اكتب طموحاتك هنا...' : 'Share your floral aspirations...'} />
            </div>

            <button className="luxury-button w-full flex items-center justify-center gap-8 group">
              <span>{t('contact.submit')}</span>
              <Send size={18} className="group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-700 text-white" />
            </button>
            
            <div className="pt-12 flex items-center justify-center gap-4 opacity-20">
               <ShieldCheck size={16} />
               <span className="text-[9px] uppercase tracking-[0.4em] font-bold">Encrypted Royal Communication</span>
            </div>
          </form>
        </motion.div>

      </div>
    </div>
  );
}

