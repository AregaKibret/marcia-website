import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Award, Users, Globe, Shield, Heart, Star } from 'lucide-react';
import facilityImage from '@/assets/lobby.jpg';
import operatingRoomImage from '@/assets/operating-room-2.jpg';

const AboutSection = () => {
  const [stats, setStats] = useState([
    { number: '0+', label: 'Successful Procedures' },
    { number: '0+', label: 'Years of Excellence' },
    { number: '0%', label: 'Patient Satisfaction' },
    { number: '0+', label: 'International Patients' }
  ]);

  useEffect(() => {
    const finalStats = [
      { number: '100,000+', label: 'Successful Procedures' },
      { number: '15+', label: 'Years of Excellence' },
      { number: '98%', label: 'Patient Satisfaction' },
      { number: '10,000+', label: 'International Patients' }
    ];
    const targets = [100000, 15, 98, 10000];
    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);

      setStats(finalStats.map((stat, i) => ({
        number: Math.floor(targets[i] * ease).toLocaleString() + (i === 2 ? '%' : '+'),
        label: stat.label
      })));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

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

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="bg-blob w-96 h-96 bg-primary/10 top-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-80 h-80 bg-medical-gold/10 bottom-[-10%] left-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text Content */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-primary/20 text-primary font-medium font-heading tracking-wider text-sm mb-6">
              <Star className="w-4 h-4" />
              <span>About Marcia Surgical Center</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Leading the Future of{' '}
              <span className="gradient-text">Surgical Excellence</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Marcia Surgical Center stands as Ethiopia's premier destination for world-class surgical care. 
              Located in the heart of Addis Ababa, we combine international expertise with local understanding 
              to deliver exceptional results.
            </p>

            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Our mission is simple: to provide every patient with the highest quality surgical care in a 
              safe, comfortable, and technologically advanced environment. We believe that everyone deserves 
              access to world-class medical care, regardless of their location.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                size="lg"
                className="shadow-lg hover:shadow-xl magnetic"
                onClick={() => window.location.href = '/our-story'}
              >
                Learn Our Story
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="glass-card border-white/50 hover:border-primary/50"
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
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="image-frame">
                  <img
                    src={facilityImage}
                    alt="Marcia Surgical Center Facility"
                    className="w-full h-64 object-cover shadow-xl transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="glass-card p-6 rounded-3xl">
                  <div className="flex items-center gap-3 mb-2">
                    <Star className="w-6 h-6 text-primary" />
                    <span className="font-semibold text-foreground">5-Star Facility</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    State-of-the-art equipment and luxury amenities
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <div className="image-frame">
                  <img
                    src={operatingRoomImage}
                    alt="State-of-the-art Operating Room"
                    className="w-full h-64 object-cover shadow-xl transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-heading font-semibold mb-6">
              Our Core Values
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every decision and every procedure at Marcia Surgical Center.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="glass-card p-6 text-center hover-lift border border-white/30">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-primary drop-shadow-md" />
                  </div>
                  <h4 className="text-lg font-heading font-semibold mb-3">
                    {value.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-700 to-medical-navy p-12 text-white">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/20 to-transparent" />
          <div className="relative z-10">
            <h3 className="text-3xl font-heading font-semibold mb-12 text-white text-center">
              Our Track Record Speaks for Itself
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className={`text-5xl lg:text-6xl font-bold text-white font-mono stat-counter`}>
                    {stat.number}
                  </div>
                  <div className="text-lg text-white/90 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
