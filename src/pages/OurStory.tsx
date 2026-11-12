import Navigation  from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Heart, Award, Users, Globe, Shield, Star, Calendar } from 'lucide-react';
import facilityImage from '@/assets/lobby.jpg';
import operatingRoomImage from '@/assets/operating-room-2.jpg';
import heroMedicalTeam from '@/assets/hero-medical-team.jpg';

const OurStory = () => {
  const milestones = [
    {
      year: '2008',
      title: 'Foundation',
      description: 'Marcia Surgical Center was established with a vision to bring world-class surgical care to Ethiopia.',
      icon: Heart
    },
    {
      year: '2012',
      title: 'International Recognition',
      description: 'Achieved international accreditation and began attracting patients from across Africa.',
      icon: Globe
    },
    {
      year: '2018',
      title: 'Expansion',
      description: 'Expanded facilities and added state-of-the-art operating rooms and recovery suites.',
      icon: Award
    },
    {
      year: '2023',
      title: 'Excellence Award',
      description: 'Received the Excellence in Surgical Care Award for outstanding patient outcomes.',
      icon: Star
    }
  ];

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
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                Our Story
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
              The Journey of{' '}
              <span className="text-gradient">Excellence</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8">
              From humble beginnings to becoming Ethiopia's premier surgical center, 
              our story is one of dedication, innovation, and unwavering commitment to patient care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="medical" 
                size="lg"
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
        </div>
      </section>

      {/* Our Story Content */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Text Content */}
            <div>
              <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
                A Vision Born from{' '}
                <span className="text-gradient">Compassion</span>
              </h2>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Marcia Surgical Center was founded in 2008 with a simple yet powerful vision: to provide 
                world-class surgical care to the people of Ethiopia and beyond. Our founder, Dr. Tewodros Messele, 
                returned from his training at Stanford University and UC San Francisco with a dream to establish 
                a center of excellence that would rival the best surgical facilities worldwide.
              </p>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                What started as a small practice has grown into Ethiopia's most trusted surgical center, 
                serving patients from across Africa and beyond. Our commitment to excellence, safety, and 
                compassionate care has remained unchanged throughout our journey.
              </p>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Today, we stand as a testament to what is possible when dedication meets expertise, 
                and when patient care is placed above all else. Our story continues to unfold with 
                each life we touch and each transformation we help achieve.
              </p>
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
                      <Star className="w-6 h-6 text-luxury" />
                      <span className="font-semibold">5-Star Facility</span>
                    </div>
                    <p className="text-sm opacity-90">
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

          {/* Milestones Timeline */}
          <div className="mb-20">
            <h3 className="text-3xl font-heading font-semibold text-center mb-12">
              Our Journey Through the Years
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {milestones.map((milestone, index) => {
                const IconComponent = milestone.icon;
                return (
                  <Card key={index} className="card-luxury p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                    <h4 className="text-lg font-heading font-semibold mb-3">
                      {milestone.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </Card>
                );
              })}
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

      {/* CTA Section */}
      <section className="py-24 bg-accent/5">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-heading font-bold mb-6">
              Be Part of Our{' '}
              <span className="text-gradient">Continuing Story</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every patient who walks through our doors becomes part of our story. 
              Let us help you write the next chapter of your transformation journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="medical" 
                size="lg"
                onClick={() => {
                  if (window.location.pathname === '/' || window.location.pathname === '') {
                    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/#consultation';
                  }
                }}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Your Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('tel:+251115579490', '_self')}
              >
                <Users className="w-5 h-5 mr-2" />
                Call Us Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurStory;
