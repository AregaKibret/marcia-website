import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ExternalLink } from 'lucide-react';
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

  return (
    <section id="gallery" className="section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
            Before & After{' '}
            <span className="text-gradient">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            See the transformative results achieved by our skilled surgical team. 
            Each image represents a unique patient journey and outcome.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'medical' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className="rounded-full"
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredItems.map((item) => (
            <Card key={item.id} className="card-luxury overflow-hidden hover-lift group cursor-pointer">
              {/* Before/After Images */}
              <div className="relative h-64 bg-gray-100">
                <div className="grid grid-cols-2 h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.beforeImage}
                      alt="Before"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                      Before
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={item.afterImage}
                      alt="After"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded text-xs font-medium">
                      After
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Content */}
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

        {/* View More CTA */}
        <div className="text-center">
          <div className="bg-accent/10 rounded-2xl p-8 border-2 border-dashed border-accent">
            <h3 className="text-2xl font-heading font-semibold mb-4">
              See More Transformations
            </h3>
            <p className="text-muted-foreground mb-6">
              Explore our complete gallery with detailed case studies and patient stories.
            </p>
            <Button 
              variant="medical" 
              size="lg"
              onClick={() => window.location.href = '/gallery'}
            >
              View Complete Gallery
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;