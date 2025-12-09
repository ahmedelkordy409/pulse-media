import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CTA = () => {
    const { t, isRTL } = useLanguage();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Subscribing:', email);
        setEmail('');
    };

    return (
        <section className="py-24 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-400 rounded-full filter blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl"></div>
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Title */}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        {t('cta.title')}
                    </h2>
                    <p className="text-xl text-white/70 mb-10">
                        {t('cta.subtitle')}
                    </p>

                    {/* CTA Button */}
                    <Button
                        size="lg"
                        onClick={() => navigate('/contact')}
                        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-7 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg mb-16"
                    >
                        {t('contact.title')}
                        <ArrowRight className={`ml-3 w-6 h-6 ${isRTL ? 'rotate-180' : ''}`} />
                    </Button>

                    {/* Newsletter */}
                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Mail className="w-6 h-6 text-yellow-400" />
                            <h3 className="text-xl font-semibold text-white">{t('cta.newsletter')}</h3>
                        </div>

                        <form onSubmit={handleSubscribe} className={`flex flex-col sm:flex-row gap-4 max-w-lg mx-auto ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={t('cta.email.placeholder')}
                                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 transition-colors duration-300"
                                required
                            />
                            <Button
                                type="submit"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-full font-bold transition-all duration-300"
                            >
                                {t('cta.subscribe')}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
