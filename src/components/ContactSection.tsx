import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      info: 'Bole, Behind Dembel City Center',
      detail: 'Addis Ababa, Ethiopia',
      color: 'from-primary to-primary-700'
    },
    {
      icon: Phone,
      title: 'Phone',
      info: '+251-(906) 65-55-55',
      detail: '24/7 Emergency Line',
      color: 'from-medical-teal to-primary'
    },
    {
      icon: Mail,
      title: 'Email',
      info: 'info@ethiosurgery.com',
      detail: 'consultations@marciasurgical.com',
      color: 'from-luxury to-primary'
    },
    {
      icon: Clock,
      title: 'Hours',
      info: 'Mon-Fri: 8AM-6PM',
      detail: 'Sat: 9AM-4PM, Sun: Emergency Only',
      color: 'from-medical-navy to-primary'
    }
  ];

  const quickActions = [
    {
      icon: Calendar,
      title: 'Book Appointment',
      description: 'Schedule your consultation online',
      action: 'Schedule Now',
      variant: 'medical' as const
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Chat',
      description: 'Get instant answers to your questions',
      action: 'Chat Now',
      variant: 'luxury' as const
    },
    {
      icon: Phone,
      title: 'Emergency Line',
      description: '24/7 surgical emergency support',
      action: 'Call Now',
      variant: 'outline' as const
    }
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
            Ready to Begin Your{' '}
            <span className="text-gradient">Transformation?</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Take the first step towards your goals. Our team is here to guide you 
            through every aspect of your surgical journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="card-luxury p-8">
            <h3 className="text-2xl font-heading font-semibold mb-6">
              Schedule Your Consultation
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <Input placeholder="Enter your first name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <Input placeholder="Enter your last name" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input type="email" placeholder="your.email@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input type="tel" placeholder="+251-906-65-55-55" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Procedure of Interest</label>
                <select className="w-full h-12 px-3 rounded-lg border border-input bg-background">
                  <option>Select a procedure</option>
                  <option>Plastic & Reconstructive Surgery</option>
                  <option>Neurosurgery</option>
                  <option>Orthopedic Surgery</option>
                  <option>Hair Transplantation</option>
                  <option>Facial Injectables</option>
                  <option>Other/Consultation</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea 
                  placeholder="Tell us about your goals and any questions you have..."
                  rows={4}
                />
              </div>
              
              <Button variant="medical" size="lg" className="w-full">
                Send Consultation Request
              </Button>
            </form>
          </Card>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <Card key={index} className="card-luxury p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{item.title}</h4>
                    <p className="text-primary font-medium text-sm">{item.info}</p>
                    <p className="text-muted-foreground text-xs">{item.detail}</p>
                  </Card>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <Card className="card-luxury p-6">
              <h4 className="font-semibold mb-4">Our Location</h4>
              <div className="bg-accent/20 rounded-lg h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-muted-foreground">Interactive Map</p>
                  <p className="text-sm text-muted-foreground">Bole, Behind Dembel City Center</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <Card key={index} className="card-luxury p-6 text-center hover-lift group cursor-pointer">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-heading font-semibold mb-2">{action.title}</h4>
                <p className="text-muted-foreground text-sm mb-4">{action.description}</p>
                <Button variant={action.variant} size="sm" className="w-full">
                  {action.action}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;