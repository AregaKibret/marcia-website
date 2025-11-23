import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Award, GraduationCap, MapPin, ExternalLink, Phone, Mail } from 'lucide-react';
import { useParams } from 'react-router-dom';

// Import team member images
import drted from '@/assets/team/dr_tewodros.jpeg';
import drabeje from '@/assets/team/dr-abeje.jpg';
import girma from '@/assets/team/girma.jpg';
import drseyoum from '@/assets/team/dr_seyoum_antonios.png';
import drsurafel from '@/assets/team/dr_surafel_mulatu.jpg';
import drbirhanu from '@/assets/team/birhanu.png';
import drmelesse from '@/assets/team/melesse.jpg';
import drhiwot from '@/assets/team/dr_hiwot.png';

const TeamProfile = () => {
  const { id } = useParams();
  const [teamMember, setTeamMember] = useState(null);

  const teamMembers = [
    {
      id: 'dr-tewodros-messele',
      name: 'Dr. Tewodros (Teddy) Messele Gedebou',
      title: 'Plastic & Reconstructive Surgeon',
      specialties: ['Plastic & Reconstructive Surgery', 'Reconstructive Microsurgery', 'Hand Surgery', 'Wound Care', 'General Surgery', 'Vascular Surgery'],
      education: 'BA - Stanford University (1989), MD - UC San Francisco School of Medicine (1993)',
      experience: '30+ years',
      location: 'Board Certified - USA & Ethiopia',
      image: drted,
      credentials: ['American Board of Plastic Surgery', 'Cedars-Sinai Medical Center Alumni', 'ICON Clinic Founder', 'Marcia Surgical Center Founder'],
      bio: 'Dr. Tewodros (Teddy) Messele Gedebou is a distinguished plastic and reconstructive surgeon with extensive international training and experience. After graduating from Stanford University in 1989 and earning his medical degree from UC San Francisco School of Medicine in 1993, he completed general surgery training at the University of Arizona (1993-1998), plastic and reconstructive surgery residency at the University of Illinois Chicago (1998-2001), and reconstructive microsurgery fellowship at CGMH in Taiwan (2001-2002). He began his career at Cedars-Sinai Medical Center in Los Angeles, serving as Director of the Wound Center and Director of Plastic & Reconstructive Surgery/Trauma. In 2006, he returned to Ethiopia to establish the ICON Clinic, and has now founded the Marcia Surgical Center with the vision of establishing modern healthcare in Ethiopia.',
      achievements: [
        'Graduated from Stanford University (1989)',
        'Earned MD from UC San Francisco School of Medicine (1993)',
        'Completed general surgery training at University of Arizona (1993-1998)',
        'Completed plastic and reconstructive surgery residency at University of Illinois Chicago (1998-2001)',
        'Completed reconstructive microsurgery fellowship at CGMH, Taiwan (2001-2002)',
        'Served as Director of Wound Center at Cedars-Sinai Medical Center, Los Angeles',
        'Served as Director of Plastic & Reconstructive Surgery/Trauma at Cedars-Sinai Medical Center',
        'Established ICON Clinic in Ethiopia (2006)',
        'Founded Marcia Surgical Center to establish modern healthcare in Ethiopia',
        'Extensive experience in plastic surgery, general surgery, vascular surgery, and hand surgery for over three decades'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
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
      credentials: ['Ethiopian Medical Association', 'Plastic & Reconstructive Surgery Society', 'Addis Ababa Kidney Failure Charity Organization'],
      bio: 'Dr. Abeje Birhanu is a highly skilled plastic and reconstructive surgeon with extensive training from Ethiopia and South Korea. After graduating from Hawassa University in 2009, he completed residency in Plastic and Reconstructive Surgery at Addis Ababa University in 2016, and fellowship training in Reconstructive Microsurgery at Asan Medical Center in Seoul, South Korea in 2023. He brings exceptional expertise in reconstructive microsurgery, hand surgery, and AV fistula procedures.',
      achievements: [
        'Graduated from Hawassa University with CGPA 3.01 in 2009',
        'Completed residency in Plastic and Reconstructive Surgery at Addis Ababa University (2016)',
        'Completed fellowship in Reconstructive Microsurgery at Asan Medical Center, Seoul (2023)',
        'Served as Chief Resident at Addis Ababa University Plastic Surgery Department',
        'Worked as team leader in surgical outpatient department at Hawassa University',
        'Performed over 150 AV fistula surgeries at Addis Ababa Kidney Failure Charity Organization'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
    },
    {
      id: 'dr-girma-makonnen',
      name: 'Dr. Girma Makonnen',
      title: 'Neurosurgeon',
      specialties: ['Neurosurgery', 'Brain Surgery', 'Spine Surgery', 'Neurointervention'],
      education: 'PharmD - University of Minnesota; MD - Icahn School of Medicine at Mount Sinai; Residency - Ohio State Medical Center',
      experience: '20+ years',
      location: 'Marcia Surgical Center, Addis Ababa',
      image: girma,
      credentials: ['American Board of Neurological Surgery', 'Mount Sinai School of Medicine Alumni', 'Ohio State Medical Center Residency'],
      bio: 'Dr. Girma Makonnen is an accomplished neurosurgeon who combines international training with a deep commitment to advancing neurosurgical care in Ethiopia. After graduating from St. Joseph High School in Addis Ababa, he earned a PharmD from the University of Minnesota, completed medical school at the Icahn School of Medicine at Mount Sinai, and finalized his neurosurgery residency at Ohio State Medical Center. He practiced in Virginia and North Dakota before returning home in 2018 to serve at Marcia Surgical Center.',
      achievements: [
        'St. Joseph High School graduate, Addis Ababa (1992)',
        'Earned PharmD from the University of Minnesota School of Pharmacy (2001)',
        'Completed medical degree at the Icahn School of Medicine at Mount Sinai',
        'Completed neurosurgical residency at Ohio State Medical Center',
        'Served as staff neurosurgeon at Lynchburg General Hospital and Altru Hospital',
        'Returned to Ethiopia in 2018 to build neurosurgical capacity at Marcia Surgical Center'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
    },
    {
      id: 'dr-seyoum-antonios',
      name: 'Dr. Seyoum Antonios',
      title: 'General Surgeon & Medical Educator',
      specialties: ['General Surgery', 'Surgical Training', 'Community Health Education', 'Sexual Health Advocacy'],
      education: 'General Surgery Training - Ethiopia',
      experience: 'Extensive experience in surgical care and medical education',
      location: 'Marcia Surgical Center, Addis Ababa',
      image: drseyoum,
      credentials: ['Marcia Surgical Center', 'United for Life Ethiopia', 'Medical Education Programs'],
      bio: 'Dr. Seyoum Antonios is a general surgeon at Marcia Surgical Center and a dedicated mentor to Ethiopia’s next generation of clinicians. He leads surgical training initiatives within the center and partners with United for Life Ethiopia to deliver community-focused health education, including sexual and reproductive health programs.',
      achievements: [
        'Leads surgical training and mentorship programs at Marcia Surgical Center',
        'Active collaborator with United for Life Ethiopia',
        'Designs and delivers sexual health education for community audiences',
        'Guides early-career medical professionals through hands-on clinical training'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
    },
    {
      id: 'dr-surafel-mulatu',
      name: 'Dr. Surafel Mulatu',
      title: 'General & Colorectal Surgeon',
      specialties: ['Colorectal Surgery', 'Laparoscopic Surgery', 'General Surgery', 'Minimally Invasive Procedures'],
      education: 'General Surgery Residency - Yekatit 12 Hospital Medical College; Colorectal Subspecialty Training',
      experience: '8+ years',
      location: 'Marcia Surgical Center, Addis Ababa',
      image: drsurafel,
      credentials: ['Fellow of the American College of Surgeons (FACS)', 'Assistant Professor of Surgery, Yekatit 12 HMC'],
      bio: 'Dr. Surafel Mulatu is a general surgeon and colorectal subspecialist with extensive experience in advanced laparoscopic procedures. A Fellow of the American College of Surgeons, he serves as an Assistant Professor of Surgery at Yekatit 12 Hospital Medical College while delivering comprehensive colorectal care at Marcia Surgical Center.',
      achievements: [
        'More than eight years of experience in general and colorectal surgery',
        'Advanced expertise in minimally invasive and laparoscopic techniques',
        'Fellow of the American College of Surgeons (FACS)',
        'Assistant Professor of Surgery at Yekatit 12 Hospital Medical College'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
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
      credentials: ['Royal College of Surgeons', 'Ethiopian Orthopedic Surgeons Society'],
      bio: 'Dr. Birhanu Ayana is a skilled orthopedic surgeon with dual certification from India and Ethiopia. He specializes in pediatric orthopedic surgery and spine procedures, bringing compassionate care to patients of all ages.',
      achievements: [
        'Performed over 1,500 orthopedic procedures',
        'Specialized in pediatric clubfoot correction',
        'Trained in advanced spine surgery techniques',
        'Member of the Ethiopian Orthopedic Surgeons Society'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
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
      credentials: ['Canadian Orthopedic Association', 'Ethiopian Orthopedic Society', 'International Association of Orthopedic Surgeons'],
      bio: 'Dr. Melesse Gardie is a Canadian-trained orthopedic surgeon specializing in joint replacement and sports medicine. He brings international expertise in arthroscopic procedures and joint reconstruction.',
      achievements: [
        'Performed over 1,200 joint replacement surgeries',
        'Specialized in sports medicine and arthroscopy',
        'Trained at world-renowned Hospital for Special Surgery',
        'Member of the Canadian Orthopedic Association'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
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
      credentials: ['Ethiopian Olympic Committee', 'World Taekwondo Federation', 'Ethiopian Physical Therapy Association'],
      bio: 'Dr. Hiwot Zelalem is a Doctor of Physical Therapy at Tikur Anbessa Specialized Hospital and serves as a sport physical therapist for the Ethiopian Olympic Committee and World Taekwondo Federation. She brings her expertise to Marcia Surgical Center, specializing in post-surgical rehabilitation and athletic performance.',
      achievements: [
        'Doctor of Physical Therapy at Tikur Anbessa Specialized Hospital',
        'Sport Physical Therapist for Ethiopian Olympic Committee',
        'Sport Physical Therapist for World Taekwondo Federation',
        'Specialized in post-surgical rehabilitation and athletic performance'
      ],
      languages: ['English', 'Amharic'],
      consultationFee: 'Contact for pricing',
      availability: 'Monday - Friday, 8:00 AM - 6:00 PM'
    }
  ];

  useEffect(() => {
    const member = teamMembers.find(member => member.id === id);
    setTeamMember(member);
  }, [id]);

  if (!teamMember) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="container py-24 text-center">
          <h1 className="text-4xl font-bold mb-4">Team Member Not Found</h1>
          <p className="text-muted-foreground mb-8">The requested team member profile could not be found.</p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-24 bg-accent/5">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => window.history.back()}
              className="mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Team
            </Button>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Doctor Image */}
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src={teamMember.image}
                    alt={teamMember.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                  <Award className="w-12 h-12 text-white" />
                </div>
              </div>

              {/* Doctor Info */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl font-heading font-bold mb-2">{teamMember.name}</h1>
                  <p className="text-xl text-primary font-medium mb-4">{teamMember.title}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-sm">{teamMember.experience}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm">{teamMember.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {teamMember.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button 
                    variant="medical" 
                    size="lg"
                    onClick={() => {
                      if (window.location.pathname === '/' || window.location.pathname === '') {
                        document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        window.location.href = '/#consultation';
                      }
                    }}
                  >
                    Schedule Consultation
                  </Button>
                  <Button variant="outline" size="lg">
                    View Credentials
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Information */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Bio */}
                <Card>
                  <CardHeader>
                    <CardTitle>About Dr. {teamMember.name.split(' ')[1]}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{teamMember.bio}</p>
                  </CardContent>
                </Card>

                {/* Achievements */}
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Achievements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {teamMember.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Education & Credentials */}
                <Card>
                  <CardHeader>
                    <CardTitle>Education & Credentials</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <GraduationCap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Education</h4>
                        <p className="text-muted-foreground text-sm">{teamMember.education}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Professional Credentials</h4>
                      <ul className="space-y-1">
                        {teamMember.credentials.map((credential, index) => (
                          <li key={index} className="text-muted-foreground text-sm flex items-center space-x-2">
                            <ExternalLink className="w-3 h-3" />
                            <span>{credential}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Contact Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-primary" />
                      <span className="text-sm">+251115579490</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-primary" />
                      <span className="text-sm">info@ethiosurgery.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm">Marcia Surgical Center</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Availability */}
                <Card>
                  <CardHeader>
                    <CardTitle>Availability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">{teamMember.availability}</p>
                    <p className="text-sm text-muted-foreground">Consultation Fee: {teamMember.consultationFee}</p>
                  </CardContent>
                </Card>

                {/* Languages */}
                <Card>
                  <CardHeader>
                    <CardTitle>Languages</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {teamMember.languages.map((language, index) => (
                        <span
                          key={index}
                          className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TeamProfile;
