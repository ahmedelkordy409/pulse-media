import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState, useRef } from "react";

const Stats = () => {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    const stats = [
        { value: 10, suffix: '+', label: t('stats.experience') },
        { value: 500, suffix: '+', label: t('stats.projects') },
        { value: 200, suffix: '+', label: t('stats.clients') },
        { value: 50, suffix: '+', label: t('stats.team') },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-20 bg-yellow-400 relative overflow-hidden"
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <div className="relative">
                                <Counter
                                    target={stat.value}
                                    suffix={stat.suffix}
                                    isVisible={isVisible}
                                    delay={index * 200}
                                />
                            </div>
                            <p className="text-gray-800 text-sm md:text-base font-medium uppercase tracking-wider mt-2">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

interface CounterProps {
    target: number;
    suffix: string;
    isVisible: boolean;
    delay: number;
}

const Counter = ({ target, suffix, isVisible, delay }: CounterProps) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) return;

        const timeout = setTimeout(() => {
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    setCount(target);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }, delay);

        return () => clearTimeout(timeout);
    }, [isVisible, target, delay]);

    return (
        <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
            {count}{suffix}
        </span>
    );
};

export default Stats;
