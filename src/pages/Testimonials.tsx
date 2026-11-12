import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Michael Habte',
      location: 'Addis Ababa',
      procedure: 'Hair Transplant',
      rating: 5,
      text: "I had a hair transplant with Marcia and I'm on my 3rd week. So far the reception, customer service and professionalism is excellent. No delays and everything is going according to the plan. So far I'm very satisfied with all the treatments received.",
      before: 'I was looking for a reliable hair transplant center in Addis Ababa.',
      after: 'The process has been smooth and professional from day one.'
    },
    {
      name: 'SIMBA 20',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: "Thank you Dr. Tewodros mesele from the bottom of my heart for the amazing care you gave me during my surgery. Your skill, kindness, and hard work have helped me so much, and I am very thankful for all you did. When I first came to you, I was nervous, but you made me feel safe. You explained everything about the surgery in a way I could understand and answered all my questions with patience... The surgery went well, and I know it's because of how good you are at your job...",
      before: 'I was nervous about the surgery and had many questions.',
      after: 'The surgery went perfectly and I feel confident in my results.'
    },
    {
      name: 'Fasil A.',
      location: 'Addis Ababa',
      procedure: 'Hair Transplant',
      rating: 5,
      text: 'In this center the doctors and staff are kind, treatment also very hygienic. We are satisfied with the atmosphere of the clinic',
      before: 'I was looking for a clean and professional hair transplant center.',
      after: 'The hygienic environment and kind staff made the experience excellent.'
    },
    {
      name: 'Hanna Lemma',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: 'I had my surgery 7 months ago and I am satisfied with the result. Highly recommended.',
      before: 'I was researching plastic surgery options in Ethiopia.',
      after: 'Seven months later, I am completely satisfied with my results.'
    },
    {
      name: 'Meron Tademe',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: 'በዚህ ሆስፒታል የተመለከትኩት በጣም ጥሩ የሆነ የህክምና አገልግሎት ስለምትሰጡ በዚሁ ቀጥሉ Best docters, best service ,fair price',
      before: 'I was looking for quality medical care with fair pricing.',
      after: 'The best doctors, best service, and fair prices exceeded my expectations.'
    },
    {
      name: 'Abdulahi Mahamud',
      location: 'Addis Ababa',
      procedure: 'Orthopedic Surgery',
      rating: 5,
      text: 'I like the Orthopedic department; thank you',
      before: 'I needed orthopedic care and treatment.',
      after: 'The orthopedic department provided excellent care and service.'
    }
  ];

  const stats = [
    { number: '98%', label: 'Patient Satisfaction Rate' },
    { number: '100,000+', label: 'Successful Procedures' },
    { number: '50+', label: 'Countries Represented' },
    { number: '4.9', label: 'Average Rating' }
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
                Patient Stories
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Real Results <span className="text-secondary">|</span>  
              <span className="text-primary"> Real Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover how our patients' lives have been transformed through world-class surgical care. 
              Their stories inspire us to continue delivering exceptional results every day.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full">
                <CardContent className="p-8">
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-primary/20 absolute -top-2 -left-2" />
                    <p className="text-muted-foreground leading-relaxed italic pl-6">
                      "{testimonial.text}"
                    </p>
                  </div>

                  {/* Before/After */}
                  <div className="space-y-3 mb-6">
                    <div className="bg-red-50 border-l-4 border-red-200 p-3 rounded">
                      <p className="text-sm text-red-800">
                        <span className="font-semibold">Before:</span> {testimonial.before}
                      </p>
                    </div>
                    <div className="bg-green-50 border-l-4 border-green-200 p-3 rounded">
                      <p className="text-sm text-green-800">
                        <span className="font-semibold">After:</span> {testimonial.after}
                      </p>
                    </div>
                  </div>

                  {/* Patient Info */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.procedure}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h2 className="text-3xl font-heading font-bold mb-4">
              Ready to Start Your Transformation?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Join hundreds of satisfied patients who chose Marcia Surgical Center for their surgical needs.
            </p>
            <Button variant="secondary" size="lg" onClick={() => {
              if (window.location.pathname === '/' || window.location.pathname === '') {
                // We're on the home page, scroll to consultation section
                document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                // We're on a different page, navigate to home page with consultation hash
                window.location.href = '/#consultation';
              }
            }}>
              Schedule Your Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;