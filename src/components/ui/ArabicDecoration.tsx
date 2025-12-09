import { useLanguage } from '@/contexts/LanguageContext';

const ArabicDecoration = () => {
  const { isRTL } = useLanguage();

  if (!isRTL) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Arabic Calligraphy-inspired decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full text-blue-500">
          <path
            d="M20,20 Q50,10 80,20 Q90,50 80,80 Q50,90 20,80 Q10,50 20,20 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-pulse"
          />
        </svg>
      </div>
      
      <div className="absolute bottom-20 left-10 w-24 h-24 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full text-purple-500">
          <path
            d="M30,30 Q50,20 70,30 Q80,50 70,70 Q50,80 30,70 Q20,50 30,30 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-pulse"
            style={{ animationDelay: '1s' }}
          />
        </svg>
      </div>
      
      <div className="absolute top-1/2 left-1/4 w-16 h-16 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500">
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-pulse"
            style={{ animationDelay: '2s' }}
          />
        </svg>
      </div>
      
      {/* Floating Arabic-inspired patterns */}
      <div className="absolute top-1/3 right-1/3 w-8 h-8 opacity-10">
        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 rounded-full animate-float"></div>
      </div>
      
      <div className="absolute bottom-1/3 left-1/3 w-6 h-6 opacity-10">
        <div className="w-full h-full bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>
    </div>
  );
};

export default ArabicDecoration;
