import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Tag, Search, BookOpen, Star, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";

const Blog = () => {
  const { t, isRTL } = useLanguage();
  const blogPosts = [
    {
      title: "The Future of AI in Software Development",
      excerpt: "Exploring how artificial intelligence is revolutionizing the way we build software, from automated code generation to intelligent testing.",
      author: "Ahmed Elkordy",
      date: "December 15, 2024",
      category: "AI & Technology",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&crop=entropy",
      tags: ["AI", "Development", "Future Tech"],
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Building Scalable Web3 Applications",
      excerpt: "A comprehensive guide to creating decentralized applications that can handle millions of users while maintaining security and performance.",
      author: "Development Team",
      date: "December 10, 2024",
      category: "Web3",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop&crop=entropy",
      tags: ["Web3", "Blockchain", "Scalability"],
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "IoT Security Best Practices",
      excerpt: "Learn how to secure your IoT devices and networks against common threats and vulnerabilities in connected systems.",
      author: "Security Team",
      date: "December 5, 2024",
      category: "IoT & Security",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=400&fit=crop&crop=entropy",
      tags: ["IoT", "Security", "Best Practices"],
      color: "from-green-600 to-emerald-600"
    },
    {
      title: "Modern SaaS Architecture Patterns",
      excerpt: "Discover the architectural patterns and design principles that make modern SaaS applications scalable, maintainable, and cost-effective.",
      author: "Architecture Team",
      date: "November 28, 2024",
      category: "SaaS & Architecture",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&crop=entropy",
      tags: ["SaaS", "Architecture", "Cloud"],
      color: "from-orange-600 to-red-600"
    },
    {
      title: "The Rise of Edge Computing",
      excerpt: "Understanding how edge computing is transforming data processing and enabling real-time applications across industries.",
      author: "Technology Team",
      date: "November 20, 2024",
      category: "Technology Trends",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop&crop=entropy",
      tags: ["Edge Computing", "Technology", "Innovation"],
      color: "from-indigo-600 to-purple-600"
    },
    {
      title: "Building User-Centric Mobile Apps",
      excerpt: "Essential principles for creating mobile applications that users love, from intuitive design to seamless performance.",
      author: "Mobile Team",
      date: "November 15, 2024",
      category: "Mobile Development",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop&crop=entropy",
      tags: ["Mobile", "UX", "Design"],
      color: "from-teal-600 to-cyan-600"
    }
  ];

  const categories = ["All", "AI & Technology", "Web3", "IoT & Security", "SaaS & Architecture", "Technology Trends", "Mobile Development"];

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
              <BookOpen className="h-4 w-4 text-blue-500" />
              Our Blog
            </div>
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
              Our Blog
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Insights, tutorials, and thoughts on the latest trends in software development, 
              AI, Web3, and technology innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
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
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Article</h2>
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto">
                  <img 
                    src={blogPosts[0].image} 
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <span className={`px-3 py-1 bg-gradient-to-r ${blogPosts[0].color} text-white rounded-full font-bold shadow-lg`}>
                      {blogPosts[0].category}
                    </span>
                    <span className="font-medium">{blogPosts[0].readTime}</span>
                  </div>
                  <h3 className="text-3xl font-black bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 leading-tight tracking-tight">
                    {blogPosts[0].title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <User className="w-4 h-4" />
                      <span className="font-medium">{blogPosts[0].author}</span>
                      <Calendar className="w-4 h-4 ml-4" />
                      <span className="font-medium">{blogPosts[0].date}</span>
                    </div>
                    <Button 
                      size="sm" 
                      className={`bg-gradient-to-r ${blogPosts[0].color} hover:opacity-90 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-lg`}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.05),transparent_50%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-12 leading-tight tracking-tight">Latest Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map((post, index) => (
                <article key={index} className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4 text-sm text-gray-500">
                      <span className={`px-3 py-1 bg-gradient-to-r ${post.color} text-white rounded-full font-bold shadow-lg`}>
                        {post.category}
                      </span>
                      <span className="font-medium">{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="flex items-center gap-1 px-2 py-1 bg-white/80 backdrop-blur-sm border border-white/50 text-gray-600 text-xs rounded-lg font-medium">
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <User className="w-4 h-4" />
                        <span className="font-medium">{post.author}</span>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-4 py-2 rounded-full font-semibold transition-all duration-300"
                      >
                        Read
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.1),transparent_50%)]" />
        
        {/* Floating Gradient Orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8 text-sm font-semibold text-white/90 shadow-lg">
              <Mail className="h-4 w-4 text-yellow-400" />
              Stay Updated
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tight">
              Stay Updated
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest insights on technology trends, 
              development tips, and industry news delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto rtl:sm:flex-row-reverse">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-white/30 rounded-full focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder-white/70"
              />
              <Button 
                size="lg" 
                className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-2xl hover:shadow-white/25"
              >
                Subscribe
              </Button>
            </div>
            
            <p className="text-sm text-gray-400 mt-4">
              No spam, unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;
