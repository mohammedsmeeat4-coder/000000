import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const translations = {
  ar: {
    'nav.home': 'الرئيسية',
    'nav.products': 'منتجاتنا',
    'nav.contact': 'تواصل معنا',
    'nav.notes': 'آراء العملاء',
    'hero.title': 'ماري للزهور',
    'hero.subtitle': 'اكتشف عالم الفخامة والجمال مع تشكيلتنا الحصرية من زهور الجوري والورود النادرة.',
    'hero.badge': 'بوتيك الزهور الفاخر الصاعد',
    'hero.cta': 'تسوق الآن',
    'hero.contact': 'تواصل معنا',
    'about.title': 'فلسفتنا في الجمال',
    'about.text': 'نحن نؤمن أن كل وردة تحكي قصة، وكل تنسيقة تحمل رسالة. في ماري للزهور، نقوم بآنتقاء أفضل أنواع الزهور من مزارع عالمية لنضمن لكم جودة تدوم طويلاً وجمالاً يُبهر الأنفاس.',
    'products.title': 'تصاميمنا الفاخرة',
    'footer.description': 'نحن نقدم أجمل تصاميم الزهور الفاخرة التي تعبر عن مشاعرك بأرقى أسلوب وتجعل من لحظاتكم ذكريات لا تُنسى.',
    'contact.title': 'تواصل معنا',
    'contact.name': 'الاسم الكامل',
    'contact.email': 'البريد الإلكتروني',
    'contact.subject': 'الموضوع',
    'contact.message': 'رسالتك',
    'contact.submit': 'إرسال الرسالة',
    'notes.title': 'آراء العملاء',
    'common.address': 'شارع الورد، دبي، الإمارات',
    'common.phone': '+971 50 123 4567',
    'common.email': 'hello@marieflowers.com'
  },
  en: {
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.contact': 'Contact Us',
    'nav.notes': 'Testimonials',
    'hero.title': 'Marie Flowers',
    'hero.subtitle': 'Experience pure luxury with our exclusive collection of premium roses and rare blooms.',
    'hero.badge': 'The Premier Luxury Bouquet Shop',
    'hero.cta': 'Shop Now',
    'hero.contact': 'Contact Us',
    'about.title': 'Our Philosophy',
    'about.text': 'We believe every flower tells a story. At Marie Flowers, we handpick the finest blooms from global growers to ensure breathtaking beauty that lasts.',
    'products.title': 'Our Luxury Designs',
    'footer.description': 'Curating elegance through the most exquisite floral designs. Making your moments unforgettable.',
    'contact.title': 'Get In Touch',
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.subject': 'Subject',
    'contact.message': 'Your Message',
    'contact.submit': 'Send Message',
    'notes.title': 'Testimonials',
    'common.address': 'Flower St, Dubai, UAE',
    'common.phone': '+971 50 123 4567',
    'common.email': 'hello@marieflowers.com'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  const isRtl = language === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRtl]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
