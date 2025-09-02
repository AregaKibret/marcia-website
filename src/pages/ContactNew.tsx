import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ContactNew from '@/components/ContactNew';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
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
      details: ['+251-(906) 65-55-55', '+251-9XX-XXX-XXX (WhatsApp)'],
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['ethiosurgery@marcia.com', 'appointments@marciasurgical.com'],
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
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding">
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
                    <Button variant="outline" size="sm" className="w-full">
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
            {/* Map Placeholder */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-4">Find Us</h3>
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center mb-4">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p>Interactive Map</p>
                    <p className="text-sm">Google Maps integration</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Marcia Surgical Center</p>
                  <p className="text-sm text-muted-foreground">
                    Bole Road, Near Edna Mall<br />
                    Addis Ababa, Ethiopia
                  </p>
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
                    <p className="text-red-800 font-semibold">+251-11-XXX-XXXX</p>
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
                  <Button variant="outline" size="sm" className="border-green-300 text-green-700 hover:bg-green-100">
                    Chat on WhatsApp
                  </Button>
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
