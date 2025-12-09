import { Button } from "@/components/ui/button";
import { ArrowRight, Palette, Smartphone, Megaphone, Lightbulb, Settings } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const services = [
    {
      icon: Palette,
      title: t('services.branding.title'),
      description: t('services.branding.description'),
      link: '/services/branding',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
    },
    {
      icon: Smartphone,
      title: t('services.webmobile.title'),
      description: t('services.webmobile.description'),
      link: '/services/webmobile',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Megaphone,
      title: t('services.digitalmarketing.title'),
      description: t('services.digitalmarketing.description'),
      link: '/services/digital-marketing',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Lightbulb,
      title: t('services.consulting.title'),
      description: t('services.consulting.description'),
      link: '/services/consulting',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
    },
    {
      icon: Settings,
      title: t('services.businesstech.title'),
      description: t('services.businesstech.description'),
      link: '/services/business-technology',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
    },
  ];

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-widest mb-4 block">
            {t('services.title')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            {t('services.subtitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden cursor-pointer`}
              onClick={() => navigate(service.link)}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 ${service.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <div className="flex items-center text-amber-500 font-semibold group-hover:text-amber-600 transition-colors duration-300">
                  <span>{t('services.learnmore')}</span>
                  <ArrowRight className={`ml-2 rtl:mr-2 rtl:ml-0 w-4 h-4 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform duration-300 ${isRTL ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {/* Corner Decoration */}
              <div className={`absolute -bottom-6 -right-6 rtl:-left-6 rtl:right-auto w-24 h-24 bg-gradient-to-br ${service.color} opacity-10 rounded-full group-hover:scale-150 transition-transform duration-500`}></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            onClick={() => navigate('/services')}
            className="bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-900 px-8 py-6 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-amber-500/30"
          >
            {t('common.viewall')}
            <ArrowRight className={`ml-2 rtl:mr-2 rtl:ml-0 w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;