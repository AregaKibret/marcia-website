import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Brain, Bone, Heart, Scissors, Syringe, TestTube, AlertCircle } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Scissors,
      title: 'Plastic & Reconstructive Surgery',
      description: 'Expert cosmetic and reconstructive procedures to enhance your natural beauty and restore function.',
      procedures: ['Breast Augmentation', 'Rhinoplasty', 'Tummy Tuck', 'Facelift', 'Body Contouring'],
      color: 'from-primary to-primary-700'
    },
    {
      icon: Brain,
      title: 'Neurosurgery',
      description: 'Advanced neurological procedures performed by highly specialized surgeons using cutting-edge technology.',
      procedures: ['Brain Tumor Surgery', 'Spine Surgery', 'Minimally Invasive Procedures'],
      color: 'from-medical-navy to-primary'
    },
    {
      icon: Bone,
      title: 'Orthopedic Surgery',
      description: 'Comprehensive bone and joint care to restore mobility and eliminate pain.',
      procedures: ['Joint Replacement', 'Sports Medicine', 'Trauma Surgery', 'Arthroscopy'],
      color: 'from-primary-700 to-medical-navy'
    },
    {
      icon: Heart,
      title: 'Hair Transplantation',
      description: 'Natural-looking hair restoration using the latest FUE and FUT techniques.',
      procedures: ['FUE Hair Transplant', 'FUT Hair Transplant', 'Beard Transplant', 'Eyebrow Restoration'],
      color: 'from-luxury to-primary'
    },
    {
      icon: Syringe,
      title: 'Facial Injectables',
      description: 'Non-surgical aesthetic treatments for facial rejuvenation and enhancement.',
      procedures: ['Botox', 'Dermal Fillers', 'PRP Therapy', 'Thread Lifts'],
      color: 'from-primary to-luxury'
    },
    {
      icon: TestTube,
      title: 'Lab & Pharmacy',
      description: 'Full-service laboratory and pharmacy for comprehensive patient care.',
      procedures: ['Blood Testing', 'Pathology', 'Prescription Services', 'Health Screenings'],
      color: 'from-medical-teal to-primary-700'
    },
    {
      icon: AlertCircle,
      title: 'Emergency Services',
      description: '24/7 emergency care with immediate access to our surgical specialists.',
      procedures: ['Trauma Surgery', 'Emergency Procedures', 'Critical Care', 'Urgent Consultations'],
      color: 'from-destructive to-primary'
    }
  ];

  return (
    <section id="services" className="section-padding bg-accent/5">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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
              <Card key={index} className="card-luxury p-8 hover-lift group cursor-pointer">
                {/* Service Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-heading font-semibold mb-4 group-hover:text-primary transition-colors">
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
                <Button variant="ghost" className="p-0 h-auto text-primary group/btn">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-luxury p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-heading font-semibold mb-4">
              Not sure which service is right for you?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Schedule a consultation with our specialists to discuss your goals and options.
            </p>
            <Button variant="luxury" size="lg" className="bg-white text-primary hover:bg-white/90">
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