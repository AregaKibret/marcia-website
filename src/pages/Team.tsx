import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, GraduationCap, Users } from 'lucide-react';
import doctorImage from '@/assets/doctor-portrait.jpg';

const Team = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Marcia',
      title: 'Chief Surgeon & Founder',
      specialization: 'Plastic & Reconstructive Surgery',
      education: 'MD, Harvard Medical School; Fellowship, Johns Hopkins',
      experience: '15+ years',
      image: doctorImage,
      bio: 'Dr. Marcia brings world-class expertise to Ethiopia, having trained at leading institutions in the US and Europe. She is passionate about delivering international-standard care locally.'
    },
    {
      name: 'Dr. Michael Chen',
      title: 'Senior Neurosurgeon',
      specialization: 'Neurosurgery & Spine Surgery',
      education: 'MD, Stanford University; Fellowship, Mayo Clinic',
      experience: '12+ years',
      image: doctorImage,
      bio: 'Specializing in complex neurosurgical procedures, Dr. Chen has performed over 1,000 successful surgeries and is recognized for his precision and patient care.'
    },
    {
      name: 'Dr. Anna Bekele',
      title: 'Orthopedic Surgeon',
      specialization: 'Joint Replacement & Sports Medicine',
      education: 'MD, University of Toronto; Fellowship, Hospital for Special Surgery',
      experience: '10+ years',
      image: doctorImage,
      bio: 'Dr. Bekele combines her international training with deep understanding of local needs, specializing in joint replacement and sports injury recovery.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding pt-32 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-block mb-6">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                Meet Our Expert Team
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              World-Class Surgeons, <br />
              <span className="text-primary">Exceptional Care</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our internationally trained team of surgeons brings decades of combined experience 
              and cutting-edge techniques to provide you with the highest standard of surgical care.
            </p>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section-padding">
        <div className="container">
          <div className="space-y-16">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Image */}
                    <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-96 lg:h-full object-cover"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <h3 className="text-3xl font-heading font-bold mb-2">
                        {member.name}
                      </h3>
                      <p className="text-primary font-semibold mb-4">
                        {member.title}
                      </p>
                      
                      <div className="space-y-4 mb-6">
                        <div className="flex items-start space-x-3">
                          <Award className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-sm">Specialization</p>
                            <p className="text-muted-foreground text-sm">{member.specialization}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <GraduationCap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-sm">Education</p>
                            <p className="text-muted-foreground text-sm">{member.education}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <Users className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-sm">Experience</p>
                            <p className="text-muted-foreground text-sm">{member.experience}</p>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {member.bio}
                      </p>
                      
                      <Button variant="outline" className="w-fit" onClick={() => {
                        if (window.location.pathname === '/' || window.location.pathname === '') {
                          // We're on the home page, scroll to consultation section
                          document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          // We're on a different page, navigate to home page with consultation hash
                          window.location.href = '/#consultation';
                        }
                      }}>
                        Schedule Consultation
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Team;