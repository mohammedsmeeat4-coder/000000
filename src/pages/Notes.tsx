import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, Sparkles, Diamond } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const testimonialsData = (isRtl: boolean) => [
  {
    id: 1,
    name: isRtl ? 'سارة الأحمد' : 'Sarah Al-Ahmed',
    content: isRtl ? 'أجمل تجربة تعاملت فيها مع متجر زهور. تنسيقاتهم خيالية والزهور بقيت نضرة لأكثر من أسبوعين!' : 'Pure perfection. Best flower shopping experience ever. The arrangements are dreamlike!',
    rating: 5,
    date: isRtl ? 'منذ يومين' : '2 days ago'
  },
  {
    id: 2,
    name: isRtl ? 'محمد بن زايد' : 'Mohammed Bin Zayed',
    content: isRtl ? 'الباقة كانت رائعة جداً والتوصيل كان في الموعد المحدد بالضبط. شكراً ماري للزهور.' : 'Exquisite bouquet and pinpoint delivery. Truly satisfied with the quality.',
    rating: 5,
    date: isRtl ? 'منذ أسبوع' : '1 week ago'
  },
  {
    id: 3,
    name: isRtl ? 'نورة المنصوري' : 'Noura Al-Mansouri',
    content: isRtl ? 'خدمة العملاء لديهم سريعة جداً ولبقة. طلبت تنسيق خاص لعيد ميلادي وكان مبهراً والجميع سأل عنه.' : 'Their customer service is fast and very elegant. My customized birthday bouquet was a conversation starter.',
    rating: 5,
    date: isRtl ? 'منذ شهر' : '1 month ago'
  }
];

export default function Notes() {
  const { isRtl } = useLanguage();
  const testimonials = testimonialsData(isRtl);

  return (
    <div className="py-40 px-12 max-w-[100rem] mx-auto">
      <header className="mb-60 text-center space-y-16">
        <motion.div
           initial={{ scale: 0, rotate: -180 }}
           whileInView={{ scale: 1, rotate: 0 }}
           transition={{ type: 'spring', damping: 12, stiffness: 80 }}
           className="w-40 h-40 rounded-full bg-luxury-ink text-luxury-gold mx-auto flex items-center justify-center shadow-gold border border-luxury-gold/20"
        >
          <Quote size={56} className="animate-royal-float" />
        </motion.div>
        
        <h1 className="text-8xl md:text-[11rem] font-royal font-black leading-[0.8] uppercase tracking-tighter">
          {isRtl ? (
            <>أصداء <br /> <span className="italic font-serif text-luxury-gold font-light lowercase">الجمال</span></>
          ) : (
            <>Echoes of <br /> <span className="italic font-serif text-luxury-gold font-light transform translate-x-20 inline-block capitalize">Elegance</span></>
          )}
        </h1>
        
        <p className="text-3xl font-serif italic text-luxury-ink/40 max-w-3xl mx-auto leading-relaxed">
          {isRtl ? 'كلماتكم هي الذهب الذي نصيغ به مستقبلنا. شكراً لثقتكم المستمرة.' : 'Your words are the gold we craft our future with. Thank you for your continued trust.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
        {testimonials.map((test, index) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: index * 0.2 }}
            className="p-20 bg-white shadow-gold border border-luxury-ink/5 relative group hover:-translate-y-8 transition-all duration-1000 royal-border"
          >
            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12">
               <Quote size={80} />
            </div>
            
            <div className="flex gap-3 mb-16">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={20} 
                   fill="#c5a059"
                  className="text-luxury-gold drop-shadow-[0_0_5px_rgba(197,160,89,1)]" 
                />
              ))}
            </div>

            <p className="font-serif text-4xl italic leading-relaxed mb-24 text-luxury-ink/80 relative z-10">
              "{test.content}"
            </p>

            <div className="flex items-center gap-8 border-t border-luxury-gold/10 pt-16 mt-auto">
              <div className="w-16 h-16 rounded-full bg-luxury-ink text-luxury-gold flex items-center justify-center font-royal text-2xl font-black shadow-gold">
                {test.name[0]}
              </div>
              <div className="space-y-2">
                <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-black">{test.name}</h4>
                <p className="text-[9px] text-luxury-ink/30 uppercase tracking-[0.5em]">{test.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Write Note Section */}
      <section className="mt-80 max-w-[100rem] mx-auto bg-luxury-ink text-white p-24 md:p-60 rounded-[6rem] text-center space-y-24 relative overflow-hidden royal-border">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <Diamond className="absolute top-20 left-20 animate-royal-float" />
           <Diamond className="absolute bottom-20 right-20 animate-royal-float delay-1000" />
           <Sparkles className="absolute top-1/2 left-1/4 animate-pulse" />
        </div>
        
        <div className="space-y-8">
          <h2 className="text-7xl font-royal italic leading-none">{isRtl ? 'خلّد تجربتك' : 'Immortalize Your Experience'}</h2>
          <p className="text-3xl text-white/40 italic font-serif leading-relaxed max-w-2xl mx-auto">
            {isRtl ? 'انضم إلى عائلة ماري للزهور وشاركنا انطباعك الأول.' : 'Join the Marie Flowers legacy and share your aristocratic impression.'}
          </p>
        </div>

        <div className="space-y-20 max-w-4xl mx-auto">
            <textarea 
              placeholder={isRtl ? 'اترك انطباعك الملكي هنا...' : 'Inscribe your royal impression here...'} 
              className="luxury-input !border-white/10 !text-white !text-center !text-4xl h-48 focus:!border-luxury-gold"
            />
            <div className="flex justify-center gap-12">
               {[...Array(5)].map((_, i) => (
                 <button key={i} className="text-white/20 hover:text-luxury-gold-light transition-all duration-700 scale-[2.5]">
                   <Star size={24} />
                 </button>
               ))}
            </div>
            <button className="luxury-button !bg-white !text-luxury-ink hover:!bg-luxury-gold hover:!text-white w-full max-w-md text-sm border-transparent">
              {isRtl ? 'نشر الانطباع' : 'Publish Reflection'}
            </button>
        </div>
      </section>
    </div>
  );
}

