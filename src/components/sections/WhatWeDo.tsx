import { Palette, Globe, Megaphone, Lightbulb, Settings, Code } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const WhatWeDo = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();

    const services = [
        {
            icon: Palette,
            title: t('services.branding.title'),
            description: t('services.branding.description'),
            link: '/services/branding'
        },
        {
            icon: Globe,
            title: t('services.webmobile.title'),
            description: t('services.webmobile.description'),
            link: '/services/webmobile'
        },
        {
            icon: Megaphone,
            title: t('services.digitalmarketing.title'),
            description: t('services.digitalmarketing.description'),
            link: '/services/digital-marketing'
        },
        {
            icon: Lightbulb,
            title: t('services.consulting.title'),
            description: t('services.consulting.description'),
            link: '/services/consulting'
        },
        {
            icon: Settings,
            title: t('services.businesstech.title'),
            description: t('services.businesstech.description'),
            link: '/services/business-technology'
        },
        {
            icon: Code,
            title: 'Custom Development',
            description: 'Tailored solutions built specifically for your business needs.',
            link: '/services'
        },
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-4 block">
                        {t('whatwedo.title')}
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                        {t('whatwedo.subtitle')}
                    </h2>
                    <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            onClick={() => navigate(service.link)}
                            className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-yellow-400/50 hover:bg-white/10 transition-all duration-500 cursor-pointer"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                <service.icon className="w-8 h-8 text-gray-900" />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;
