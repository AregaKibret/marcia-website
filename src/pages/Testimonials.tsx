import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'London, UK',
      procedure: 'Rhinoplasty',
      rating: 5,
      text: 'Dr. Marcia and her team exceeded all my expectations. The care I received was world-class, and the results are exactly what I hoped for. The facility is beautiful and the staff made me feel so comfortable throughout the entire process.',
      before: 'I was hesitant about traveling for surgery, but the team made everything seamless.',
      after: 'Six months later, I couldn\'t be happier with my decision and results.'
    },
    {
      name: 'Ahmed Hassan',
      location: 'Dubai, UAE',
      procedure: 'Hair Transplant',
      rating: 5,
      text: 'Exceptional service from consultation to recovery. The natural-looking results speak for themselves. The team\'s expertise and attention to detail made all the difference.',
      before: 'I had lost confidence due to hair loss and tried many treatments.',
      after: 'Now I feel like myself again. The transformation has been life-changing.'
    },
    {
      name: 'Maria Santos',
      location: 'Addis Ababa, Ethiopia',
      procedure: 'Breast Augmentation',
      rating: 5,
      text: 'As a local patient, I can confidently say this is the best surgical facility in Ethiopia. The international standards of care combined with local understanding made this perfect for me.',
      before: 'I researched extensively and almost traveled abroad for surgery.',
      after: 'I\'m so glad I found Marcia Surgical Center right here at home.'
    },
    {
      name: 'David Williams',
      location: 'Toronto, Canada',
      procedure: 'Orthopedic Surgery',
      rating: 5,
      text: 'Dr. Bekele performed my knee replacement surgery with incredible skill. The recovery was smoother than expected, and I\'m back to playing tennis pain-free.',
      before: 'Chronic knee pain was affecting my quality of life significantly.',
      after: 'Three months post-surgery, I feel 20 years younger!'
    },
    {
      name: 'Lisa Chen',
      location: 'Singapore',
      procedure: 'Facelift',
      rating: 5,
      text: 'The comprehensive care and beautiful results made traveling to Ethiopia worth every mile. The team coordinated everything perfectly, from airport pickup to post-surgery care.',
      before: 'I wanted natural-looking results and was nervous about the procedure.',
      after: 'The results look so natural that people ask what skincare I use!'
    },
    {
      name: 'Fatima Al-Rashid',
      location: 'Khartoum, Sudan',
      procedure: 'Neurosurgery',
      rating: 5,
      text: 'Dr. Chen saved my life with his expertise in brain surgery. The precision and care shown throughout my treatment was extraordinary. I can\'t thank the team enough.',
      before: 'I was facing a complex brain tumor with limited options.',
      after: 'Six months later, I\'m cancer-free and back to my normal life.'
    }
  ];

  const stats = [
    { number: '98%', label: 'Patient Satisfaction Rate' },
    { number: '500+', label: 'Successful Procedures' },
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
              Real Results, <br />
              <span className="text-primary">Real Stories</span>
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
            <Button variant="secondary" size="lg">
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