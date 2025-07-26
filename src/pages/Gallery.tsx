import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight } from 'lucide-react';

const Gallery = () => {
  const galleryCategories = [
    {
      id: "facial",
      name: "Facial Procedures",
      count: 15
    },
    {
      id: "body",
      name: "Body Contouring",
      count: 12
    },
    {
      id: "hair",
      name: "Hair Transplant",
      count: 8
    },
    {
      id: "reconstructive",
      name: "Reconstructive",
      count: 6
    }
  ];

  // Placeholder for before/after images
  const generatePlaceholderImages = (category: string, count: number) => {
    return Array.from({ length: count }, (_, i) => ({
      id: `${category}-${i + 1}`,
      before: `https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop&crop=face`,
      after: `https://images.unsplash.com/photo-1594824081314-f70b5b05aa3b?w=400&h=300&fit=crop&crop=face`,
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} Case ${i + 1}`,
      description: "Exceptional results achieved through expert surgical technique and personalized care."
    }));
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-24 bg-accent/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-heading font-bold text-foreground mb-6">
              Before & After Gallery
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              See the life-changing results our patients have achieved through expert surgical care and innovative techniques.
            </p>
            <Button size="lg" onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
              Schedule Your Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24">
        <div className="container">
          <Tabs defaultValue="facial" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              {galleryCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-sm">
                  {category.name} ({category.count})
                </TabsTrigger>
              ))}
            </TabsList>

            {galleryCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {generatePlaceholderImages(category.id, category.count).map((item) => (
                    <div key={item.id} className="space-y-4">
                      <div className="bg-card rounded-lg overflow-hidden shadow-sm">
                        <div className="grid grid-cols-2">
                          <div className="relative">
                            <img 
                              src={item.before} 
                              alt="Before" 
                              className="w-full h-48 object-cover"
                            />
                            <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                              BEFORE
                            </div>
                          </div>
                          <div className="relative">
                            <img 
                              src={item.after} 
                              alt="After" 
                              className="w-full h-48 object-cover"
                            />
                            <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                              AFTER
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* CTA Section */}
          <div className="text-center mt-16 p-8 bg-accent/5 rounded-lg">
            <h3 className="text-2xl font-heading font-bold mb-4">
              Ready to Begin Your Transformation?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Every journey starts with a consultation. Let our expert surgeons help you achieve the results you've been dreaming of.
            </p>
            <Button size="lg">
              Schedule Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;