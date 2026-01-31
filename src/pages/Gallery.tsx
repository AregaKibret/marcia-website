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

// Additional gallery images
import hair1Before from '@/assets/gallery/hair1-before.jpg';
import hair1After from '@/assets/gallery/hair1-after.jpg';
import hair2Before from '@/assets/gallery/hair2-before.jpg';
import hair2After from '@/assets/gallery/hair2-after.jpg';
import hair3Before from '@/assets/gallery/hair3-before.jpg';
import hair3After from '@/assets/gallery/hair3-after.jpg';
import hair4Before from '@/assets/gallery/hair4-before.jpg';
import hair4After from '@/assets/gallery/hair4-after.jpg';
import hair5Before from '@/assets/gallery/hair5-before.jpg';
import hair5After from '@/assets/gallery/hair5-after.jpg';
import eyeBlephBefore from '@/assets/gallery/eye-bleph-before.jpg';
import eyeBlephAfter from '@/assets/gallery/eye-bleph-after.jpg';
import eyeBleph2Before from '@/assets/gallery/eye-bleph2-before.jpg';
import eyeBleph2After from '@/assets/gallery/eye-bleph2-after.jpg';
import asianEyeLidBefore from '@/assets/gallery/asian-eye-lid-before.jpg';
import asianEyeLidAfter from '@/assets/gallery/asian-eye-lid-after.jpg';
import abdomenBefore from '@/assets/gallery/abdomen-before.jpg';
import abdomenAfter from '@/assets/gallery/abdomen-after.jpg';
import abdomenModerateBefore from '@/assets/gallery/abdomen-moderate-before.jpg';
import abdomenModerateAfter from '@/assets/gallery/abdomen-moderate-after.jpg';
import abdomenPlastyBefore from '@/assets/gallery/abdomen-plasty-before.jpg';
import abdomenPlastyAfter from '@/assets/gallery/abdomen-plasty-after.jpg';
import accident1Before from '@/assets/gallery/accident1-before.jpg';
import accident1After from '@/assets/gallery/accident1-after.jpg';
import accident2Before from '@/assets/gallery/accident2-before.jpg';
import accident2After from '@/assets/gallery/accident2-after.jpg';
const Gallery = () => {
  const galleryCategories = [
    {
      id: "all",
      name: "All Procedures",
      count: 18
    },
    {
      id: "facial",
      name: "Facial Procedures",
      count: 5
    },
    {
      id: "body",
      name: "Body Contouring",
      count: 4
    },
    {
      id: "hair",
      name: "Hair Transplant",
      count: 4
    },
    {
      id: "reconstructive",
      name: "Reconstructive",
      count: 5
    }
  ];

  const galleryItems = [
    // Facial Procedures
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
      id: "facial-3",
      category: "facial",
      title: "Advanced Eye Blepharoplasty",
      before: eyeBlephBefore,
      after: eyeBlephAfter,
      description: "Comprehensive eyelid surgery for improved vision and aesthetic enhancement."
    },
    {
      id: "facial-4",
      category: "facial",
      title: "Upper Blepharoplasty",
      before: eyeBleph2Before,
      after: eyeBleph2After,
      description: "Precise upper eyelid correction for a more youthful and alert appearance."
    },
    {
      id: "facial-5",
      category: "facial",
      title: "Asian Eyelid Surgery",
      before: asianEyeLidBefore,
      after: asianEyeLidAfter,
      description: "Specialized double eyelid creation for enhanced eye definition and symmetry."
    },
    
    // Body Contouring
    {
      id: "body-1",
      category: "body",
      title: "Tummy Tuck Results",
      before: tummyTuckBefore,
      after: tummyTuckAfter,
      description: "Dramatic abdominal contouring and core strengthening for a flatter, more toned appearance."
    },
    {
      id: "body-2",
      category: "body",
      title: "Abdominal Contouring",
      before: abdomenBefore,
      after: abdomenAfter,
      description: "Targeted abdominal sculpting for improved body proportions and confidence."
    },
    {
      id: "body-3",
      category: "body",
      title: "Moderate Abdominal Surgery",
      before: abdomenModerateBefore,
      after: abdomenModerateAfter,
      description: "Conservative abdominal enhancement with natural-looking results."
    },
    {
      id: "body-4",
      category: "body",
      title: "Advanced Abdominoplasty",
      before: abdomenPlastyBefore,
      after: abdomenPlastyAfter,
      description: "Comprehensive abdominal reconstruction with muscle repair and skin tightening."
    },
    
    // Hair Transplant
    {
      id: "hair-1",
      category: "hair",
      title: "Hair Restoration Success",
      before: hairBefore,
      after: hairAfter,
      description: "Natural hairline restoration using advanced FUE technique for permanent results."
    },
    {
      id: "hair-2",
      category: "hair",
      title: "FUE Hair Transplant",
      before: hair1Before,
      after: hair1After,
      description: "Follicular Unit Extraction for natural hairline restoration and density improvement."
    },
    {
      id: "hair-3",
      category: "hair",
      title: "Advanced Hair Restoration",
      before: hair2Before,
      after: hair2After,
      description: "Comprehensive hair transplant with precision placement for optimal coverage."
    },
    {
      id: "hair-4",
      category: "hair",
      title: "Premium Hair Transplant",
      before: hair3Before,
      after: hair3After,
      description: "High-density hair transplant for dramatic improvement in hair coverage and thickness."
    },
    {
      id: "hair-5",
      category: "hair",
      title: "Love Your Hair Again",
      before: hair4Before,
      after: hair4After,
      description: "one Year. 3,500 Grafts. Limitless Confidence."
    },
    {
      id: "hair-5",
      category: "hair",
      title: "Trusted by the stars, perfected for you.",
      before: hair5Before,
      after: hair5After,
      description: "The secret behind Our brand Ambassador Yigerem Degene's signature look."
    },
    
    // Reconstructive Surgery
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
    },
    {
      id: "reconstructive-3",
      category: "reconstructive",
      title: "Trauma Reconstruction",
      before: accident1Before,
      after: accident1After,
      description: "Complex trauma reconstruction restoring function and appearance after injury."
    },
    {
      id: "reconstructive-4",
      category: "reconstructive",
      title: "Advanced Trauma Surgery",
      before: accident2Before,
      after: accident2After,
      description: "Specialized reconstructive surgery for severe trauma with excellent functional outcomes."
    },
    {
      id: "reconstructive-5",
      category: "reconstructive",
      title: "Complex Reconstruction",
      before: accident2Before,
      after: accident2After,
      description: "Multi-stage reconstructive procedure for complex injuries with remarkable recovery."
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
      <section className="py-24 overflow-hidden relative">
        {/* Animated Background Layer */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(-45deg, #f0f7ff, #e6f0ff, #d1e4ff, #c2d9ff)',
            backgroundSize: '400% 400%',
            animation: 'gradient 15s ease infinite',
          }}
        />
        
        {/* Content Layer */}
        <div className="container relative z-10 mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl font-heading font-bold text-foreground mb-6">
              Before & After Gallery
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              See the life-changing results our patients have achieved through expert surgical care and innovative techniques.
            </p>
            <Button size="lg" onClick={() => {
              if (window.location.pathname === '/' || window.location.pathname === '') {
                document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.location.href = '/#consultation';
              }
            }}>
              Schedule Your Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* This block adds the animation instructions to the page */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}} />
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
                        <h4 className="font-semibold">{item.title}</h4>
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