import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Award, GraduationCap, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import drted from '@/assets/team/dr_tewodros.jpeg';
import drabeje from '@/assets/team/dr-abeje.jpg';
import drseyoum from '@/assets/team/dr_seyoum_antonios.png';
import girma from '@/assets/team/girma.jpg';
import drsurafel from '@/assets/team/dr_surafel_mulatu.jpg';
import drbirhanu from '@/assets/team/birhanu.png';
import drmelesse from '@/assets/team/melesse.jpg';
import drhiwot from '@/assets/team/dr_hiwot.png';

const socialLinks = [
  { icon: Facebook, color: 'bg-blue-600 hover:bg-blue-700' },
  { icon: Instagram, color: 'bg-pink-600 hover:bg-pink-700' },
  { icon: Twitter, color: 'bg-blue-500 hover:bg-blue-600' },
  { icon: Linkedin, color: 'bg-blue-700 hover:bg-blue-800' }
];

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
    <section id="team" className="section-padding bg-accent/50 relative overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-white/50 top-[-10%] left-[-10%] animate-blob" style={{ animationDelay: '0s' }} />
      <div className="bg-blob w-80 h-80 bg-primary/10 bottom-[-10%] right-[-10%] animate-blob" style={{ animationDelay: '-5s' }} />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-primary/20 text-primary font-medium font-heading tracking-wider text-sm mb-6">
            <Users className="w-4 h-4" />
            <span>Meet Our Team</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
            Meet Our{' '}
            <span className="gradient-text">Expert Team</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our internationally trained surgeons bring world-class expertise and 
            compassionate care to every patient interaction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <Card key={index} className="glass-card overflow-hidden hover-lift border border-white/40 group">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex gap-2 justify-center">
                      {socialLinks.map((social, idx) => {
                        const IconComponent = social.icon;
                        return (
                          <a
                            key={idx}
                            href="#"
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg ${social.color} hover:scale-110 transition-all duration-200`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-heading font-semibold mb-1 drop-shadow-md">
                    {member.name}
                  </h3>
                  <p className="text-luxury font-medium text-sm drop-shadow-md">
                    {member.title}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-primary/80 mb-2">
                    Specialties
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.slice(0, 4).map((specialty, specIndex) => (
                      <span
                        key={specIndex}
                        className="bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-medium border border-primary/20"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-border/50">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-primary/80 font-semibold mb-1">
                        Medical Education
                      </p>
                      <span className="text-xs text-muted-foreground leading-tight">{member.education}</span>
                      {highlightPrestigiousInstitutions(member.education).length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {highlightPrestigiousInstitutions(member.education).map((institution, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                            >
                              {institution}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Award className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>{member.experience}</span>
                    <MapPin className="w-3 h-3 text-primary ml-4 flex-shrink-0" />
                    <span className="truncate max-w-[120px]">{member.location}</span>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full glass-card border-primary/30 hover:border-primary/50"
                  onClick={() => {
                    window.location.href = `/team/${member.id}`;
                  }}
                >
                  View Full Profile
                  <ExternalLink className="w-3 h-3 ml-1.5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary via-primary-700 to-medical-navy rounded-3xl p-10 text-primary text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-white/20" />
          <h3 className="text-3xl font-heading font-bold mb-4 relative z-10">
            Schedule a Consultation
          </h3>
          <p className="text-primary/90 mb-8 max-w-2xl mx-auto leading-relaxed relative z-10">
            Meet with our specialists to discuss your goals and learn about the best 
            treatment options for your unique needs.
          </p>
          <div className="relative z-10">
            <Button 
              variant="luxury" 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl magnetic"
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
