import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Star, Shield, Target } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const WhyUs = () => {
    const { t, isRTL } = useLanguage();
    const navigate = useNavigate();

    const features = [
        {
            icon: Zap,
            title: t('whyus.innovation'),
            description: t('whyus.innovation.desc'),
        },
        {
            icon: Star,
            title: t('whyus.quality'),
            description: t('whyus.quality.desc'),
        },
        {
            icon: Target,
            title: t('whyus.commitment'),
            description: t('whyus.commitment.desc'),
        },
        {
            icon: Shield,
            title: t('whyus.support'),
            description: t('whyus.support.desc'),
        },
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div className={isRTL ? 'lg:order-2' : ''}>
                        <span className="text-yellow-500 font-semibold text-sm uppercase tracking-widest mb-4 block">
                            {t('whyus.title')}
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            {t('whyus.subtitle')}
                        </h2>
                        <div className="w-24 h-1 bg-yellow-400 rounded-full mb-8"></div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                        <feature.icon className="w-6 h-6 text-gray-900" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                                        <p className="text-gray-600 text-sm">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Button
                            size="lg"
                            onClick={() => navigate('/about')}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105"
                        >
                            {t('common.readmore')}
                            <ArrowRight className={`ml-2 w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
                        </Button>
                    </div>

                    {/* Right Visual */}
                    <div className={`relative ${isRTL ? 'lg:order-1' : ''}`}>
                        <div className="relative">
                            {/* Main Box */}
                            <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-3xl p-12 relative overflow-hidden">
                                {/* Pattern */}
                                <div className="absolute inset-0 opacity-10">
                                    <div className="absolute top-0 left-0 w-full h-full" style={{
                                        backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
                                        backgroundSize: '30px 30px'
                                    }}></div>
                                </div>

                                {/* Content */}
                                <div className="relative z-10 text-center">
                                    <div
                                        className="text-7xl md:text-8xl font-bold text-white mb-4"
                                        style={{ fontFamily: "'Cairo', 'Noto Sans Arabic', sans-serif" }}
                                    >
                                        إِبداع
                                    </div>
                                    <p className="text-white/70 text-lg">Creativity & Innovation</p>
                                </div>

                                {/* Floating Elements */}
                                <div className="absolute -top-4 -right-4 rtl:-left-4 rtl:right-auto w-16 h-16 bg-yellow-400 rounded-full opacity-80"></div>
                                <div className="absolute -bottom-6 -left-6 rtl:-right-6 rtl:left-auto w-24 h-24 bg-purple-500/30 rounded-full"></div>
                            </div>

                            {/* Decorative circles */}
                            <div className="absolute -top-8 -left-8 rtl:-right-8 rtl:left-auto w-32 h-32 border-4 border-yellow-200 rounded-full"></div>
                            <div className="absolute -bottom-4 -right-4 rtl:-left-4 rtl:right-auto w-20 h-20 border-4 border-purple-200 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
