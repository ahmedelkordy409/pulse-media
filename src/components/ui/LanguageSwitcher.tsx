import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from './button';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
  const { language, setLanguage, isRTL } = useLanguage();

  // Arabic translation is disabled for now
  // const toggleLanguage = () => {
  //   setLanguage(language === 'en' ? 'ar' : 'en');
  // };

  return (
    <Button
      variant="ghost"
      size="sm"
      disabled
      className="flex items-center gap-2 text-gray-400 cursor-not-allowed opacity-50"
    >
      <Globe className="w-4 h-4" />
      <span className="font-medium">
        English
      </span>
    </Button>
  );
};

export default LanguageSwitcher;
