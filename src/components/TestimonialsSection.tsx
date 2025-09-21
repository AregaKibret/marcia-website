import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Quote, ArrowRight } from 'lucide-react';
import googleMapLogo from '@/assets/logos/google-maps.png';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Michael Habte',
      location: 'Addis Ababa',
      procedure: 'Hair Transplant',
      rating: 5,
      text: "I had a hair transplant with Marcia and I'm on my 3rd week. So far the reception, customer service and professionalism is excellent. No delays and everything is going according to the plan. So far I'm very satisfied with all the treatments received.",
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/0BeA90tdTf0CUJttO'
    },
    {
      name: 'SIMBA 20 ',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: "Thank you Dr. Tewodros mesele from the bottom of my heart for the amazing care you gave me during my surgery. Your skill, kindness, and hard work have helped me so much, and I am very thankful for all you did. When I first came to you, I was nervous, but you made me feel safe. You explained everything about the surgery in a way I could understand and answered all my questions with patience... The surgery went well, and I know it's because of how good you are at your job...",
      image: googleMapLogo,
      reviewSource: 'Facebook',
      reviewUrl: 'https://share.google/NdOKW8umY6hmpW67x'
    },
    {
      name: 'Fasil A.',
      location: 'Addis Ababa',
      procedure: 'Hair Transplant',
      rating: 5,
      text: 'In this center the doctors and staff are kind, treatment also very hygienic. We are satisfied with the atmosphere of the clinic',
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/AckIdKdVTAdojCUJZ'
    },
    {
      name: 'Hanna Lemma',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: 'I had my surgery 7 months ago and I am satisfied with the result. Highly recommended.',
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/JnWV6SVEyhdlzScNU'
    },
    {
      name: 'Meron Tademe',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: 'በዚህ ሆስፒታል የተመለከትኩት በጣም ጥሩ የሆነ የህክምና አገልግሎት ስለምትሰጡ በዚሁ ቀጥሉ Best docters, best service ,fair price',
      image: googleMapLogo,
      reviewSource: 'Facebook',
      reviewUrl: 'https://share.google/J4JWesTafxhjdqRAJ'
    },
    {
      name: 'Abdulahi Mahamud',
      location: 'Addis Ababa',
      procedure: 'Orthopedic Surgery',
      rating: 5,
      text: 'I like the Orthopedic department; thank you',
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/Tk66ATWASNEb0No7d'
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-primary-50 to-white">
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
            <Card 
              key={index} 
              className="card-luxury p-8 hover-lift cursor-pointer group transition-all duration-300 hover:shadow-xl hover:border-primary/40"
              onClick={() => window.open(testimonial.reviewUrl, '_blank')}
            >
              {/* Quote Icon */}
              <div className="flex items-start justify-between mb-4">
                <Quote className="w-8 h-8 text-primary/40" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>

              {/* Review Source */}
              <div className="mb-3">
                <span className="text-[10px] sm:text-xs bg-primary/10 text-primary px-2 py-1 rounded-full border border-primary/20">
                  {testimonial.reviewSource}
                </span>
              </div>

              {/* Testimonial Text */}
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Divider */}
              <div className="h-px bg-accent/30 mb-6" />

              {/* Patient Info */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt="Review source" 
                    className="w-8 h-8"
                  />
                </div>
                <div className="flex-1">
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

              {/* Hover Text */}
              <div className="mt-4 text-right">
                <div className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to view original review →
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* See More Testimonials */}
        <div className="text-center mb-12">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => window.location.href = '/testimonials'}
            className="group border-primary/30 hover:border-primary/50"
          >
            View All Testimonials
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-accent/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Five star reviews</div>
              <div className="flex justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-luxury text-luxury" />
                ))}
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">80+</div>
              <div className="text-muted-foreground">Patient Reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">96%+</div>
              <div className="text-muted-foreground">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;