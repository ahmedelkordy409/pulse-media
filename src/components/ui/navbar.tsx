import { useState, useEffect } from "react";
import { Button } from "./button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceLinks = [
    { href: "/services/branding", label: t('nav.services.branding') },
    { href: "/services/webmobile", label: t('nav.services.webmobile') },
    { href: "/services/digital-marketing", label: t('nav.services.digitalmarketing') },
    { href: "/services/consulting", label: t('nav.services.consulting') },
    { href: "/services/business-technology", label: t('nav.services.businesstech') },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'bg-white shadow-lg py-2'
        : 'bg-transparent py-4'
      }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 rtl:flex-row-reverse hover:opacity-80 transition-opacity duration-300"
          >
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Pulse <span className="text-yellow-400">Media</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {/* Home Link */}
            <Link
              to="/"
              className={`transition-all duration-300 font-medium hover:text-yellow-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {t('nav.home')}
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className={`flex items-center gap-1 transition-all duration-300 font-medium hover:text-yellow-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                {t('nav.services')}
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 rtl:left-auto rtl:right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="block px-5 py-3 text-gray-700 hover:text-yellow-500 hover:bg-yellow-50 transition-all duration-300 text-sm"
                      onClick={() => setServicesOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <hr className="my-2 border-gray-100" />
                  <Link
                    to="/services"
                    className="block px-5 py-3 text-yellow-500 hover:text-yellow-600 hover:bg-yellow-50 transition-all duration-300 text-sm font-semibold"
                    onClick={() => setServicesOpen(false)}
                  >
                    {t('common.viewall')} →
                  </Link>
                </div>
              )}
            </div>

            {/* About Link */}
            <Link
              to="/about"
              className={`transition-all duration-300 font-medium hover:text-yellow-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {t('nav.about')}
            </Link>

            {/* Contact Link */}
            <Link
              to="/contact"
              className={`transition-all duration-300 font-medium hover:text-yellow-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {t('nav.contact')}
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4 rtl:flex-row-reverse">
            <LanguageSwitcher />
            <Button
              size="sm"
              onClick={() => navigate('/contact')}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              {t('hero.cta.primary')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors duration-300 ${scrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 py-6 bg-white rounded-xl shadow-xl">
            <div className="flex flex-col space-y-4 px-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-yellow-500 transition-colors duration-300 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.home')}
              </Link>

              {/* Mobile Services */}
              <div>
                <span className="text-gray-400 font-medium text-xs uppercase tracking-wider">{t('nav.services')}</span>
                <div className="mt-2 space-y-2 pl-4">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="block text-gray-600 hover:text-yellow-500 transition-colors duration-300 text-sm py-1"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/about"
                className="text-gray-700 hover:text-yellow-500 transition-colors duration-300 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.about')}
              </Link>

              <Link
                to="/contact"
                className="text-gray-700 hover:text-yellow-500 transition-colors duration-300 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.contact')}
              </Link>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <LanguageSwitcher />
                <Button
                  size="sm"
                  onClick={() => {
                    navigate('/contact');
                    setIsOpen(false);
                  }}
                  className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-2 rounded-full font-semibold"
                >
                  {t('hero.cta.primary')}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;