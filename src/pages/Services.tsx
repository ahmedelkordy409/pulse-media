import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";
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
      tagline: 'Brand. Design. Impact.',
    },
    {
      icon: Smartphone,
      title: t('services.webmobile.title'),
      description: t('services.webmobile.description'),
      link: '/services/webmobile',
      tagline: 'Web. Mobile. Database.',
    },
    {
      icon: Megaphone,
      title: t('services.digitalmarketing.title'),
      description: t('services.digitalmarketing.description'),
      link: '/services/digital-marketing',
      tagline: 'Reach. Engage. Convert.',
    },
    {
      icon: Lightbulb,
      title: t('services.consulting.title'),
      description: t('services.consulting.description'),
      link: '/services/consulting',
      tagline: 'Plan. Execute. Succeed.',
    },
    {
      icon: Settings,
      title: t('services.businesstech.title'),
      description: t('services.businesstech.description'),
      link: '/services/business-technology',
      tagline: 'Automate. Scale. Grow.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-4 block">
              What We Do
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t('services.title')}
            </h1>
            <p className="text-xl text-white/70">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group grid md:grid-cols-2 gap-8 items-center p-8 bg-gray-50 hover:bg-white rounded-3xl border border-gray-100 hover:border-purple-200 hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => navigate(service.link)}
              >
                {/* Content */}
                <div className={index % 2 === 0 ? '' : 'md:order-2'}>
                  <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-gray-900" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(service.link);
                    }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 transform group-hover:scale-105"
                  >
                    {t('services.learnmore')}
                    <ArrowRight className={`ml-2 w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  </Button>
                </div>

                {/* Visual */}
                <div className={`${index % 2 === 0 ? '' : 'md:order-1'} relative`}>
                  <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-2xl p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 left-0 w-full h-full" style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
                        backgroundSize: '30px 30px'
                      }}></div>
                    </div>
                    <div className="relative z-10">
                      <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        {service.tagline.split('.')[0]}.
                      </div>
                      <div className="text-4xl md:text-5xl font-bold text-white/80 mb-2">
                        {service.tagline.split('.')[1]}.
                      </div>
                      <div className="text-4xl md:text-5xl font-bold text-white/60">
                        {service.tagline.split('.')[2]}.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-slate-800 mb-8 max-w-2xl mx-auto">
            Contact us today and let's discuss how we can help transform your business.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/contact')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            {t('contact.title')}
            <ArrowRight className={`ml-2 w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
