import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ContactNew from '@/components/ContactNew';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle, Twitter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ContactNewPage = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Clinic',
      details: ['Bole, Behind Dembel City Center','Addis Ababa, Ethiopia'],
      action: 'Get Directions'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+251115579490', '+251930109751 (WhatsApp)'],
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@ethiosurgery.com', 'appointments@marciasurgical.com'],
      action: 'Send Email'
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      details: ['Mon-Fri: 8:00 AM - 6:00 PM', 'Sat: 9:00 AM - 2:00 PM', 'Sun: Emergency Only'],
      action: 'Schedule Visit'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding pt-32 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-block mb-6">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                Get In Touch
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Contact <span className="text-primary">Marcia Surgical Center</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ready to take the next step? Our team is here to answer your questions 
              and help you schedule your consultation. Multiple ways to reach us below.
            </p>
          </div>
        </div>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1 mb-4">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-sm text-muted-foreground">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => {
                        if (info.title === 'Visit Our Clinic') {
                          // Open Google Maps
                          window.open('https://maps.google.com/?q=Marcia+Surgical+Center+Bole+Addis+Ababa', '_blank');
                        } else if (info.title === 'Call Us') {
                          // Open phone dialer
                          window.open('tel:+251115579490', '_self');
                        } else if (info.title === 'Email Us') {
                          // Open email client
                          window.open('mailto:info@ethiosurgery.com', '_self');
                        } else if (info.title === 'Opening Hours') {
                          // Scroll to contact form
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {info.action}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactNew />

      {/* Map & Additional Info */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Google Maps */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-4">Find Us</h3>
                <div className="rounded-lg overflow-hidden mb-4 relative min-h-[300px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.8364688865813!2d38.7623651!3d9.0046302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8556f70be697%3A0xbe2c537d3c3460c9!2sMarcia%20Surgical%20Center!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set" 
                    className="w-full h-[300px] border-0"
                    allowFullScreen={true}
                    loading="eager"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Marcia Surgical Center Location"
                    onError={(e) => {
                      console.log('Map failed to load:', e);
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.parentElement?.querySelector('.map-fallback');
                      if (fallback) (fallback as HTMLElement).style.display = 'flex';
                    }}
                  ></iframe>
                  
                  {/* Fallback content if map fails to load */}
                  <div className="map-fallback absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center" style={{display: 'none'}}>
                    <div className="text-center text-muted-foreground">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-medium">View on Google Maps</p>
                      <a 
                        href="https://maps.google.com/?q=Marcia+Surgical+Center+Bole+Addis+Ababa" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:underline"
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Marcia Surgical Center</p>
                  <p className="text-sm text-muted-foreground">
                    Bole, Behind Dembel City Center<br />
                    Addis Ababa, Ethiopia
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Contact Options */}
            <div className="space-y-6">
              {/* Emergency Contact */}
              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-3 text-red-800">
                    Emergency Contact
                  </h3>
                  <p className="text-sm text-red-700 mb-3">
                    For urgent medical situations or post-operative emergencies:
                  </p>
                  <div className="space-y-2">
                    <p className="text-red-800 font-semibold">+251115579490</p>
                    <p className="text-sm text-red-700">Available 24/7</p>
                  </div>
                </CardContent>
              </Card>

              {/* WhatsApp Contact */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-3 text-green-800">
                    WhatsApp Consultation
                  </h3>
                  <p className="text-sm text-green-700 mb-3">
                    Quick questions? Message us on WhatsApp for immediate assistance.
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-green-300 text-green-700 hover:bg-green-100"
                    onClick={() => {
                      // Open WhatsApp with the phone number
                      window.open('https://wa.me/251930109751', '_blank');
                    }}
                  >
                    Chat on WhatsApp
                  </Button>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-3 text-blue-800">
                    Follow Us on Social Media
                  </h3>
                  <p className="text-sm text-blue-700 mb-4">
                    Stay updated with our latest news, patient stories, and health tips.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-300 text-blue-700 hover:bg-blue-100"
                      onClick={() => window.open('https://facebook.com/SurgicalCenter', '_blank')}
                    >
                      <Facebook className="w-4 h-4 mr-2" />
                      Facebook
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-300 text-blue-700 hover:bg-blue-100"
                      onClick={() => window.open('https://instagram.com/marcia_surgical_center', '_blank')}
                    >
                      <Instagram className="w-4 h-4 mr-2" />
                      Instagram
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-300 text-blue-700 hover:bg-blue-100"
                      onClick={() => window.open('https://t.me/MarciaSurgery', '_blank')}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Telegram
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-300 text-blue-700 hover:bg-blue-100"
                      onClick={() => window.open('https://twitter.com/MarciaCenter', '_blank')}
                    >
                      <Twitter className="w-4 h-4 mr-2" />
                      X (Twitter)
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-3">
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="text-muted-foreground">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="text-muted-foreground">9:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-muted-foreground">Emergency Only</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactNewPage;
