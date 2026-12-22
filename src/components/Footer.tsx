import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube, MessageCircle, Twitter } from 'lucide-react';
import logoImage from '@/assets/logos/Marcia-Logo-Full.jpg';

const Footer = () => {
  const footerSections = [
    {
      title: 'Services',
      links: [
        { name: 'Plastic Surgery', href: '/services' },
        { name: 'Neurosurgery', href: '/services' },
        { name: 'Orthopedic Surgery', href: '/services' },
        { name: 'Physiotherapy', href: '/services#physiotherapy' },
        { name: 'Hair Transplantation', href: '/services' },
        { name: 'Facial Injectables', href: '/services' },
        { name: 'Emergency Services', href: '/services' }
      ]
    },
    {
      title: 'Patient Resources',
      links: [
        { name: 'Before & After Gallery', href: '/gallery' },
        { name: 'Patient Testimonials', href: '/testimonials' },
        { name: 'Meet the Team', href: '/team' },
        { name: 'Contact Us', href: '/contact-new' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/privacy-policy' },
        { name: 'Terms of Service', href: '/terms-of-service' },
        { name: 'Medical Disclaimer', href: '/medical-disclaimer' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/SurgicalCenter', label: 'Facebook', color: 'bg-blue-600 hover:bg-blue-700' },
    { icon: Instagram, href: 'https://instagram.com/marcia_surgical_center', label: 'Instagram', color: 'bg-pink-600 hover:bg-pink-700' },
    { icon: MessageCircle, href: 'https://t.me/MarciaSurgery', label: 'Telegram', color: 'bg-blue-500 hover:bg-blue-600' },
    { icon: Twitter, href: 'https://twitter.com/MarciaCenter', label: 'X (Twitter)', color: 'bg-blue-500 hover:bg-blue-600' },
    { icon: Youtube, href: 'https://tiktok.com/@marciasurgicalcenter', label: 'TikTok', color: 'bg-pink-500 hover:bg-pink-600' }
  ];

  return (
    <footer className="bg-medical-navy text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="bg-blob w-[600px] h-[600px] bg-primary/20 top-[-200px] right-[-200px] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-[500px] h-[500px] bg-white/5 bottom-[-200px] left-[-200px] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div 
                className="inline-block p-3 rounded-2xl shadow-xl shadow-primary/25"
              >
                <img 
                  src={logoImage} 
                  alt="Marcia Surgical Center" 
                  className="h-16 sm:h-20 w-auto object-contain drop-shadow-lg"
                />
              </div>
            </div>
            <p className="text-white/70 leading-relaxed mb-8 max-w-lg">
              Leading the future of surgical excellence in Ethiopia. We combine 
              international expertise with compassionate care to deliver 
              life-changing results for our patients.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">
                  Bole, Behind Dembel City Center<br />
                  Addis Ababa, Ethiopia
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-white/80 font-medium">+251115579490</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-white/80 font-medium">info@ethiosurgery.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3 mt-8">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-lg ${social.color} hover:scale-105 hover:rotate-6 transition-all duration-300 group`}
                  >
                    <IconComponent className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-heading font-semibold text-lg mb-6 text-white tracking-tight">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-primary transition-all duration-300 text-sm font-medium"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-white/10 mt-16 pt-12 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-heading font-semibold mb-4 text-white">
              Stay Updated with Health & Beauty Tips
            </h4>
            <p className="text-white/60 mb-8 max-w-md mx-auto">
              Get expert advice, procedure updates, and exclusive offers delivered to your inbox.
            </p>
            <form 
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                
                try {
                  const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                  });
                  
                  if (response.ok) {
                    (e.target as HTMLFormElement).reset();
                    alert('Thank you for subscribing!');
                  }
                } catch (error) {
                  alert('Error subscribing. Please try again.');
                }
              }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
              <Button type="submit" variant="luxury" size="default" className="shadow-lg hover:shadow-xl">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-white/50">
              © {new Date().getFullYear()} Marcia Surgical Center. All rights reserved.
            </div>
            <div className="flex space-x-8 text-sm">
              <a href="/privacy-policy" className="text-white/50 hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-white/50 hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="/medical-disclaimer" className="text-white/50 hover:text-primary transition-colors">
                Medical Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
