import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, Phone, Mail } from 'lucide-react';

const ConsultationForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    // Add these to your formData before sending
    formData.append('from_name', 'Marcia Surgical Center Website');
    formData.append('subject', 'New Consultation Request'); 
    formData.append('replyto', formData.get('email')); 
    formData.append('access_key', '1d7193c6-2da6-454b-a94c-c01f0fe83b1d'); // Replace with your actual key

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

  return (
    <section id="consultation" className="py-24 bg-background">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
              Schedule Your Consultation
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Take the first step towards your transformation. Our expert surgeons will discuss your goals and recommend the best treatment plan for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Consultation Info */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    What to Expect
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold">45-60 Minute Consultation</h4>
                      <p className="text-sm text-muted-foreground">Comprehensive evaluation and treatment planning</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold">Personalized Approach</h4>
                      <p className="text-sm text-muted-foreground">Tailored treatment recommendations for your goals</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold">No Pressure Environment</h4>
                      <p className="text-sm text-muted-foreground">Take time to make an informed decision</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">Contact Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-primary" />
                      <span>+251-(906) 65-55-55</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-primary" />
                      <span>info@ethiosurgery.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Consultation Form */}
            <Card>
              <CardHeader>
                <CardTitle>Book Your Consultation</CardTitle>
                <CardDescription>
                  Complete the form below and we'll contact you to confirm your appointment.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input 
                        id="firstName" 
                        name="firstName" 
                        required 
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input 
                        id="lastName" 
                        name="lastName" 
                        required 
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      required 
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      required 
                      placeholder="+251-9XX-XXX-XXX"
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
                    <Label htmlFor="preferredDate">Preferred Date</Label>
                    <Input 
                      id="preferredDate" 
                      name="preferredDate" 
                      type="date" 
                    />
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
                    {isSubmitting ? 'Submitting...' : 'Request Consultation'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationForm;