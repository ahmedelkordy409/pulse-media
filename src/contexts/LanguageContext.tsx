import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data for Pulse Media
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    // Service names
    'nav.services.branding': 'Branding & Creative Design',
    'nav.services.webmobile': 'Website & Mobile Development',
    'nav.services.digitalmarketing': 'Digital Marketing & Social Media',
    'nav.services.consulting': 'Consulting & Strategy',
    'nav.services.businesstech': 'Business Technology Solutions',

    // Hero Section
    'hero.tagline': 'Transform Your Vision Into Digital Reality',
    'hero.description': 'We create innovative digital solutions that help businesses grow and succeed in the modern world.',
    'hero.arabic.word': 'إِبداع',
    'hero.cta.primary': 'Get Started',
    'hero.cta.secondary': 'View Our Work',

    // Stats
    'stats.experience': 'Years Experience',
    'stats.projects': 'Projects Completed',
    'stats.clients': 'Happy Clients',
    'stats.team': 'Team Members',

    // What We Do
    'whatwedo.title': 'WHAT WE DO',
    'whatwedo.subtitle': 'We provide comprehensive digital solutions',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive digital solutions for modern businesses',
    'services.branding.title': 'Branding & Creative Design',
    'services.branding.description': 'Create a powerful brand identity that resonates with your audience and stands out in the market.',
    'services.webmobile.title': 'Website & Mobile Development',
    'services.webmobile.description': 'Custom web and mobile solutions built with cutting-edge technologies for optimal performance.',
    'services.digitalmarketing.title': 'Digital Marketing & Social Media',
    'services.digitalmarketing.description': 'Strategic digital marketing campaigns that drive engagement and deliver measurable results.',
    'services.consulting.title': 'Consulting & Strategy',
    'services.consulting.description': 'Expert guidance to help you navigate digital transformation and achieve your business goals.',
    'services.businesstech.title': 'Business Technology Solutions',
    'services.businesstech.description': 'Enterprise-grade technology solutions to streamline operations and boost productivity.',
    'services.learnmore': 'Learn More',

    // Why Us
    'whyus.title': 'Why Choose Pulse',
    'whyus.subtitle': 'We deliver excellence through innovation and dedication',
    'whyus.innovation': 'Innovation',
    'whyus.innovation.desc': 'Cutting-edge solutions',
    'whyus.quality': 'Quality',
    'whyus.quality.desc': 'Premium quality delivery',
    'whyus.commitment': 'Commitment',
    'whyus.commitment.desc': 'Dedicated to your success',
    'whyus.support': 'Support',
    'whyus.support.desc': '24/7 dedicated support',

    // About
    'about.title': 'About Pulse Media',
    'about.subtitle': 'Your Digital Partner',
    'about.description': 'We are a forward-thinking digital agency dedicated to delivering innovative solutions that empower businesses to thrive in the digital age.',
    'about.process.title': 'Our Process',
    'about.process.subtitle': 'We follow a proven methodology',
    'about.vision.title': 'Our Vision',
    'about.vision.description': 'To be the leading digital agency in the region, known for innovation, quality, and transformative solutions.',
    'about.mission.title': 'Our Mission',
    'about.mission.description': 'To empower businesses with cutting-edge digital solutions that drive growth, enhance brand presence, and create lasting value.',
    'about.values.title': 'Our Values',
    'about.values.innovation': 'Innovation',
    'about.values.quality': 'Quality',
    'about.values.commitment': 'Commitment',
    'about.values.integrity': 'Integrity',
    'about.values.collaboration': 'Collaboration',

    // Contact
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Ready to start your project?',
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Your Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Your Message',
    'contact.form.submit': 'Send Message',
    'contact.info.title': 'Contact Information',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.address': 'Address',
    'contact.info.phone.value': '+962 6551 6014',
    'contact.info.phone.value2': '+962 6551 6018',
    'contact.info.email.value': 'info@pulsejo.net',
    'contact.info.address.value': 'Eighth Floor, Office 802, Burj Khalaf Washti Company – near Kilo Circle, Mecca Street, Amman, Jordan',

    // CTA
    'cta.title': "LET'S TALK",
    'cta.subtitle': 'Ready to transform your digital presence?',
    'cta.newsletter': 'Subscribe to our newsletter',
    'cta.email.placeholder': 'Enter your email',
    'cta.subscribe': 'Subscribe',

    // Footer
    'footer.description': 'Pulse Media is a full-service digital agency offering branding, web development, digital marketing, and technology solutions.',
    'footer.services.title': 'Our Services',
    'footer.links.title': 'Quick Links',
    'footer.connect.title': 'Connect With Us',
    'footer.newsletter.title': 'Newsletter',
    'footer.newsletter.placeholder': 'Enter your email',
    'footer.newsletter.button': 'Subscribe',
    'footer.copyright': '© 2024 Pulse Media. All rights reserved.',

    // Common
    'common.readmore': 'Read More',
    'common.viewall': 'View All',
    'common.back': 'Back',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.services': 'خدماتنا',
    'nav.about': 'من نحن',
    'nav.contact': 'تواصل معنا',

    // Service names
    'nav.services.branding': 'العلامة التجارية والتصميم الإبداعي',
    'nav.services.webmobile': 'تطوير المواقع والتطبيقات',
    'nav.services.digitalmarketing': 'التسويق الرقمي ووسائل التواصل',
    'nav.services.consulting': 'الاستشارات والاستراتيجية',
    'nav.services.businesstech': 'حلول تكنولوجيا الأعمال',

    // Hero Section
    'hero.tagline': 'حوّل رؤيتك إلى واقع رقمي',
    'hero.description': 'نبتكر حلولاً رقمية مبتكرة تساعد الشركات على النمو والنجاح في العالم الحديث.',
    'hero.arabic.word': 'إِبداع',
    'hero.cta.primary': 'ابدأ الآن',
    'hero.cta.secondary': 'شاهد أعمالنا',

    // Stats
    'stats.experience': 'سنوات الخبرة',
    'stats.projects': 'مشروع مكتمل',
    'stats.clients': 'عميل سعيد',
    'stats.team': 'عضو فريق',

    // What We Do
    'whatwedo.title': 'ماذا نفعل',
    'whatwedo.subtitle': 'نقدم حلولاً رقمية شاملة',

    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'حلول رقمية شاملة للشركات الحديثة',
    'services.branding.title': 'العلامة التجارية والتصميم الإبداعي',
    'services.branding.description': 'ننشئ هوية تجارية قوية تتوافق مع جمهورك وتتميز في السوق.',
    'services.webmobile.title': 'تطوير المواقع والتطبيقات',
    'services.webmobile.description': 'حلول ويب ومحمولة مخصصة مبنية بأحدث التقنيات لأداء أمثل.',
    'services.digitalmarketing.title': 'التسويق الرقمي ووسائل التواصل',
    'services.digitalmarketing.description': 'حملات تسويق رقمي استراتيجية تزيد التفاعل وتحقق نتائج قابلة للقياس.',
    'services.consulting.title': 'الاستشارات والاستراتيجية',
    'services.consulting.description': 'إرشاد خبير لمساعدتك في التنقل عبر التحول الرقمي وتحقيق أهداف عملك.',
    'services.businesstech.title': 'حلول تكنولوجيا الأعمال',
    'services.businesstech.description': 'حلول تقنية للمؤسسات لتبسيط العمليات وزيادة الإنتاجية.',
    'services.learnmore': 'اعرف المزيد',

    // Why Us
    'whyus.title': 'لماذا تختار بالس',
    'whyus.subtitle': 'نقدم التميز من خلال الابتكار والتفاني',
    'whyus.innovation': 'الابتكار',
    'whyus.innovation.desc': 'حلول متطورة',
    'whyus.quality': 'الجودة',
    'whyus.quality.desc': 'تسليم بجودة عالية',
    'whyus.commitment': 'الالتزام',
    'whyus.commitment.desc': 'ملتزمون بنجاحك',
    'whyus.support': 'الدعم',
    'whyus.support.desc': 'دعم متخصص 24/7',

    // About
    'about.title': 'عن بالس ميديا',
    'about.subtitle': 'شريكك الرقمي',
    'about.description': 'نحن وكالة رقمية متطلعة للمستقبل مكرسة لتقديم حلول مبتكرة تمكّن الشركات من الازدهار في العصر الرقمي.',
    'about.process.title': 'منهجيتنا',
    'about.process.subtitle': 'نتبع منهجية مجربة',
    'about.vision.title': 'رؤيتنا',
    'about.vision.description': 'أن نكون الوكالة الرقمية الرائدة في المنطقة، معروفين بالابتكار والجودة والحلول التحويلية.',
    'about.mission.title': 'مهمتنا',
    'about.mission.description': 'تمكين الشركات بحلول رقمية متطورة تدفع النمو وتعزز حضور العلامة التجارية وتخلق قيمة دائمة.',
    'about.values.title': 'قيمنا',
    'about.values.innovation': 'الابتكار',
    'about.values.quality': 'الجودة',
    'about.values.commitment': 'الالتزام',
    'about.values.integrity': 'النزاهة',
    'about.values.collaboration': 'التعاون',

    // Contact
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'مستعد لبدء مشروعك؟',
    'contact.form.name': 'اسمك',
    'contact.form.email': 'بريدك الإلكتروني',
    'contact.form.subject': 'الموضوع',
    'contact.form.message': 'رسالتك',
    'contact.form.submit': 'إرسال الرسالة',
    'contact.info.title': 'معلومات الاتصال',
    'contact.info.phone': 'الهاتف',
    'contact.info.email': 'البريد الإلكتروني',
    'contact.info.address': 'العنوان',
    'contact.info.phone.value': '+962 6551 6014',
    'contact.info.phone.value2': '+962 6551 6018',
    'contact.info.email.value': 'info@pulsejo.net',
    'contact.info.address.value': 'الطابق الثامن، مكتب 802، برج خلف واشتي – بالقرب من دوار الكيلو، شارع مكة، عمان، الأردن',

    // CTA
    'cta.title': 'لنتحدث',
    'cta.subtitle': 'مستعد لتحويل حضورك الرقمي؟',
    'cta.newsletter': 'اشترك في نشرتنا الإخبارية',
    'cta.email.placeholder': 'أدخل بريدك الإلكتروني',
    'cta.subscribe': 'اشترك',

    // Footer
    'footer.description': 'بالس ميديا وكالة رقمية متكاملة تقدم خدمات العلامات التجارية وتطوير الويب والتسويق الرقمي وحلول التكنولوجيا.',
    'footer.services.title': 'خدماتنا',
    'footer.links.title': 'روابط سريعة',
    'footer.connect.title': 'تواصل معنا',
    'footer.newsletter.title': 'النشرة الإخبارية',
    'footer.newsletter.placeholder': 'أدخل بريدك الإلكتروني',
    'footer.newsletter.button': 'اشترك',
    'footer.copyright': '© 2024 بالس ميديا. جميع الحقوق محفوظة.',

    // Common
    'common.readmore': 'اقرأ المزيد',
    'common.viewall': 'عرض الكل',
    'common.back': 'رجوع',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Save language to localStorage
    localStorage.setItem('language', language);

    // Update document direction and language
    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
      document.body.classList.add('rtl');
      document.body.classList.remove('ltr');
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
      document.body.classList.add('ltr');
      document.body.classList.remove('rtl');
    }
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
