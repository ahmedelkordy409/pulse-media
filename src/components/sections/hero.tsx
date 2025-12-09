import { Button } from "@/components/ui/button";
import { ArrowRight, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/pulsejo", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com/pulsejo", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com/pulsejo", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/pulsejo", label: "LinkedIn" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-600/30 via-transparent to-transparent"></div>

        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Floating Social Media - Left Side */}
      <div className={`fixed top-1/2 -translate-y-1/2 z-40 ${isRTL ? 'right-4 md:right-6' : 'left-4 md:left-6'}`}>
        <div className="flex flex-col gap-3">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-10 h-10 bg-white/10 backdrop-blur-sm hover:bg-yellow-400 rounded-full flex items-center justify-center text-white hover:text-gray-900 transition-all duration-300 hover:scale-110 border border-white/20 hover:border-yellow-400"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Arabic Word - Large Decorative */}
          <div className="mb-6 relative">
            <h1
              className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-bold text-white/90 leading-none"
              style={{
                fontFamily: "'Cairo', 'Noto Sans Arabic', sans-serif",
                textShadow: '0 0 80px rgba(255,255,255,0.1)'
              }}
            >
              إِبداع
            </h1>
          </div>

          {/* English Tagline */}
          <div className="mb-8">
            <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide">
              Creativity & Innovation
            </p>
          </div>

          {/* Description */}
          <p className="text-base md:text-lg text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <Button
              size="lg"
              onClick={() => navigate('/contact')}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-6 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {t('hero.cta.primary')}
              <ArrowRight className={`ml-2 w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/services')}
              className="border-2 border-white/30 bg-transparent text-white hover:bg-white/10 px-8 py-6 rounded-full font-semibold text-lg transition-all duration-300"
            >
              {t('hero.cta.secondary')}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;