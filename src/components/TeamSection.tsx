import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Award, GraduationCap, MapPin } from 'lucide-react';
import drted from '@/assets/team/dr_tewodros.jpeg';
import drabeje from '@/assets/team/dr-abeje.jpg';
import drseyoum from '@/assets/team/dr_seyoum_antonios.png';
import girma from '@/assets/team/girma.jpg';
import drsurafel from '@/assets/team/dr_surafel_mulatu.jpg';
import drbirhanu from '@/assets/team/birhanu.png';
import drmelesse from '@/assets/team/melesse.jpg';
import drhiwot from '@/assets/team/dr_hiwot.png';

import { title } from 'process';

const highlightPrestigiousInstitutions = (education: string) => {
  const prestigiousInstitutions = [
    'Stanford University',
    'UC San Francisco School of Medicine',
    'University of Illinois Chicago',
    'Cedars-Sinai Medical Center',
    'University of Toronto',
    'Harvard Medical School',
    'Johns Hopkins',
    'Mayo Clinic',
    'Icahn School of Medicine at Mount Sinai',
    'Ohio State Medical Center',
    'Asan Medical Center',
    'Hawassa University'
  ];

  return prestigiousInstitutions.filter(institution =>
    education.toLowerCase().includes(institution.toLowerCase())
  );
};

const TeamSection = () => {
  const teamMembers = [
    {
      id: 'dr-tewodros-messele',
      name: 'Dr. Tewodros (Teddy) Messele',
      title: 'Plastic & Reconstructive Surgeon',
      specialties: ['Plastic & Reconstructive Surgery', 'Reconstructive Microsurgery', 'Hand Surgery', 'Wound Care', 'General Surgery', 'Vascular Surgery'],
      education: 'BA - Stanford University (1989), MD - UC San Francisco School of Medicine (1993)',
      experience: '30+ years',
      location: 'Board Certified - USA & Ethiopia',
      image: drted,
      credentials: ['American Board of Plastic Surgery', 'Cedars-Sinai Medical Center Alumni', 'ICON Clinic Founder', 'Marcia Surgical Center Founder']
    },
    {
      id: 'dr-abeje-birhanu',
      name: 'Dr. Abeje Birhanu',
      title: 'Plastic & Reconstructive Surgeon',
      specialties: ['Plastic Surgery', 'Reconstructive Microsurgery', 'Hand Surgery', 'AV Fistula Surgery'],
      education: 'MD - Hawassa University, Residency - Addis Ababa University, Fellowship - Asan Medical Center',
      experience: '14+ years',
      location: 'Board Certified - Ethiopia & South Korea',
      image: drabeje,
      credentials: ['Ethiopian Medical Association', 'Plastic & Reconstructive Surgery Society', 'Addis Ababa Kidney Failure Charity Organization']
    },
    {
      id: 'dr-girma-makonnen',
      name: 'Dr. Girma Makonnen',
      title: 'Neurosurgeon',
      specialties: ['Neurosurgery', 'Brain Surgery', 'Spine Surgery', 'Neurointervention'],
      education: 'MD - Icahn School of Medicine at Mount Sinai, Residency - Ohio State Medical Center',
      experience: '20+ years',
      location: 'Board Certified - USA & Ethiopia',
      image: girma,
      credentials: ['American Board of Neurological Surgery', 'Ethiopian Medical Association', 'International Society of Neurosurgery']
    },
    {
      id: 'dr-seyoum-antonios',
      name: 'Dr. Seyoum Antonios',
      title: 'General Surgeon & Medical Educator',
      specialties: ['General Surgery', 'Surgical Training', 'Community Health Education'],
      education: 'General Surgery Training - Ethiopia',
      experience: 'Extensive experience in surgical care and professional training',
      location: 'Marcia Surgical Center, Addis Ababa',
      image: drseyoum,
      credentials: ['Marcia Surgical Center', 'United for Life Ethiopia', 'Medical Education Programs']
    },
    {
      id: 'dr-surafel-mulatu',
      name: 'Dr. Surafel Mulatu',
      title: 'General & Colorectal Surgeon',
      specialties: ['Colorectal Surgery', 'Laparoscopic Surgery', 'General Surgery', 'Minimally Invasive Procedures'],
      education: 'General Surgery Residency - Yekatit 12 Hospital Medical College',
      experience: '8+ years',
      location: 'Marcia Surgical Center, Addis Ababa',
      image: drsurafel,
      credentials: ['Fellow of the American College of Surgeons (FACS)', 'Assistant Professor of Surgery, Yekatit 12 HMC']
    },
    {
      id: 'dr-birhanu-ayana',
      name: 'Dr. Birhanu Ayana',
      title: 'Orthopedic Surgeon',
      specialties: ['Pediatric Orthopedic Surgery', 'Spine Surgery', 'Minimally Invasive Procedures', 'Trauma'],
      education: 'Christian Medical College',
      experience: '12+ years',
      location: 'Board Certified - India & Ethiopia',
      image: drbirhanu,
      credentials: ['Royal College of Surgeons', 'Ethiopian Orthopedic Surgeons Society']
    },
    {
      id: 'dr-melesse-gardie',
      name: 'Dr. Melesse Gardie',
      title: 'Orthopedic Surgeon',
      specialties: ['Joint Replacement', 'Sports Medicine', 'Arthroscope', 'Arthroplasty'],
      education: 'MD - University of Toronto, Fellowship - Hospital for Special Surgery',
      experience: '10+ years',
      location: 'Board Certified - Canada & Ethiopia',
      image: drmelesse,
      credentials: ['Canadian Orthopedic Association', 'Ethiopian Orthopedic Society', 'International Association of Orthopedic Surgeons']
    },
    {
      id: 'dr-hiwot-zelalem',
      name: 'Dr. Hiwot Zelalem',
      title: 'Doctor of Physical Therapy',
      specialties: ['Physical Therapy', 'Sports Medicine', 'Post-Surgical Rehabilitation', 'Athletic Performance'],
      education: 'Doctor of Physical Therapy - Tikur Anbessa Specialized Hospital',
      experience: '10+ years',
      location: 'Board Certified - Ethiopia',
      image: drhiwot,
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
                  <div className="flex items-start space-x-3">
                    <GraduationCap className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-primary/80 font-semibold mb-1">
                        Medical Education
                      </p>
                      <span className="text-xs text-muted-foreground block">{member.education}</span>
                      {highlightPrestigiousInstitutions(member.education).length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {highlightPrestigiousInstitutions(member.education).map((institution, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary"
                            >
                              {institution}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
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
                    window.location.href = `/team/${member.id}`;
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