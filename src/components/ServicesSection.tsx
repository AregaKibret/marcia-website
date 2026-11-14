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
    <section id="services" className="section-padding bg-primary-50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
            Comprehensive{' '}
            <span className="text-gradient">Surgical Services</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From cosmetic enhancement to life-saving procedures, our expert team delivers 
            world-class surgical care across multiple specialties.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="card-luxury p-8 hover-lift group cursor-pointer transition-all duration-300 hover:shadow-lg"
                onClick={() => {
                  if (service.id) {
                    window.location.href = `/services#${service.id}`;
                  } else {
                    window.location.href = '/services';
                  }
                }}
              >
                {/* Service Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Service Title */}
                <h3 className="text-2xl font-heading font-semibold mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Procedures List */}
                <ul className="space-y-2 mb-6">
                  {service.procedures.slice(0, 3).map((procedure, procIndex) => (
                    <li key={procIndex} className="text-sm text-foreground/80 flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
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
                <div className="flex items-center text-primary font-medium group-hover:text-primary/80 transition-colors">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-luxury p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-heading font-semibold mb-4 text-primary">
              Not sure which service is right for you?
            </h3>
            <p className="text-lg mb-6 opacity-90 text-gray-500">
              Schedule a consultation with our specialists to discuss your goals and options.
            </p>
            <Button 
              variant="luxury" 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90"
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
    </section>
  );
};

export default ServicesSection;