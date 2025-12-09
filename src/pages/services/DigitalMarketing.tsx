import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Megaphone, Target, TrendingUp, Users, BarChart, Share2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const DigitalMarketing = () => {
    const { t, isRTL } = useLanguage();
    const navigate = useNavigate();

    const services = [
        {
            number: "01",
            title: "Campaign Strategy & Management",
            description: "Data-driven marketing campaigns designed to achieve your business objectives.",
            icon: Target,
        },
        {
            number: "02",
            title: "Social Media Management",
            description: "Building and engaging your community across all major social platforms.",
            icon: Share2,
        },
        {
            number: "03",
            title: "Content Marketing",
            description: "Compelling content that attracts, engages, and converts your target audience.",
            icon: Megaphone,
        },
        {
            number: "04",
            title: "SEO & SEM",
            description: "Improve your search visibility and drive qualified traffic to your website.",
            icon: TrendingUp,
        },
        {
            number: "05",
            title: "Influencer Marketing",
            description: "Strategic partnerships with influencers to expand your brand reach.",
            icon: Users,
        },
        {
            number: "06",
            title: "Analytics & Reporting",
            description: "Comprehensive insights and reporting to measure and optimize performance.",
            icon: BarChart,
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl">
                        <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-4 block">
                            {t('nav.services')}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            {t('services.digitalmarketing.title')}
                        </h1>
                        <p className="text-xl text-white/70 mb-8 max-w-2xl">
                            {t('services.digitalmarketing.description')}
                        </p>
                        <Button
                            size="lg"
                            onClick={() => navigate('/contact')}
                            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-6 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            {t('hero.cta.primary')}
                            <ArrowRight className={`ml-2 w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Services List */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid gap-8">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="group p-8 bg-gray-50 hover:bg-purple-50 rounded-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200"
                            >
                                <div className="flex flex-col md:flex-row md:items-center gap-6">
                                    <div className="text-5xl font-bold text-gray-200 group-hover:text-purple-400 transition-colors duration-300">
                                        {service.number}
                                    </div>
                                    <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                        <service.icon className="w-8 h-8 text-gray-900" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                                        <p className="text-gray-600">{service.description}</p>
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
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Ready to grow your digital presence?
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

export default DigitalMarketing;
