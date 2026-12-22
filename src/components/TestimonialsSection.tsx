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
      reviewUrl: 'https://share.google/0BeA90tdTf0CUJttO',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'SIMBA 20 ',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: "Thank you Dr. Tewodros mesele from the bottom of my heart for the amazing care you gave me during my surgery. Your skill, kindness, and hard work have helped me so much, and I am very thankful for all you did. When I first came to you, I was nervous, but you made me feel safe. You explained everything about the surgery in a way I could understand and answered all my questions with patience... The surgery went well, and I know it's because of how good you are at your job...",
      image: googleMapLogo,
      reviewSource: 'Facebook',
      reviewUrl: 'https://share.google/NdOKW8umY6hmpW67x',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Fasil A.',
      location: 'Addis Ababa',
      procedure: 'Hair Transplant',
      rating: 5,
      text: 'In this center the doctors and staff are kind, treatment also very hygienic. We are satisfied with the atmosphere of the clinic',
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/AckIdKdVTAdojCUJZ',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Hanna Lemma',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: 'I had my surgery 7 months ago and I am satisfied with the result. Highly recommended.',
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/JnWV6SVEyhdlzScNU',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Meron Tademe',
      location: 'Addis Ababa',
      procedure: 'Plastic Surgery',
      rating: 5,
      text: 'በዚህ ሆስፒታል የተመለከትኩት በጣም ጥሩ የሆነ የህክምና አገልግሎት ስለምትሰጡ በዚሁ ቀጥሉ Best docters, best service ,fair price',
      image: googleMapLogo,
      reviewSource: 'Facebook',
      reviewUrl: 'https://share.google/J4JWesTafxhjdqRAJ',
      avatar: 'https://images.unsplash.com/photo-1524508365262-5ab7c2b449fd?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Abdulahi Mahamud',
      location: 'Addis Ababa',
      procedure: 'Orthopedic Surgery',
      rating: 5,
      text: 'I like the Orthopedic department; thank you',
      image: googleMapLogo,
      reviewSource: 'Google Maps',
      reviewUrl: 'https://share.google/Tk66ATWASNEb0No7d',
      avatar: 'https://images.unsplash.com/photo-1519085356772-7c14786f6285?w=400&h=400&fit=crop&crop=face'
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-primary-50/50 to-white relative overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-primary/10 top-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-80 h-80 bg-medical-gold/10 bottom-[-10%] left-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
            What Our Patients{' '}
            <span className="gradient-text">Are Saying</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Don't just take our word for it. Hear from real patients who have experienced 
            the Marcia difference in surgical excellence and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="glass-card p-8 hover-lift border border-white/40 group transition-all duration-300"
              onClick={() => window.open(testimonial.reviewUrl, '_blank')}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary drop-shadow-md">
                  <Quote className="w-5 h-5" />
                </div>
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400 drop-shadow-md" />
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <span className="text-[10px] uppercase tracking-wider text-primary/80 font-semibold px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  {testimonial.reviewSource}
                </span>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8 italic text-sm">
                "{testimonial.text}"
              </p>

              <div className="h-px bg-border/30 mb-6" />

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/40 shadow-lg">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </div>
                  <div className="text-[10px] text-primary font-bold uppercase tracking-wider mt-1">
                    {testimonial.procedure}
                  </div>
                </div>
              </div>

              <div className="mt-6 text-right">
                <div className="text-[10px] text-primary/60 uppercase tracking-wider font-semibold">
                  View Original Review
                  <ArrowRight className="w-3 h-3 inline-block ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mb-16">
          <Button 
            variant="outline" 
            size="lg"
            className="glass-card border-primary/30 hover:border-primary/50"
            onClick={() => window.location.href = '/testimonials'}
          >
            View All Testimonials
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="glass-card rounded-3xl p-10 border border-white/30 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2 font-mono">50+</div>
              <div className="text-muted-foreground text-sm font-medium">Five star reviews</div>
              <div className="flex justify-center mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <div className="border-l border-white/30 py-4">
              <div className="text-5xl font-bold text-primary mb-2 font-mono">80+</div>
              <div className="text-muted-foreground text-sm font-medium">Patient Reviews</div>
            </div>
            <div className="border-l border-white/30 py-4">
              <div className="text-5xl font-bold text-primary mb-2 font-mono">96%+</div>
              <div className="text-muted-foreground text-sm font-medium">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
