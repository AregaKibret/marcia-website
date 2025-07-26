import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Plastic & Reconstructive Surgery",
      description: "Comprehensive aesthetic and reconstructive procedures to enhance your natural beauty and restore function.",
      procedures: [
        "Rhinoplasty (Nose Surgery)",
        "Facelift & Neck Lift",
        "Breast Augmentation & Reduction",
        "Body Contouring & Liposuction",
        "Tummy Tuck (Abdominoplasty)",
        "Brazilian Butt Lift"
      ],
      features: [
        "Board-certified plastic surgeons",
        "3D imaging consultation",
        "Minimally invasive techniques",
        "Comprehensive aftercare"
      ]
    },
    {
      title: "Hair Transplantation",
      description: "Advanced hair restoration techniques for natural-looking results and renewed confidence.",
      procedures: [
        "FUE (Follicular Unit Extraction)",
        "FUT (Follicular Unit Transplantation)",
        "Beard & Eyebrow Transplants",
        "PRP Hair Therapy",
        "Scalp Micropigmentation"
      ],
      features: [
        "State-of-the-art technology",
        "Natural hairline design",
        "Minimal downtime",
        "Lifetime results"
      ]
    },
    {
      title: "Neurosurgery",
      description: "Expert neurological surgical care for complex brain and spine conditions.",
      procedures: [
        "Brain Tumor Surgery",
        "Spine Surgery",
        "Cerebrovascular Surgery",
        "Trauma Surgery",
        "Pediatric Neurosurgery"
      ],
      features: [
        "Advanced imaging technology",
        "Minimally invasive techniques",
        "Multidisciplinary team",
        "24/7 emergency care"
      ]
    },
    {
      title: "Orthopedic Surgery",
      description: "Comprehensive musculoskeletal care to restore mobility and improve quality of life.",
      procedures: [
        "Joint Replacement",
        "Sports Medicine",
        "Spine Surgery",
        "Trauma Surgery",
        "Arthroscopic Surgery"
      ],
      features: [
        "Robotic-assisted surgery",
        "Rapid recovery protocols",
        "Physical therapy integration",
        "Sports medicine expertise"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-24 bg-accent/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-heading font-bold text-foreground mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              World-class surgical care across multiple specialties, delivered with precision, compassion, and excellence.
            </p>
            <Button size="lg" onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
              Schedule Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container">
          <div className="grid gap-12">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8">
                  <CardHeader className="lg:border-r">
                    <CardTitle className="text-2xl mb-4">{service.title}</CardTitle>
                    <CardDescription className="text-base mb-6">
                      {service.description}
                    </CardDescription>
                    <div className="space-y-3">
                      <h4 className="font-semibold">Key Features:</h4>
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="mt-6 w-fit">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <h4 className="font-semibold mb-4">Procedures:</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {service.procedures.map((procedure, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                          <span>{procedure}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;