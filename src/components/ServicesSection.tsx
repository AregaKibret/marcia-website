import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Brain, Bone, Heart, Scissors, Syringe, TestTube, AlertCircle, Activity } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      id: 'plastic-reconstructive',
      icon: Scissors,
      title: 'Plastic & Reconstructive Surgery',
      description: 'Expert cosmetic and reconstructive procedures to enhance your natural beauty and restore function.',
      procedures: ['Breast Augmentation', 'Rhinoplasty', 'Tummy Tuck', 'Facelift', 'Body Contouring'],
      color: 'from-primary to-primary-700'
    },
    {
      id: 'hair-transplantation',
      icon: Heart,
      title: 'Hair Transplantation',
      description: 'Natural-looking hair restoration using the latest FUE techniques.',
      procedures: ['FUE Hair Transplant', 'Beard Transplant', 'Eyebrow Restoration'],
      color: 'from-luxury to-primary'
    },
    {
      id: 'neurosurgery',
      icon: Brain,
      title: 'Neurosurgery',
      description: 'Advanced neurological procedures performed by highly specialized surgeons using cutting-edge technology.',
      procedures: ['Brain Tumor Surgery', 'Spine Surgery', 'Minimally Invasive Procedures'],
      color: 'from-medical-navy to-primary'
    },
    {
      id: 'orthopedic-surgery',
      icon: Bone,
      title: 'Orthopedic Surgery',
      description: 'Comprehensive bone and joint care to restore mobility and eliminate pain.',
      procedures: ['Joint Replacement', 'Sports Medicine', 'Trauma Surgery', 'Arthroscopy'],
      color: 'from-primary-700 to-medical-navy'
    },
    {
      id: 'physiotherapy',
      icon: Activity,
      title: 'Physiotherapy',
      description: 'Personalized rehabilitation to relieve pain, restore movement and help you recover after injury or surgery.',
      procedures: ['Post-Surgical Rehabilitation', 'Sports Injury Rehabilitation', 'Back & Neck Pain Treatment', 'Stroke & Neurological Rehabilitation', 'Joint Pain & Arthritis Care'],
      color: 'from-primary to-medical-navy'
    },
    {
      icon: Syringe,
      title: 'Facial Injectables',
      description: 'Non-surgical aesthetic treatments for facial rejuvenation and enhancement.',
      procedures: ['Botox', 'Dermal Fillers', 'PRP Therapy', 'Thread Lifts'],
      color: 'from-primary to-luxury'
    },
    {
      icon: AlertCircle,
      title: 'Emergency Services, Lab & Pharmacy',
      description: '24/7 emergency care with immediate access to our surgical specialists with full-service laboratory and pharmacy.',
      procedures: ['Trauma Surgery', 'Emergency Procedures', 'Critical Care', 'Urgent Consultations', 'Blood Testing', 'Pathology', 'Prescription Services', 'Health Screenings'],
      color: 'from-destructive to-primary'
    }
  ];

  return (
    <section id="services" className="section-padding bg-primary-50/50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="bg-blob w-96 h-96 bg-primary/10 top-[-10%] left-[-10%] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-80 h-80 bg-medical-gold/10 bottom-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-primary/20 text-primary font-medium font-heading tracking-wider text-sm mb-6">
            <Scissors className="w-4 h-4" />
            <span>Our Services</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
            Comprehensive{' '}
            <span className="gradient-text">Surgical Services</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From cosmetic enhancement to life-saving procedures, our expert team delivers 
            world-class surgical care across multiple specialties.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="glass-card p-8 group relative overflow-hidden hover-lift"
              >
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-primary/5 rounded-full" />
                
                {/* Service Icon */}
                <div className={`w-18 h-18 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-7 group-hover:scale-110 transition-transform duration-500 relative shadow-lg shadow-primary/20`}>
                  <IconComponent className="w-9 h-9 text-white drop-shadow-lg" />
                </div>

                {/* Service Title */}
                <h3 className="text-2xl font-heading font-semibold mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-muted-foreground mb-8 leading-relaxed line-clamp-3">
                  {service.description}
                </p>

                {/* Procedures List */}
                <ul className="space-y-3 mb-8">
                  {service.procedures.slice(0, 3).map((procedure, procIndex) => (
                    <li key={procIndex} className="flex items-center gap-3 text-sm text-foreground/80">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0"></div>
                      {procedure}
                    </li>
                  ))}
                  {service.procedures.length > 3 && (
                    <li className="text-sm text-primary font-medium">
                      +{service.procedures.length - 3} more procedures
                    </li>
                  )}
                </ul>

                {/* Learn More Link */}
                <div className="flex items-center gap-2 text-primary font-medium group-hover:text-primary/80 transition-colors">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-block">
            <div className="bg-gradient-to-r from-primary via-primary-700 to-medical-navy p-10 rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <h3 className="text-3xl font-heading font-bold mb-4 relative z-10">
                Not sure which service is right for you?
              </h3>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed relative z-10">
                Schedule a consultation with our specialists to discuss your goals and options.
              </p>
              <Button 
                variant="luxury" 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl magnetic"
                onClick={() => {
                  if (window.location.pathname === '/' || window.location.pathname === '') {
                    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/#consultation';
                  }
                }}
              >
                Schedule Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
