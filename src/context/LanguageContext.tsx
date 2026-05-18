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
    'nav.products': 'مجموعتنا الملكية',
    'nav.contact': 'بوابة التواصل',
    'nav.notes': 'أصداء الفخامة',
    'hero.title': 'ماري للزهور',
    'hero.subtitle': 'تجربة أرستقراطية فريدة تبحث في أسرار الجمال، لنصيغ لكم من الزهور حكاياتٍ من الرقي والفخامة.',
    'hero.badge': 'أتيليه الزهور الأرستقراطي الأول',
    'hero.cta': 'استكشف المجموعة',
    'hero.contact': 'اتصل بنا',
    'about.title': 'إرثٌ من الأناقة الأبدية',
    'about.text': 'في ماري للزهور، لا نصمم باقاتٍ فحسب، بل نحيكُ مشاعركم بخيوطٍ من الذهب والورد. ننتقي كل بتلة بعناية فائقة من أجود مزارع العالم لنقدم لكم تحفةً فنية تليق بمقامكم الرفيع.',
    'products.title': 'ابتكاراتنا الاستثنائية',
    'footer.description': 'نحن أمناء الجمال والرقي، نصمم من الطبيعة لوحاتٍ فنية تخلد لحظاتكم الأكثر تميزاً في تاريخ الفخامة.',
    'contact.title': 'تواصل ملكي',
    'contact.name': 'الاسم الموقر',
    'contact.email': 'البريد الرسمي',
    'contact.subject': 'عنوان الاستفسار',
    'contact.message': 'رؤيتكم الخاصة',
    'contact.submit': 'إرسال الطلب الملكي',
    'notes.title': 'أصداء الجمال',
    'common.address': 'بوليفارد الزهور، دبي، الإمارات',
    'common.phone': '+971 50 123 4567',
    'common.email': 'concierge@marieflowers.com'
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
