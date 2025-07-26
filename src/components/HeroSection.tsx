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
          {/* Main Headline */}
          <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
            A legacy of innovation.
            <br />
            A reputation for excellence.
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl lg:text-2xl mb-12 text-gray-200 max-w-2xl mx-auto leading-relaxed font-light">
            A leading surgical center serving Addis Ababa, Ethiopia and the world over.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              variant="outline" 
              size="xl" 
              className="border-white/40 text-white hover:bg-white hover:text-primary bg-white/10 backdrop-blur-sm"
              onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Schedule Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="border-white/40 text-white hover:bg-white hover:text-primary bg-white/10 backdrop-blur-sm"
              onClick={() => window.location.href = '/gallery'}
            >
              View Gallery
              <ArrowRight className="w-5 h-5" />
            </Button>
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