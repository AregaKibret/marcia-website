import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight } from 'lucide-react';

// Import real gallery images
import ayishaLipAugmentationBefore from '@/assets/gallery/ayisha-lip-before.jpg';
import ayishaLipAugmentationAfter from '@/assets/gallery/ayisha-lip-after.jpg';
import breastAugmentationBefore from '@/assets/gallery/breast-augmentation-before.jpg';
import breastAugmentationAfter from '@/assets/gallery/breast-augmentation-after.jpg';
import tummyTuckBefore from '@/assets/gallery/tummy-before.jpg';
import tummyTuckAfter from '@/assets/gallery/tummy-after.jpg';
import hairBefore from '@/assets/gallery/hair-before.jpg';
import hairAfter from '@/assets/gallery/hair-after.jpg';
import blepharoplastyBefore from '@/assets/gallery/bleph-before.jpg';
import blepharoplastyAfter from '@/assets/gallery/bleph-after.jpg';
import clubfootBefore from '@/assets/gallery/clubfoot-before.jpg';
import clubfootAfter from '@/assets/gallery/clubfoot-after.jpg';

const Gallery = () => {
  const galleryCategories = [
    {
      id: "all",
      name: "All Procedures",
      count: 6
    },
    {
      id: "facial",
      name: "Facial Procedures",
      count: 2
    },
    {
      id: "body",
      name: "Body Contouring",
      count: 1
    },
    {
      id: "hair",
      name: "Hair Transplant",
      count: 1
    },
    {
      id: "reconstructive",
      name: "Reconstructive",
      count: 2
    }
  ];

  const galleryItems = [
    {
      id: "facial-1",
      category: "facial",
      title: "Lip Augmentation",
      before: ayishaLipAugmentationBefore,
      after: ayishaLipAugmentationAfter,
      description: "Natural-looking lip augmentation with enhanced volume and definition."
    },
    {
      id: "facial-2",
      category: "facial",
      title: "Blepharoplasty Rejuvenation",
      before: blepharoplastyBefore,
      after: blepharoplastyAfter,
      description: "Enhanced eye appearance with minimal scarring and natural results."
    },
    {
      id: "body-1",
      category: "body",
      title: "Tummy Tuck Results",
      before: tummyTuckBefore,
      after: tummyTuckAfter,
      description: "Dramatic abdominal contouring and core strengthening for a flatter, more toned appearance."
    },
    {
      id: "hair-1",
      category: "hair",
      title: "Hair Restoration Success",
      before: hairBefore,
      after: hairAfter,
      description: "Natural hairline restoration using advanced FUE technique for permanent results."
    },
    {
      id: "reconstructive-1",
      category: "reconstructive",
      title: "Breast Augmentation",
      before: breastAugmentationBefore,
      after: breastAugmentationAfter,
      description: "Enhanced natural curves with proportional results and improved confidence."
    },
    {
      id: "reconstructive-2",
      category: "reconstructive",
      title: "Clubfoot Reconstruction",
      before: clubfootBefore,
      after: clubfootAfter,
      description: "Life-changing clubfoot reconstruction for children, restoring normal foot function."
    }
  ];

  const getGalleryItemsByCategory = (categoryId: string) => {
    if (categoryId === "all") {
      return galleryItems;
    }
    return galleryItems.filter(item => item.category === categoryId);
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
            <Button size="lg" onClick={() => {
              if (window.location.pathname === '/' || window.location.pathname === '') {
                // We're on the home page, scroll to consultation section
                document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                // We're on a different page, navigate to home page with consultation hash
                window.location.href = '/#consultation';
              }
            }}>
              Schedule Your Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24">
        <div className="container">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-12">
              {galleryCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-sm">
                  {category.name} ({category.count})
                </TabsTrigger>
              ))}
            </TabsList>

            {galleryCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {getGalleryItemsByCategory(category.id).map((item) => (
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

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;