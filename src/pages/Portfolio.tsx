import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight, Filter, Calendar, User, Code, Star, Rocket } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";
import { useNavigate } from "react-router-dom";

const Portfolio = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const projects = [
    {
      title: "AI-Powered Analytics Platform",
      description: "Advanced machine learning platform for real-time data insights and predictive analytics. Built for a Fortune 500 company to optimize their business operations.",
      category: "AI & Analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&crop=entropy",
      technologies: ["Python", "TensorFlow", "React", "AWS", "Docker", "Kubernetes"],
      year: "2024",
      client: "Fortune 500 Company",
      results: [
        "40% improvement in data processing speed",
        "60% reduction in manual analysis time",
        "99.9% uptime achieved"
      ],
      link: "#",
      github: "#",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "DeFi Trading Platform",
      description: "Decentralized finance platform with automated trading algorithms and yield farming capabilities. Enables users to trade and earn rewards in the DeFi ecosystem.",
      category: "Web3 & DeFi",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop&crop=entropy",
      technologies: ["Solidity", "Web3.js", "React", "Node.js", "Ethereum", "IPFS"],
      year: "2023",
      client: "DeFi Startup",
      results: [
        "$2M+ in total value locked",
        "10,000+ active users",
        "Zero security incidents"
      ],
      link: "#",
      github: "#",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Smart Home IoT System",
      description: "Comprehensive IoT ecosystem for smart home automation and energy management. Connects various devices and provides centralized control through mobile and web applications.",
      category: "IoT Solutions",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=entropy",
      technologies: ["Arduino", "MQTT", "React Native", "Node.js", "MongoDB", "AWS IoT"],
      year: "2023",
      client: "Smart Home Company",
      results: [
        "30% reduction in energy consumption",
        "500+ connected devices",
        "Real-time monitoring achieved"
      ],
      link: "#",
      github: "#",
      color: "from-green-600 to-emerald-600"
    },
    {
      title: "Cloud-Native SaaS Platform",
      description: "Scalable multi-tenant SaaS platform with advanced analytics and integrations. Built for a growing startup to manage their business operations efficiently.",
      category: "SaaS Platform",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&crop=entropy",
      technologies: ["Kubernetes", "React", "GraphQL", "PostgreSQL", "Redis", "Docker"],
      year: "2024",
      client: "SaaS Startup",
      results: [
        "10x scalability improvement",
        "99.9% uptime maintained",
        "50% faster deployment cycles"
      ],
      link: "#",
      github: "#",
      color: "from-orange-600 to-red-600"
    },
    {
      title: "E-commerce Mobile App",
      description: "Feature-rich mobile application for e-commerce with advanced features like AR try-on, personalized recommendations, and seamless payment integration.",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=entropy",
      technologies: ["React Native", "Node.js", "MongoDB", "Stripe", "AWS", "AR Kit"],
      year: "2023",
      client: "E-commerce Company",
      results: [
        "4.8/5 app store rating",
        "100,000+ downloads",
        "25% increase in sales"
      ],
      link: "#",
      github: "#",
      color: "from-indigo-600 to-purple-600"
    },
    {
      title: "Healthcare Management System",
      description: "Comprehensive healthcare management system with patient records, appointment scheduling, and telemedicine capabilities. HIPAA compliant and secure.",
      category: "Healthcare Tech",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop&crop=entropy",
      technologies: ["React", "Node.js", "PostgreSQL", "WebRTC", "AWS", "Docker"],
      year: "2024",
      client: "Healthcare Provider",
      results: [
        "HIPAA compliance achieved",
        "50% reduction in admin time",
        "1000+ patients managed"
      ],
      link: "#",
      github: "#",
      color: "from-teal-600 to-cyan-600"
    }
  ];

  const categories = ["All", "AI & Analytics", "Web3 & DeFi", "IoT Solutions", "SaaS Platform", "Mobile Development", "Healthcare Tech"];

  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.1),transparent_50%)]" />
        
        {/* Floating Gradient Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full px-6 py-3 mb-8 text-sm font-semibold text-gray-700 shadow-lg">
              <Code className="h-4 w-4 text-purple-500" />
              Our Portfolio
            </div>
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our successful projects and see how we've helped businesses transform 
              their operations with cutting-edge technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  category === "All" 
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg" 
                    : "bg-white/80 backdrop-blur-sm border border-white/50 text-gray-700 hover:bg-white hover:shadow-lg"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {projects.map((project, index) => (
              <div key={index} className="group bg-white/80 backdrop-blur-sm border border-white/50 hover:bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 rounded-2xl overflow-hidden">
                {/* Project Image */}
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className={`inline-block px-4 py-2 bg-gradient-to-r ${project.color} text-white text-sm font-bold rounded-full shadow-lg`}>
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-10">
                  <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {project.year}
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {project.client}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                    {project.description}
                  </p>
                  
                  {/* Results */}
                  <div className="mb-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Key Results:</h4>
                    <ul className="space-y-2">
                      {project.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-center space-x-3 text-gray-600">
                          <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                          <span className="font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-3">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 bg-white/80 backdrop-blur-sm border border-white/50 text-gray-700 text-sm rounded-lg font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <Button 
                      size="sm" 
                      className={`bg-gradient-to-r ${project.color} hover:opacity-90 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-lg`}
                    >
                      View Project
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-6 py-3 rounded-full font-semibold transition-all duration-300"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.05),transparent_50%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full px-6 py-3 mb-8 text-sm font-semibold text-gray-700 shadow-lg">
              <Star className="h-4 w-4 text-yellow-500" />
              Project Statistics
            </div>
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
              Project Statistics
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our track record speaks for itself. Here are some numbers that showcase our success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Projects Completed", color: "from-blue-600 to-purple-600" },
              { number: "30+", label: "Happy Clients", color: "from-green-600 to-emerald-600" },
              { number: "99%", label: "Client Satisfaction", color: "from-purple-600 to-pink-600" },
              { number: "24/7", label: "Support Available", color: "from-orange-600 to-red-600" }
            ].map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm border border-white/50 p-8 rounded-2xl text-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                <div className={`text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300`}>{stat.number}</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
