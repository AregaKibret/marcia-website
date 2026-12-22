import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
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

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<{ beforeImage: string; afterImage: string; title: string; description: string } | null>(null);

  const categories = [
    { id: 'all', label: 'All Procedures' },
    { id: 'facial', label: 'Facial' },
    { id: 'body', label: 'Body Contouring' },
    { id: 'breast', label: 'Breast Surgery' },
    { id: 'hair', label: 'Hair Transplant' },
    { id: 'reconstructive', label: 'Reconstructive' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'facial',
      title: 'Lip Augmentation',
      beforeImage: ayishaLipAugmentationBefore,
      afterImage: ayishaLipAugmentationAfter,
      description: 'Natural-looking lip augmentation'
    },
    {
      id: 2,
      category: 'breast',
      title: 'Breast Augmentation',
      beforeImage: breastAugmentationBefore,
      afterImage: breastAugmentationAfter,
      description: 'Enhanced natural curves with proportional results'
    },
    {
      id: 3,
      category: 'body',
      title: 'Tummy Tuck Results',
      beforeImage: tummyTuckBefore,
      afterImage: tummyTuckAfter,
      description: 'Dramatic abdominal contouring and core strengthening'
    },
    {
      id: 4,
      category: 'hair',
      title: 'Hair Restoration Success',
      beforeImage: hairBefore,
      afterImage: hairAfter,
      description: 'Natural hairline restoration using FUE technique'
    },
    {
      id: 5,
      category: 'blepharoplasty',
      title: 'Blepharoplasty Rejuvenation',
      beforeImage: blepharoplastyBefore,
      afterImage: blepharoplastyAfter,
      description: 'Enhanced eye appearance with minimal scarring'
    },
    {
      id: 6,
      category: 'clubfoot',
      title: 'Clubfoot Reconstruction',
      beforeImage: clubfootBefore,
      afterImage: clubfootAfter,
      description: 'Life-changing clubfoot reconstruction for children'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (item: typeof galleryItems[0]) => {
    setCurrentItem({
      beforeImage: item.beforeImage,
      afterImage: item.afterImage,
      title: item.title,
      description: item.description
    });
    setIsLightboxOpen(true);
  };

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-primary/10 top-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-80 h-80 bg-medical-gold/10 bottom-[-10%] left-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-primary/20 text-primary font-medium font-heading tracking-wider text-sm mb-6">
            <ExternalLink className="w-4 h-4" />
            <span>Before & After Gallery</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
            Before & After{' '}
            <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            See the transformative results achieved by our skilled surgical team. Each image represents a unique patient journey and outcome.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'medical' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className="rounded-full px-6 py-2.5 shadow-sm hover:shadow-md"
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredItems.map((item) => (
            <Card 
              key={item.id} 
              className="glass-card overflow-hidden hover-lift border border-white/50 cursor-pointer group"
              onClick={() => openLightbox(item)}
            >
              <div className="relative h-72 bg-white/20 overflow-hidden group-hover:bg-white/30 transition-colors">
                <div className="grid grid-cols-2 h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.beforeImage}
                      alt="Before"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2 bg-black/80 text-white px-3 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm shadow-lg">
                      Before
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={item.afterImage}
                      alt="After"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg">
                      After
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink className="w-10 h-10 text-white bg-white/20 rounded-full backdrop-blur-sm hover:bg-white/30 transition-all" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-heading font-semibold mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block">
            <div className="glass-card p-10 rounded-3xl border border-white/40 shadow-xl">
              <h3 className="text-2xl font-heading font-semibold mb-4">
                See More Transformations
              </h3>
              <p className="text-muted-foreground mb-6">
                Explore our complete gallery with detailed case studies and patient stories.
              </p>
              <Button 
                variant="medical" 
                size="lg"
                className="shadow-lg hover:shadow-xl magnetic"
                onClick={() => window.location.href = '/gallery'}
              >
                View Complete Gallery
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && currentItem && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setIsLightboxOpen(false)}>
          <div className="relative w-full max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl shadow-2xl border border-white/10" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur text-white hover:bg-white/20 transition-all flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-full flex items-center justify-center p-8">
              <div className="grid grid-cols-2 gap-4 w-full max-w-xl">
                <div className="relative overflow-hidden rounded-2xl shadow-xl border border-white/10">
                  <img
                    src={currentItem.beforeImage}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm shadow-lg">
                    Before
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl shadow-xl border border-white/10">
                  <img
                    src={currentItem.afterImage}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                    After
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                  {currentItem.title}
                </h3>
                <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto">
                  {currentItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
