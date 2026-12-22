import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import logoImage from '@/assets/logos/Marcia-Logo-Full.jpg';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle scrolling to anchor sections when page loads
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  const handleNavigation = (href: string) => {
    if (href.includes('#')) {
      const [path, anchor] = href.split('#');
      
      if (window.location.pathname === '/' || window.location.pathname === '') {
        const element = document.getElementById(anchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.location.href = href;
      }
    } else {
      window.location.href = href;
    }
  };

  const navigationItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Team', href: '/#team' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/contact-new' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className={`bg-primary text-primary-foreground py-2 px-4 text-sm hidden lg:block transition-all duration-300 ${scrolled ? 'transform -translate-y-full' : ''}`}>
        <div className="container flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => handleNavigation('/')}
              className="focus:outline-none focus:ring-primary focus:ring-offset-2 transition-all duration-200 hover:opacity-60">
              <div className="flex items-center space-x-2">
                <span className="font-heading font-bold tracking-tighter">MARCIA SURGICAL CENTER</span>
              </div>
            </button>
            <div className="flex items-center space-x-2 text-white/90">
              <Phone className="w-4 h-4" />
              <span>+251115579490</span>
            </div>
            <div className="flex items-center space-x-2 text-white/90">
              <MapPin className="w-4 h-4" />
              <span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
          <div className="text-xs text-white/70">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Now offering virtual consultations
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`glass-panel sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-xl border-b border-border/50' : 'shadow-sm'}`}>
        <div className="container">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand Name */}
            <div className="flex-shrink-0 flex items-center space-x-3">
              <button 
                onClick={() => handleNavigation('/')}
                className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-xl transition-all duration-200 hover:opacity-90 group"
              >
                <img 
                  src={logoImage} 
                  alt="Marcia Surgical Center" 
                  className="h-10 sm:h-12 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className="text-foreground/70 hover:text-primary transition-all duration-300 font-medium text-sm font-heading relative group px-3 py-2 rounded-lg"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
                </button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              <Button 
                variant="outline" 
                size="sm"
                className="glass-card border-white/40 text-foreground hover:text-primary hover:border-primary/50"
                onClick={() => {
                  if (window.location.pathname === '/' || window.location.pathname === '') {
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/#services';
                  }
                }}
              >
                Our Services
              </Button>
              <Button 
                variant="hero" 
                size="default"
                className="shadow-lg hover:shadow-xl magnetic border-white/20"
                onClick={() => {
                  if (window.location.pathname === '/' || window.location.pathname === '') {
                    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/#consultation';
                  }
                }}
              >
                Book Appointment
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMenu}
                aria-label="Toggle menu"
                className="glass-card border-white/40"
              >
                {isMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-border/50 bg-background/90 backdrop-blur-xl">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleNavigation(item.href);
                    }}
                    className="block w-full text-left px-3 py-2 text-base font-medium text-foreground/70 hover:text-primary hover:bg-accent/50 rounded-lg transition-colors duration-300"
                  >
                    {item.name}
                  </button>
                ))}
                <div className="pt-4 space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full glass-card border-white/40"
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (window.location.pathname === '/' || window.location.pathname === '') {
                        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        window.location.href = '/#services';
                      }
                    }}
                  >
                    Our Services
                  </Button>
                  <Button 
                    variant="hero" 
                    className="w-full shadow-lg hover:shadow-xl"
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (window.location.pathname === '/' || window.location.pathname === '') {
                        document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        window.location.href = '/#consultation';
                      }
                    }}
                  >
                    Book Appointment
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
