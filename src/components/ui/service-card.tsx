import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServiceCard = ({ icon: Icon, title, description }: ServiceCardProps) => {
  return (
    <div className="group relative p-8 rounded-2xl gradient-card border-gradient hover:shadow-float transition-all duration-300 hover:-translate-y-1">
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6 group-hover:animate-glow">
          <Icon className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;