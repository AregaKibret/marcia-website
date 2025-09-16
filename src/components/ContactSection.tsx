import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from 'lucide-react';
import { checkAndIncrementRateLimit, isHoneypotTriggered, isSubmissionTooFast } from '@/lib/antiBot';

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formStartRef = useRef<number>(Date.now());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    // Anti-bot checks
    if (isHoneypotTriggered(formData)) {
      toast({
        title: "Submission blocked",
        description: "Unexpected field content detected.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    const MIN_FILL_MS = 1500;
    if (isSubmissionTooFast(formStartRef.current, MIN_FILL_MS)) {
      toast({
        title: "Too fast",
        description: "Please take a moment to complete the form.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    const rate = checkAndIncrementRateLimit('contact-section-form', 3, 5 * 60 * 1000);
    if (!rate.allowed) {
      const seconds = Math.max(1, Math.ceil((rate.resetAtMs - Date.now()) / 1000));
      toast({
        title: "Rate limit reached",
        description: `Please try again in ${seconds} seconds.`,
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }
    // accessKey already defined above

    // Validate that at least one contact method is provided
    if (!email && !phone) {
      toast({
        title: "Contact Information Required",
        description: "Please provide either an email address or phone number.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Validate access key is configured
    if (!accessKey) {
      toast({
        title: "Configuration Error",
        description: "Missing Web3Forms access key. Please set VITE_WEB3FORMS_ACCESS_KEY.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Add these to your formData before sending
    formData.append('from_name', 'Marcia Surgical Center Website');
    formData.append('subject', 'New Consultation Request'); 
    formData.append('replyto', email || phone); 
    formData.append('access_key', accessKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Consultation Request Sent",
          description: "We'll contact you within 24 hours to confirm your appointment.",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
      info: '+251115579490',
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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input name="name" placeholder="Enter your full name" required />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input name="email" type="email" placeholder="your.email@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input name="phone" type="tel" placeholder="+251115579490" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Procedure of Interest</label>
                <select name="procedure" className="w-full h-12 px-3 rounded-lg border border-input bg-background" required>
                  <option value="">Select a procedure</option>
                  <option value="plastic-reconstructive">Plastic & Reconstructive Surgery</option>
                  <option value="neurosurgery">Neurosurgery</option>
                  <option value="orthopedic">Orthopedic Surgery</option>
                  <option value="hair-transplant">Hair Transplantation</option>
                  <option value="facial-injectables">Facial Injectables</option>
                  <option value="other">Other/Consultation</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea 
                  name="message"
                  placeholder="Tell us about your goals and any questions you have..."
                  rows={4}
                />
              </div>
              
              <Button type="submit" variant="medical" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Consultation Request'}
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

            {/* Google Maps */}
            <Card className="card-luxury p-6">
              <h4 className="font-semibold mb-4">Our Location</h4>
              <div className="rounded-lg overflow-hidden relative min-h-[300px]">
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
                <div className="map-fallback absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center" style={{ display: 'none' }}>
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">Bole, Behind Dembel City Center</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            const handleAction = () => {
              if (action.title === 'Book Appointment') {
                document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
              } else if (action.title === 'WhatsApp Chat') {
                window.open('https://wa.me/251930109751', '_blank');
              } else if (action.title === 'Emergency Line') {
                window.open('tel:+251115579490', '_self');
              }
            };
            
            return (
              <Card key={index} className="card-luxury p-6 text-center hover-lift group cursor-pointer">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-heading font-semibold mb-2">{action.title}</h4>
                <p className="text-muted-foreground text-sm mb-4">{action.description}</p>
                <Button variant={action.variant} size="sm" className="w-full" onClick={handleAction}>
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