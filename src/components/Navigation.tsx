import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import logoImage from '@/assets/logos/marcia-logo-updated-with-text.png';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Handle scrolling to anchor sections when page loads
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Remove the # from the hash
      const targetId = hash.substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        // Small delay to ensure the page is fully loaded
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  const handleNavigation = (href: string) => {
    // If it's an anchor link (contains #), handle it specially
    if (href.includes('#')) {
      const [path, anchor] = href.split('#');
      
      // If we're already on the home page, just scroll to the anchor
      if (window.location.pathname === '/' || window.location.pathname === '') {
        const element = document.getElementById(anchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // If we're on a different page, navigate to home page first
        window.location.href = href;
      }
    } else {
      // Regular page navigation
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
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm hidden lg:block">
        <div className="container flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+251115579490</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
          <div className="text-xs">
            <span>Now offering virtual consultations</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand Name */}
            <div className="flex-shrink-0 flex items-center space-x-3">
              <button 
                onClick={() => handleNavigation('/')}
                className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md transition-all duration-200 hover:opacity-80"
              >
                <img 
                  src={logoImage} 
                  alt="Marcia Surgical Center" 
                  className="h-12 sm:h-14 md:h-16 w-auto object-contain"
                />
              </button>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-heading font-bold text-primary leading-tight">
                  MARCIA
                  <span className="block text-xs sm:text-sm font-normal text-muted-foreground tracking-widest">
                    SURGICAL CENTER
                  </span>
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className="text-foreground hover:text-primary transition-colors duration-300 font-medium relative group bg-transparent border-none cursor-pointer"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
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
                onClick={() => {
                  if (window.location.pathname === '/' || window.location.pathname === '') {
                    // We're on the home page, scroll to consultation section
                    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    // We're on a different page, navigate to home page with consultation hash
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
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white">
                {navigationItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleNavigation(item.href);
                    }}
                    className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-300 bg-transparent border-none cursor-pointer"
                  >
                    {item.name}
                  </button>
                ))}
                <div className="pt-4 space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full" 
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
                    className="w-full" 
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (window.location.pathname === '/' || window.location.pathname === '') {
                        // We're on the home page, scroll to consultation section
                        document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        // We're on a different page, navigate to home page with consultation hash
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