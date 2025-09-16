import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, Phone, Mail } from 'lucide-react';
import { checkAndIncrementRateLimit, isHoneypotTriggered, isSubmissionTooFast } from '@/lib/antiBot';

const ConsultationForm = () => {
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

    const rate = checkAndIncrementRateLimit('consultation-form', 3, 5 * 60 * 1000);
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
                      <span>+251115579490</span>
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

                  <div className="hidden" aria-hidden="true">
                    <Label htmlFor="botcheck">Do not fill this field</Label>
                    <Input id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off" placeholder="Do not fill" />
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