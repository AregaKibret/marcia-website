import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Shield, Users } from 'lucide-react';
import heroImage from '@/assets/hero-medical-team.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroImage})`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Top Badge */}
          <div className="inline-block mb-6">
            <span className="bg-luxury/20 backdrop-blur-sm text-luxury border border-luxury/30 px-6 py-2 rounded-full text-sm font-medium">
              Elite Surgical Excellence in Ethiopia
            </span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6">
            A Legacy of{' '}
            <span className="text-gradient bg-gradient-to-r from-luxury to-primary bg-clip-text text-transparent">
              Innovation
            </span>
            <br />
            A Reputation for{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-luxury bg-clip-text text-transparent">
              Excellence
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl lg:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Leading surgical center serving Addis Ababa, Ethiopia and the world. 
            International-standard surgical care with local expertise and compassion.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="luxury" size="xl" className="group">
              Book Your Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white hover:text-primary">
              View Our Gallery
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 h-16 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                <Award className="w-8 h-8 text-luxury" />
              </div>
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-gray-300">Successful Procedures</div>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 h-16 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                <Shield className="w-8 h-8 text-luxury" />
              </div>
              <div className="text-2xl font-bold">15+</div>
              <div className="text-sm text-gray-300">Years Experience</div>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 h-16 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                <Users className="w-8 h-8 text-luxury" />
              </div>
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm text-gray-300">Patient Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-gradient-to-b from-transparent via-white to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroSection;