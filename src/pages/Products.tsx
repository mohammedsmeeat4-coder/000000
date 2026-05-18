import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Eye, Sparkles, Diamond } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const productsData = (isRtl: boolean) => [
  {
    id: 1,
    name: isRtl ? 'باقة العروس الملكية' : 'Royal Bridal Bouquet',
    price: isRtl ? '450 د.إ' : '450 AED',
    image: '/src/assets/images/luxury_bouquet_white_pink_1779108362707.png',
    category: isRtl ? 'أعراس' : 'Weddings',
    description: isRtl ? 'تصميم حصري يجمع بين الفخامة والنعومة.' : 'Exclusive design blending luxury and softness.'
  },
  {
    id: 2,
    name: isRtl ? 'الأوركيد الأبيض النادر' : 'Rare White Orchid',
    price: isRtl ? '320 د.إ' : '320 AED',
    image: '/src/assets/images/minimalist_orchid_lux_1779108378506.png',
    category: isRtl ? 'كلاسيك' : 'Classic',
    description: isRtl ? 'رمز النقاء والأناقة في منزلك.' : 'Symbol of purity and elegance in your home.'
  },
  {
    id: 3,
    name: isRtl ? 'تنسيقة الهيدرانجيا الملكية' : 'Royal Hydrangea Set',
    price: isRtl ? '280 د.إ' : '280 AED',
    image: '/src/assets/images/royal_blue_hydrangea_bouquet_1779108396572.png',
    category: isRtl ? 'هدايا' : 'Gifts',
    description: isRtl ? 'ألوان غنية وتنسيق ملكي مبهر.' : 'Rich colors and a stunning royal arrangement.'
  },
  {
    id: 4,
    name: isRtl ? 'الجوري الأحمر الفاخر' : 'Luxury Red Gouri',
    price: isRtl ? '150 د.إ' : '150 AED',
    image: '/src/assets/images/luxury_red_rose_hero_1779108343932.png',
    category: isRtl ? 'حب' : 'Love',
    description: isRtl ? 'الوردة الأيقونية للتعبير عن أعمق المشاعر.' : 'The iconic rose to express deepest feelings.'
  }
];

export default function Products() {
  const { isRtl } = useLanguage();
  const products = productsData(isRtl);

  return (
    <div className="py-40 px-12 max-w-[100rem] mx-auto">
      <header className="mb-40 max-w-5xl space-y-12">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 1.5 }}
           className="flex items-center gap-8"
        >
           <Diamond size={20} className="text-luxury-gold animate-royal-float" />
           <span className="text-[12px] uppercase tracking-[1em] font-black text-luxury-red opacity-60">
             {isRtl ? 'المجموعة الانتقائية' : 'The Imperial Curation'}
           </span>
        </motion.div>
        
        <h1 className="text-8xl md:text-[11rem] font-royal font-black leading-[0.8] uppercase tracking-tighter">
          {isRtl ? (
            <>تصاميم <br /> <span className="italic font-serif text-luxury-gold font-light lowercase">استثنائية</span></>
          ) : (
            <>Exquisite <br /> <span className="italic font-serif text-luxury-gold font-light transform translate-x-20 inline-block capitalize">Creations</span></>
          )}
        </h1>
        
        <p className="text-3xl font-serif italic text-luxury-ink/40 max-w-3xl leading-relaxed">
          {isRtl ? 'كل قطعة في مجموعتنا هي عمل فني فريد، صُمم ليرتقي بمناسبتكم إلى مستوى جديد من الرقي.' : 'Every piece in our collection is a unique masterpiece, designed to elevate your occasion to a new level of sophistication.'}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-60">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: (index % 2) * 0.3 }}
            viewport={{ once: true }}
            className={`group flex flex-col ${index % 2 === 1 ? 'lg:mt-60' : ''}`}
          >
            <div className="luxury-card aspect-[1/1.3] mb-16 relative overflow-hidden royal-border perspective-2000">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-luxury-ink/30 opacity-0 group-hover:opacity-100 transition-all duration-1000 backdrop-blur-[2px]" />
                
                <div className="absolute bottom-16 left-16 right-16 opacity-0 group-hover:opacity-100 translate-y-10 group-hover:translate-y-0 transition-all duration-1000">
                   <button className="w-full luxury-button flex items-center justify-center gap-6">
                     <ShoppingBag size={18} />
                     <span>{isRtl ? 'إضافة للسلة' : 'Acquire Piece'}</span>
                   </button>
                </div>

                <div className={`absolute top-16 mix-blend-difference text-white ${isRtl ? 'left-16' : 'right-16'}`}>
                  <div className="vertical-text text-[9px] uppercase tracking-[1em] font-black opacity-30">
                     {product.category} — MMXXVI
                  </div>
                </div>
            </div>
            
            <div className="space-y-8 px-4">
              <div className="flex justify-between items-baseline gap-12 border-b border-luxury-gold/20 pb-8">
                <h3 className="font-royal text-5xl font-black tracking-tighter group-hover:text-luxury-gold transition-colors duration-700">
                  {product.name}
                </h3>
                <div className="text-3xl font-serif italic text-luxury-gold gold-glow font-black">
                  {product.price}
                </div>
              </div>
              <p className="text-2xl font-serif italic text-luxury-ink/50 leading-relaxed max-w-xl">
                {product.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bespoke Section */}
      <section className="mt-80 bg-luxury-ink text-white overflow-hidden rounded-[5rem] royal-border">
         <div className="grid grid-cols-1 lg:grid-cols-2">
           <div className="h-[700px] lg:h-auto relative overflow-hidden order-2 lg:order-1">
              <motion.img 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 20, repeat: Infinity }}
                src="/src/assets/images/luxury_red_rose_hero_1779108343932.png" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale contrast-125"
              />
              <div className={`absolute inset-0 bg-gradient-to-l from-luxury-ink via-transparent to-transparent ${isRtl ? 'rotate-180' : ''}`} />
           </div>
           <div className="p-24 md:p-40 space-y-16 flex flex-col justify-center order-1 lg:order-2">
              <div className="flex items-center gap-6">
                 <Diamond size={16} className="text-luxury-gold" />
                 <div className="text-[11px] uppercase tracking-[1em] font-black text-luxury-gold">Royal Commission</div>
              </div>
              <h2 className="text-7xl md:text-[9rem] font-royal italic leading-[0.8] transition-all duration-1000 hover:text-luxury-gold-light">
                {isRtl ? 'قصتكم بأسلوبنا' : 'Your Vision, Our Mastery'}
              </h2>
              <p className="text-3xl font-serif italic text-white/40 leading-relaxed max-w-xl">
                {isRtl ? 'هل تبحث عن شيء أكثر تخصيصاً؟ نحن نقوم بتصميم تنسيقات فريدة تعكس هويتكم وشغفكم.' : 'Looking for something more personal? We curate unique arrangements that reflect your identity and passion.'}
              </p>
              <div className="pt-12">
                <button className="luxury-button !bg-white !text-luxury-ink hover:!bg-luxury-gold hover:!text-white border-transparent">
                  {isRtl ? 'اطلب تصميمك المتفرد' : 'Begin Consultation'}
                </button>
              </div>
           </div>
         </div>
      </section>
    </div>
  );
}

