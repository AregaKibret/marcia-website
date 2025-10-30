import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Award, GraduationCap, MapPin } from 'lucide-react';
import doctorPortrait from '@/assets/doctor-portrait.jpg';
import drted from '@/assets/team/ted.jpg';
import drbirhanu from '@/assets/team/birhanu.png';
import drmelesse from '@/assets/team/melesse.jpg';
// import girma from '@/assets/team/girma.jpg';
import drhiwot from '@/assets/team/dr-hiwot.jpg';

import { title } from 'process';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Dr. Tewodros Messele',
      title: 'Plastic & Reconstructive Surgeon',
      specialties: ['reconstructive microsurgery', 'vascular surgery', 'Hand Surgery'],
      education: 'MD - Stanford University, UC San Francisco School of Medicine',
      experience: '30+ years',
      location: 'Board Certified - Ethiopia',
      image: drted,
      quote: 'Every patient deserves to feel confident and beautiful. My goal is to enhance your natural features while maintaining your unique identity.',
      credentials: ['American Board of Plastic Surgery', 'Ethiopian Medical Association', 'International Society of Aesthetic Plastic Surgery']
    },
    // {
    //   name: 'Dr. Girma Makonnen',
    //   title: 'Neurosurgeon',
    //   specialties: ['Neurosurgery', 'Brain Surgery', 'Spine Surgery', 'Neurointervention'],
    //   education: 'MD - Icahn School of Medicine at Mount Sinai, Residency - Ohio State Medical Center',
    //   experience: '20+ years',
    //   location: 'Board Certified - USA & Ethiopia',
    //   image: girma,
    //   quote: 'Precision in neurosurgery saves lives and restores hope. I am committed to bringing world-class neurosurgical care to Ethiopia.',
    //   credentials: ['American Board of Neurological Surgery', 'Ethiopian Medical Association', 'International Society of Neurosurgery']
    // },
    {
      name: 'Dr. Birhanu ayana',
      title: 'ortopedic surgeon',
      specialties: ['Pediatric Orthopedic Surgery', 'Spine Surgery', 'Minimally Invasive Procedures', 'Trauma'],
      education: 'Christian Medical College',
      experience: '12+ years',
      location: 'Board Certified - India & Ethiopia',
      image: drbirhanu,
      quote: 'Precision and compassion guide every procedure. I believe in treating not just the condition, but the whole person.',
      credentials: ['Royal College of Surgeons', 'Ethiopian Orthopedic Surgeons Society']
    },
    {
      name: 'Dr. Melesse Gardie',
      title: 'Orthopedic Surgeon',
      specialties: ['Joint Replacement', 'Sports Medicine', 'Arthroscope', 'Arthroplasty'],
      education: 'MD - University of Toronto, Fellowship - Hospital for Special Surgery',
      experience: '10+ years',
      location: 'Board Certified - Canada & Ethiopia',
      image: drmelesse,
      quote: 'Restoring mobility means restoring quality of life. I am committed to getting my patients back to what they love.',
      credentials: ['Canadian Orthopedic Association', 'Ethiopian Orthopedic Society', 'International Association of Orthopedic Surgeons']
    },
    {
      name: 'Dr. Hiwot Zelalem',
      title: 'Doctor of Physical Therapy',
      specialties: ['Physical Therapy', 'Sports Medicine', 'Post-Surgical Rehabilitation', 'Athletic Performance'],
      education: 'Doctor of Physical Therapy - Tikur Anbessa Specialized Hospital',
      experience: '10+ years',
      location: 'Board Certified - Ethiopia',
      image: drhiwot,
      quote: 'Movement is medicine. I help athletes and patients achieve their peak performance and optimal recovery.',
      credentials: ['Ethiopian Olympic Committee', 'World Taekwondo Federation', 'Ethiopian Physical Therapy Association']
    }
  ];

  return (
    <section id="team" className="section-padding bg-accent/5">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
            Meet Our{' '}
            <span className="text-gradient">Expert Team</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our internationally trained surgeons bring world-class expertise and 
            compassionate care to every patient interaction.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <Card key={index} className="card-luxury overflow-hidden hover-lift group">
              {/* Doctor Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-heading font-semibold mb-1">
                    {member.name}
                  </h3>
                  <p className="text-luxury font-medium">
                    {member.title}
                  </p>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-6 space-y-4">
                {/* Quote */}
                <p className="text-muted-foreground italic leading-relaxed text-sm">
                  "{member.quote}"
                </p>

                {/* Specialties */}
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-primary">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty, specIndex) => (
                      <span
                        key={specIndex}
                        className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Education & Experience */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <GraduationCap className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{member.education}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Award className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{member.experience}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{member.location}</span>
                  </div>
                </div>

                {/* View Profile Button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full group/btn"
                  onClick={() => {
                    const memberId = member.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
                    window.location.href = `/team/${memberId}`;
                  }}
                >
                  View Full Profile
                  <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Team CTA */}
        <div className="bg-gradient-luxury rounded-3xl p-8 text-primary text-center">
          <h3 className="text-2xl font-heading font-semibold mb-4">
            Schedule a Consultation
          </h3>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Meet with our specialists to discuss your goals and learn about the best 
            treatment options for your unique needs.
          </p>
          <div className="flex justify-center">
            <Button 
              variant="luxury" 
              size="lg" 
              className="bg-primary text-white hover:bg-primary/90"
              onClick={() => {
                if (window.location.pathname === '/' || window.location.pathname === '') {
                  document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.href = '/#consultation';
                }
              }}
            >
              Book Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;