import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Award, Users, Globe, Shield, Heart, Star } from 'lucide-react';
import facilityImage from '@/assets/lobby.jpg';
import operatingRoomImage from '@/assets/operating-room-2.jpg';

const AboutSection = () => {
  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Patient safety is our top priority with stringent protocols and world-class standards.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for perfection in every procedure, delivering exceptional results.'
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'Every patient receives personalized attention with empathy and understanding.'
    },
    {
      icon: Globe,
      title: 'International Standards',
      description: 'Our facility meets global healthcare standards with modern equipment and practices.'
    }
  ];

  const stats = [
    { number: '100,000+', label: 'Successful Procedures' },
    { number: '15+', label: 'Years of Excellence' },
    { number: '98%', label: 'Patient Satisfaction' },
    { number: '10,000+', label: 'International Patients' }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <div>
            <div className="inline-block mb-6">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                About Marcia Surgical Center
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Leading the Future of{' '}
              <span className="text-gradient">Surgical Excellence</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Marcia Surgical Center stands as Ethiopia's premier destination for world-class surgical care. 
              Located in the heart of Addis Ababa, we combine international expertise with local understanding 
              to deliver exceptional results.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our mission is simple: to provide every patient with the highest quality surgical care in a 
              safe, comfortable, and technologically advanced environment. We believe that everyone deserves 
              access to world-class medical care, regardless of their location.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="medical" 
                size="lg"
                onClick={() => window.location.href = '/our-story'}
              >
                Learn Our Story
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => {
                  if (window.location.pathname === '/' || window.location.pathname === '') {
                    document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/#team';
                  }
                }}
              >
                Meet Our Team
              </Button>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src={facilityImage}
                  alt="Marcia Surgical Center Facility"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg"
                />
                <div className="bg-gradient-luxury p-6 rounded-2xl text-white">
                  <div className="flex items-center space-x-3 mb-2">
                    <Star className="w-6 h-6 text-luxury-foreground" />
                    <span className="text-lg font-semibold text-luxury">5-Star Facility</span>
                  </div>
                  <p className="text-sm opacity-90 text-luxury">
                    State-of-the-art equipment and luxury amenities
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <img
                  src={operatingRoomImage}
                  alt="State-of-the-art Operating Room"
                  className="rounded-2xl w-full h-64 object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-heading font-semibold text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="card-luxury p-6 text-center hover-lift">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-heading font-semibold mb-3">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-primary rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-heading font-semibold mb-12 text-white">
            Our Track Record Speaks for Itself
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-4xl lg:text-5xl font-bold text-white">
                  {stat.number}
                </div>
                <div className="text-lg text-white/90">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;