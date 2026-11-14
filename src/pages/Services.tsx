import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Phone, MessageCircle } from 'lucide-react';

const Services = () => {
  // Handle hash navigation to scroll to specific service
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  const services = [
    {
      id: "plastic-reconstructive",
      title: "Plastic & Reconstructive Surgery",
      description: "Comprehensive aesthetic and reconstructive procedures to enhance your natural beauty and restore function.",
      detailedDescription: "Our plastic and reconstructive surgery department combines artistic vision with surgical precision to deliver exceptional results. Whether you're seeking cosmetic enhancement or need reconstructive surgery following trauma or illness, our board-certified surgeons provide personalized care using the latest techniques and technology.",
      procedures: [
        "Rhinoplasty (Nose Surgery)",
        "Facelift & Neck Lift",
        "Breast Augmentation & Reduction",
        "Body Contouring & Liposuction",
        "Tummy Tuck (Abdominoplasty)",
        "Brazilian Butt Lift",
        "Blepharoplasty (Eyelid Surgery)",
        "Otoplasty (Ear Surgery)",
        "Scar Revision",
        "Burn Reconstruction"
      ],
      features: [
        "Board-certified plastic surgeons",
        "3D imaging consultation",
        "Minimally invasive techniques",
        "Comprehensive aftercare",
        "Custom treatment plans",
        "Advanced anesthesia protocols"
      ],
      benefits: [
        "Enhanced self-confidence and body image",
        "Improved physical function and comfort",
        "Natural-looking, long-lasting results",
        "Minimal scarring with advanced techniques",
        "Comprehensive pre and post-operative care"
      ],
      recovery: "Recovery times vary by procedure, typically ranging from 1-2 weeks for minor procedures to 4-6 weeks for major surgeries. Our team provides detailed recovery instructions and ongoing support throughout your healing process."
    },
    {
      id: "hair-transplantation",
      title: "Hair Transplantation",
      description: "Advanced hair restoration techniques for natural-looking results and renewed confidence.",
      detailedDescription: "Hair loss can significantly impact self-esteem and confidence. Our hair transplantation specialists use state-of-the-art FUE techniques to restore your natural hairline and density. With over 7 years of experience, we've helped thousands of patients regain their confidence through natural-looking hair restoration.",
      procedures: [
        "FUE (Follicular Unit Extraction)",
        "Beard & Eyebrow Transplants",
        "PRP Hair Therapy",
        "Hairline Design & Restoration",
        "Crown Area Restoration",
        "Temple Point Restoration"
      ],
      features: [
        "State-of-the-art technology",
        "Natural hairline design",
        "Minimal downtime",
        "Lifetime results",
        "Advanced graft preservation",
        "Custom hairline planning"
      ],
      benefits: [
        "Permanent, natural-looking results",
        "No visible scarring with FUE technique",
        "Quick recovery and minimal downtime",
        "Customized hairline design",
        "Long-term hair growth and density"
      ],
      recovery: "Most patients can return to work within 3-5 days. Initial hair growth begins at 3-4 months, with full results visible at 12-18 months. Our team provides detailed aftercare instructions and follow-up appointments."
    },
    {
      id: "neurosurgery",
      title: "Neurosurgery",
      description: "Expert neurological surgical care for complex brain and spine conditions.",
      detailedDescription: "Our neurosurgery department provides advanced surgical treatment for complex brain, spine, and nervous system conditions. Led by internationally trained neurosurgeons, we offer cutting-edge procedures using the latest technology including minimally invasive techniques.",
      procedures: [
        "Brain Tumor Surgery",
        "Spine Surgery",
        "Cerebrovascular Surgery",
        "Trauma Surgery",
        "Pediatric Neurosurgery",
        "Functional Neurosurgery",
        "Peripheral Nerve Surgery",
        "Skull Base Surgery"
      ],
      features: [
        "Advanced imaging technology",
        "Multidisciplinary team",
      ],
      benefits: [
        "Reduced recovery time with minimally invasive techniques",
        "Comprehensive multidisciplinary care",
        "Advanced pain management protocols",
        "Specialized rehabilitation programs"
      ],
      recovery: "Recovery varies significantly based on the procedure and patient condition. Our team provides comprehensive rehabilitation support and works closely with physical therapists and other specialists to ensure optimal recovery outcomes."
    },
    {
      id: "orthopedic-surgery",
      title: "Orthopedic Surgery",
      description: "Comprehensive musculoskeletal care to restore mobility and improve quality of life.",
      detailedDescription: "Our orthopedic surgery team specializes in treating injuries and conditions affecting the musculoskeletal system. From sports injuries to joint replacement, we provide comprehensive care using the latest surgical techniques and rehabilitation protocols to help patients return to their active lifestyles.",
      procedures: [
        "Joint Replacement (Hip, Knee, Shoulder)",
        "Sports Medicine",
        "Spine Surgery",
        "Trauma Surgery",
        "Arthroscopic Surgery",
        "Hand & Wrist Surgery",
        "Foot & Ankle Surgery",
        "Pediatric Orthopedics"
      ],
      features: [
        "Rapid recovery protocols",
        "Physical therapy integration",
        "Sports medicine expertise",
        "Advanced imaging and diagnostics",
        "Custom implant technology"
      ],
      benefits: [
        "Restored mobility and function",
        "Reduced pain and improved quality of life",
        "Faster recovery with modern techniques",
        "Comprehensive rehabilitation support",
        "Long-term joint preservation"
      ],
      recovery: "Recovery protocols are tailored to each procedure and patient. Most joint replacement patients begin physical therapy within 24 hours and can return to normal activities within 6-12 weeks. Our integrated approach ensures optimal outcomes."
    },
    {
      id: "physiotherapy",
      title: "Physiotherapy",
      description: "Personalized rehabilitation to relieve pain, restore movement and help you recover after injury or surgery.",
      detailedDescription: "Our physiotherapy department helps patients move better, feel less pain and get back to the activities they value. Every program starts with a thorough assessment of your condition, movement and goals, followed by a personalized treatment plan. Because our physiotherapists work closely with our orthopedic and neurosurgery teams, patients recovering from surgery receive coordinated care from the operating room through to full recovery.",
      procedures: [
        "Post-Surgical Rehabilitation (Orthopedic & Spine)",
        "Sports Injury Rehabilitation",
        "Back & Neck Pain Treatment",
        "Joint Pain & Arthritis Management",
        "Stroke & Neurological Rehabilitation",
        "Manual Therapy & Joint Mobilization",
        "Therapeutic Exercise Programs",
        "Electrotherapy (TENS) & Therapeutic Ultrasound",
        "Posture & Gait Correction",
        "Pediatric Physiotherapy"
      ],
      features: [
        "Full assessment before treatment begins",
        "Personalized treatment plans",
        "Close coordination with our surgeons",
        "One-to-one treatment sessions",
        "Home exercise programs",
        "Progress reviewed at every visit"
      ],
      benefits: [
        "Less pain and stiffness",
        "Restored strength, mobility and balance",
        "A safer, faster return to work, sport and daily life",
        "Lower risk of re-injury",
        "Can help avoid or delay surgery for some conditions"
      ],
      recovery: "The length of a program depends on your condition and goals. Many patients attend two to three sessions a week for several weeks, and each session usually lasts 45 to 60 minutes. Your physiotherapist reviews your progress regularly, adjusts the plan as you improve and gives you exercises to continue at home."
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
            <Button size="lg" 
            onClick={() => {
              if (window.location.pathname === '/' || window.location.pathname === '') {
                // We're on the home page, scroll to consultation section
                document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                // We're on a different page, navigate to home page with consultation hash
                window.location.href = '/#consultation';
              }
            }}>
              Schedule Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} id={service.id} className="scroll-mt-24">
                <Card className="overflow-hidden">
                  <div className="p-8">
                    {/* Service Header */}
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-heading font-bold mb-4">{service.title}</h2>
                      <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        {service.detailedDescription}
                      </p>
                    </div>

                    {/* Service Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-8">
                      {/* Left Column - Features & Benefits */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                          <div className="space-y-3">
                            {service.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                <span className="text-sm">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold mb-4">Benefits</h3>
                          <div className="space-y-3">
                            {service.benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                <span className="text-sm">{benefit}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold mb-4">Recovery Information</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {service.recovery}
                          </p>
                        </div>
                      </div>

                      {/* Right Column - Procedures */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Available Procedures</h3>
                        <div className="space-y-2">
                          {service.procedures.map((procedure, idx) => (
                            <div key={idx} className="flex items-center gap-3 py-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                              <span className="text-sm text-foreground">{procedure}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hair Transplant Special Contact */}
      <section className="py-16 bg-primary/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold mb-6">
              Specialized Hair Transplant Consultation
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              For hair transplant inquiries and specialized consultations, contact our hair restoration specialists directly.
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <Card className="p-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold">Hair Transplant Line</h4>
                </div>
                <p className="text-2xl font-bold text-primary mb-2">+251906655555</p>
                <p className="text-sm text-muted-foreground">Direct line for hair restoration consultations</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold">WhatsApp Consultation</h4>
                </div>
                <p className="text-2xl font-bold text-primary mb-2">+251930109751</p>
                <p className="text-sm text-muted-foreground">Quick questions and photo consultations</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;