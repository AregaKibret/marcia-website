import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Services',
      links: [
        'Plastic Surgery',
        'Neurosurgery',
        'Orthopedic Surgery',
        'Hair Transplantation',
        'Facial Injectables',
        'Emergency Services'
      ]
    },
    {
      title: 'Patient Resources',
      links: [
        'Before & After Gallery',
        'Patient Testimonials',
        'Financing Options',
        'Pre-Surgery Guide',
        'Recovery Tips',
        'Virtual Consultations'
      ]
    },
    {
      title: 'About',
      links: [
        'Our Story',
        'Meet the Team',
        'Certifications',
        'Safety Standards',
        'International Patients',
        'Careers'
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-medical-navy text-white">
      {/* Main Footer Content */}
      <div className="container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-heading font-bold mb-4">
              MARCIA
              <span className="block text-lg font-normal text-luxury tracking-widest">
                SURGICAL CENTER
              </span>
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Leading the future of surgical excellence in Ethiopia. We combine 
              international expertise with compassionate care to deliver 
              life-changing results for our patients.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-luxury flex-shrink-0" />
                <span className="text-sm">Bole, Behind Dembel City Center
                  <br />
                  Addis Ababa, Ethiopia
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-luxury flex-shrink-0" />
                <span className="text-sm">+251-(906) 65-55-55</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-luxury flex-shrink-0" />
                <span className="text-sm">ethiosurgery@marcia.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-luxury hover:scale-110 transition-all duration-300"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-heading font-semibold text-lg mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-luxury transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

            {/* Newsletter Signup */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-heading font-semibold mb-4">
              Stay Updated with Health & Beauty Tips
            </h4>
            <p className="text-gray-300 mb-6">
              Get expert advice, procedure updates, and exclusive offers delivered to your inbox.
            </p>
            <form 
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                formData.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY');
                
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
                className="flex-1 h-12 px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-luxury"
              />
              <Button type="submit" variant="luxury" size="default">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 Marcia Surgical Center. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-luxury transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-luxury transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-luxury transition-colors">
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