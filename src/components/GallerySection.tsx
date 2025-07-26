import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ExternalLink } from 'lucide-react';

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
      title: 'Rhinoplasty Transformation',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      description: 'Natural-looking nose reshaping maintaining ethnic features'
    },
    {
      id: 2,
      category: 'breast',
      title: 'Breast Augmentation',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      description: 'Enhanced natural curves with proportional results'
    },
    {
      id: 3,
      category: 'body',
      title: 'Tummy Tuck Results',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      description: 'Dramatic abdominal contouring and core strengthening'
    },
    {
      id: 4,
      category: 'hair',
      title: 'Hair Restoration Success',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      description: 'Natural hairline restoration using FUE technique'
    },
    {
      id: 5,
      category: 'facial',
      title: 'Facelift Rejuvenation',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      description: 'Youthful appearance restoration with minimal scarring'
    },
    {
      id: 6,
      category: 'reconstructive',
      title: 'Reconstructive Success',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      description: 'Life-changing reconstructive procedure'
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
            <Button variant="medical" size="lg">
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