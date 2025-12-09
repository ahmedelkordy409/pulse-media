import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Lightbulb, Rocket, ArrowRight, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t, isRTL } = useLanguage();
  
  const highlights = [
    {
      icon: CheckCircle,
      text: t('about.highlights.innovation'),
      color: "text-green-400"
    },
    {
      icon: Rocket,
      text: t('about.highlights.quality'),
      color: "text-blue-400"
    },
    {
      icon: Lightbulb,
      text: t('about.highlights.support'),
      color: "text-yellow-400"
    },
    {
      icon: Users,
      text: "Long-Term Partnerships",
      color: "text-purple-400"
    }
  ];

  return (
    <section id="about" className="py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.05),transparent_50%)]" />
      
      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${isRTL ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Content */}
          <div className={isRTL ? 'lg:col-start-2' : ''}>
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full px-6 py-3 mb-8 text-sm font-semibold text-gray-700 shadow-lg">
              <Star className="h-4 w-4 text-yellow-500" />
              About Kemetsoft
            </div>
            
            <h2 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
              {t('about.title')}
            </h2>
            
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              {t('about.description')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {highlights.map((item) => (
                <div 
                  key={item.text}
                  className="flex items-center group space-x-4 rtl:flex-row-reverse rtl:space-x-reverse"
                >
                  <div className="w-12 h-12 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <span className="text-base font-semibold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">{item.text}</span>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-2xl hover:shadow-blue-500/25"
            >
              {t('nav.about')}
              <ArrowRight className="w-5 h-5 ml-3" />
            </Button>
          </div>

          {/* Stats Grid */}
          <div className={`grid grid-cols-2 gap-6 ${isRTL ? 'lg:col-start-1' : ''}`}>
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 p-8 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3 group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">50+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">{t('hero.stats.projects')}</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 p-8 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3 group-hover:from-green-500 group-hover:to-emerald-500 transition-all duration-300">99%</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">{t('hero.stats.clients')}</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 p-8 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-300">24/7</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">Support</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 p-8 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-3 group-hover:from-orange-500 group-hover:to-red-500 transition-all duration-300">5+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">{t('hero.stats.experience')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;