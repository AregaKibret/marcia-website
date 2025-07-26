import { Card } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah M.',
      location: 'Addis Ababa',
      procedure: 'Breast Augmentation',
      rating: 5,
      text: 'The entire experience was beyond my expectations. Dr. Marcus and his team made me feel comfortable throughout the process. The results are absolutely beautiful and natural-looking.',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Ahmed K.',
      location: 'Dubai (Medical Tourist)',
      procedure: 'Hair Transplant',
      rating: 5,
      text: 'I traveled from Dubai specifically for this procedure. The quality of care and results exceeded what I could find elsewhere. The facility is world-class.',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Rebecca T.',
      location: 'Washington DC',
      procedure: 'Rhinoplasty',
      rating: 5,
      text: 'As an Ethiopian-American, I wanted to work with surgeons who understand my features. The results are perfect - enhanced but still authentically me.',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Michael H.',
      location: 'Addis Ababa',
      procedure: 'Orthopedic Surgery',
      rating: 5,
      text: 'After my knee replacement, I can finally enjoy life pain-free. The rehabilitation program was excellent and the staff supported me every step of the way.',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Fatima A.',
      location: 'London',
      procedure: 'Tummy Tuck',
      rating: 5,
      text: 'The combination of expert surgical skill and genuine care made this the best decision I ever made. Six months later, I feel more confident than ever.',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Daniel W.',
      location: 'Addis Ababa',
      procedure: 'Facial Rejuvenation',
      rating: 5,
      text: 'The non-surgical treatments gave me exactly the refresh I was looking for. Natural results that took years off my appearance without looking overdone.',
      image: '/api/placeholder/80/80'
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-accent/5">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
            What Our Patients{' '}
            <span className="text-gradient">Are Saying</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Don't just take our word for it. Hear from real patients who have experienced 
            the Marcia difference in surgical excellence and care.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="card-luxury p-8 hover-lift">
              {/* Quote Icon */}
              <div className="flex items-start justify-between mb-4">
                <Quote className="w-8 h-8 text-primary/30" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury text-luxury" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Patient Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </div>
                  <div className="text-xs text-primary font-medium">
                    {testimonial.procedure}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-muted-foreground">Average Rating</div>
              <div className="flex justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-luxury text-luxury" />
                ))}
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">250+</div>
              <div className="text-muted-foreground">Patient Reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;