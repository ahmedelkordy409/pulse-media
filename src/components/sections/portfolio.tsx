import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight, Code } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Portfolio = () => {
  const { t, isRTL } = useLanguage();
  
  const projects = [
    {
      title: t('portfolio.project1.title'),
      description: t('portfolio.project1.description'),
      category: "AI & Analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&crop=entropy",
      technologies: ["Python", "TensorFlow", "React", "AWS"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: t('portfolio.project2.title'),
      description: t('portfolio.project2.description'),
      category: "Web3 & DeFi",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop&crop=entropy",
      technologies: ["Solidity", "Web3.js", "React", "Node.js"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: t('portfolio.project3.title'),
      description: t('portfolio.project3.description'),
      category: "IoT Solutions",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop&crop=entropy",
      technologies: ["Arduino", "MQTT", "React Native", "Node.js"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Cloud-Native SaaS Platform",
      description: "Scalable multi-tenant SaaS platform with advanced analytics and integrations.",
      category: "SaaS Platform",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=entropy",
      technologies: ["Kubernetes", "React", "GraphQL", "PostgreSQL"],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="portfolio" className="py-32 bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(168,85,247,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_80%,rgba(236,72,153,0.05),transparent_50%)]" />
      
      {/* Floating Gradient Orbs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full px-6 py-3 mb-8 text-sm font-semibold text-gray-700 shadow-lg">
            <Code className="h-4 w-4 text-purple-500" />
            Our Work
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black mb-8 leading-tight tracking-tight bg-gradient-to-r from-gray-900 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {t('portfolio.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {projects.map((project) => (
            <div 
              key={project.title}
              className="group bg-white/80 backdrop-blur-sm border border-white/50 hover:bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 rounded-2xl overflow-hidden"
            >
              {/* Project Image */}
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className={`absolute top-4 left-4 px-4 py-2 bg-gradient-to-r ${project.color} text-white text-sm font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg`}>
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">{project.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg border border-gray-200 hover:bg-gray-200 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/25"
                >
                  View Details
                  <ExternalLink className={`w-4 h-4 ${isRTL ? 'mr-2' : 'ml-2'}`} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-2xl hover:shadow-purple-500/25"
          >
            View All Projects
            <ArrowRight className="w-5 h-5 ml-3" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;