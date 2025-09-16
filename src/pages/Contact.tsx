import { useRef, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { checkAndIncrementRateLimit, isHoneypotTriggered, isSubmissionTooFast } from '@/lib/antiBot';

const Contact = () => {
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

    const rate = checkAndIncrementRateLimit('contact-page-form', 3, 5 * 60 * 1000);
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
          title: "Message Sent Successfully",
          description: "We'll contact you immediately",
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

      {/* Contact Form & Map */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Book Your Consultation</CardTitle>
                <CardDescription>
                  Complete the form below and we'll contact you to answer your questions help you with your needs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      required 
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      placeholder="+251115579490"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="procedure">Procedure of Interest</Label>
                    <Select name="procedure" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a procedure" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rhinoplasty">Rhinoplasty</SelectItem>
                        <SelectItem value="facelift">Facelift</SelectItem>
                        <SelectItem value="breast-augmentation">Breast Augmentation</SelectItem>
                        <SelectItem value="liposuction">Liposuction</SelectItem>
                        <SelectItem value="hair-transplant">Hair Transplant</SelectItem>
                        <SelectItem value="orthopedic">Orthopedic Surgery</SelectItem>
                        <SelectItem value="neurosurgery">Neurosurgery</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>


                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Information</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      placeholder="Tell us about your goals and any questions you have..."
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Request Consultation'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Google Maps */}
              <Card>
                <CardHeader>
                  <CardTitle>Find Us</CardTitle>
                </CardHeader>
                <CardContent>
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
                  <Button variant="outline" size="sm" className="border-green-300 text-green-700 hover:bg-green-100">
                    Chat on WhatsApp
                  </Button>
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

export default Contact;