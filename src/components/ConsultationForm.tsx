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

    if (!email && !phone) {
      toast({
        title: "Contact Information Required",
        description: "Please provide either an email address or phone number.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!accessKey) {
      toast({
        title: "Configuration Error",
        description: "Missing Web3Forms access key. Please set VITE_WEB3FORMS_ACCESS_KEY.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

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
    <section id="consultation" className="py-24 bg-background relative overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-primary/10 top-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-80 h-80 bg-medical-gold/10 bottom-[-10%] left-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-primary/20 text-primary font-medium font-heading tracking-wider text-sm mb-6">
              <Calendar className="w-4 h-4" />
              <span>Book Your Appointment</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Schedule Your{' '}
              <span className="gradient-text">Consultation</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Take the first step towards your transformation. Our expert surgeons will discuss your goals and recommend the best treatment plan for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Consultation Info */}
            <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Card className="glass-card p-8 border border-white/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    What to Expect
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">45-60 Minute Consultation</h4>
                      <p className="text-sm text-muted-foreground">Comprehensive evaluation and treatment planning</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Personalized Approach</h4>
                      <p className="text-sm text-muted-foreground">Tailored treatment recommendations for your goals</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">No Pressure Environment</h4>
                      <p className="text-sm text-muted-foreground">Take time to make an informed decision</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card p-8 border border-white/50">
                <CardContent className="pt-0 pb-8">
                  <h3 className="font-semibold mb-4 text-foreground">Contact Information</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">+251115579490</div>
                        <div className="text-xs text-muted-foreground">24/7 Emergency Line</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">info@ethiosurgery.com</div>
                        <div className="text-xs text-muted-foreground">Consultation Inquiries</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Consultation Form */}
            <Card className="glass-card p-8 border border-white/50 shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader>
                <CardTitle>Book Your Consultation</CardTitle>
                <CardDescription>
                  Complete the form below and we'll contact you to confirm your appointment.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-medium text-foreground text-sm">Full Name</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      required 
                      placeholder="John Doe"
                      className="glass-card border-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-medium text-foreground text-sm">Email</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="john@example.com"
                      className="glass-card border-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-medium text-foreground text-sm">Phone Number</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      placeholder="+251115579490"
                      className="glass-card border-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="procedure" className="font-medium text-foreground text-sm">Procedure of Interest</Label>
                    <Select name="procedure" required>
                      <SelectTrigger className="glass-card border-white/40">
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
                    <Label htmlFor="message" className="font-medium text-foreground text-sm">Additional Information</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      placeholder="Tell us about your goals and any questions you have..."
                      rows={4}
                      className="glass-card border-white/40"
                    />
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <Label htmlFor="botcheck">Do not fill this field</Label>
                    <Input id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off" placeholder="Do not fill" />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full shadow-lg hover:shadow-xl magnetic"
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
