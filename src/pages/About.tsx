import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Target, Eye, Heart, Users, Lightbulb, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const About = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const processSteps = [
    { number: "01", title: t('about.process.step1.title'), description: t('about.process.step1.desc') },
    { number: "02", title: t('about.process.step2.title'), description: t('about.process.step2.desc') },
    { number: "03", title: t('about.process.step3.title'), description: t('about.process.step3.desc') },
    { number: "04", title: t('about.process.step4.title'), description: t('about.process.step4.desc') },
  ];

  const values = [
    { icon: Lightbulb, title: t('about.values.innovation'), description: t('about.values.innovation.desc') },
    { icon: CheckCircle, title: t('about.values.excellence'), description: t('about.values.excellence.desc') },
    { icon: Users, title: t('about.values.collaboration'), description: t('about.values.collaboration.desc') },
    { icon: Heart, title: t('about.values.integrity'), description: t('about.values.integrity.desc') },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-4 block">
              {t('about.title')}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t('about.hero.title')}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t('about.hero.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-yellow-500 font-semibold text-sm uppercase tracking-widest mb-4 block">
              {t('about.process.title')}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {t('about.process.subtitle')}
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-yellow-200 z-0"></div>
                )}

                <div className="bg-gray-50 hover:bg-purple-50 p-8 rounded-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200 relative z-10">
                  <div className="text-4xl font-bold text-yellow-400 mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10">
              <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{t('about.vision.title')}</h3>
              <p className="text-gray-400 leading-relaxed">{t('about.vision.content')}</p>
            </div>

            {/* Mission */}
            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10">
              <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{t('about.mission.title')}</h3>
              <p className="text-gray-400 leading-relaxed">{t('about.mission.content')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-yellow-500 font-semibold text-sm uppercase tracking-widest mb-4 block">
              Our Core Values
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {t('about.values.title')}
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-50 hover:bg-yellow-50 rounded-2xl transition-all duration-500 border border-gray-100 hover:border-yellow-200 text-center"
              >
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Want to work with us?
          </h2>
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

export default About;
