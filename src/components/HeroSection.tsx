import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Sparkles, Users } from 'lucide-react';
import heroImage from '@/assets/surgery.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--medical-navy)/0.9)] via-[hsl(var(--medical-navy)/0.6)] to-transparent" />

      {/* Background Blobs */}
      <div className="bg-blob w-96 h-96 bg-primary/20 top-[-10%] left-[-10%] animate-blob" />
      <div className="bg-blob w-80 h-80 bg-medical-gold/20 bottom-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      {/* Content */}
      <div className="relative z-10 container px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium font-heading tracking-wider uppercase mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <Shield className="w-4 h-4" />
            <span>Internationally Accredited</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl lg:text-8xl font-heading font-bold mb-8 leading-tight text-white animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            World-Class Surgical Care
            <br />
            <span className="gradient-text italic">in Addis Ababa</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl mb-12 text-white/90 max-w-2xl mx-auto leading-relaxed font-light animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Leading surgical center offering cosmetic, reconstructive, neurosurgical, 
            and orthopedic procedures with international standards and compassionate care.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              variant="hero" 
              size="xl" 
              className="border-white/20 text-white hover:bg-white hover:text-primary shadow-lg hover:shadow-xl magnetic group"
              onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Schedule Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm glass-card group"
              onClick={() => window.location.href = '/gallery'}
            >
              <Sparkles className="w-5 h-5" />
              View Gallery
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-8 lg:gap-12 px-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center gap-3 text-white/90">
              <Users className="w-5 h-5 text-white" />
              <div>
                <div className="font-semibold text-lg">100,000+</div>
                <div className="text-xs text-white/70 uppercase tracking-wider">Patients Treated</div>
              </div>
            </div>
            <div className="w-px h-8 bg-white/30" />
            <div className="flex items-center gap-3 text-white/90">
              <Shield className="w-5 h-5 text-white" />
              <div>
                <div className="font-semibold text-lg">98%</div>
                <div className="text-xs text-white/70 uppercase tracking-wider">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-[bounce_2s_infinite]">
        <div className="w-1 h-16 bg-gradient-to-b from-white via-white/50 to-transparent rounded-full" />
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-white" />
      </div>
    </section>
  );
};

export default HeroSection;
