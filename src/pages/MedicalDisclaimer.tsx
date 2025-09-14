import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const MedicalDisclaimer = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-24 bg-accent/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Medical Disclaimer
            </h1>
            <p className="text-xl text-muted-foreground">
              Important information about medical information and services provided by Marcia Surgical Center.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <Card className="border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-red-800">Important Notice</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-red-700 font-medium">
                    The information provided on this website and through our services is for educational and informational purposes only. 
                    It is not intended as medical advice and should not be used as a substitute for professional medical consultation, 
                    diagnosis, or treatment.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>1. No Medical Advice</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    The content on this website, including but not limited to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Text, graphics, images, and other materials</li>
                    <li>Before and after photos</li>
                    <li>Patient testimonials</li>
                    <li>Information about procedures and treatments</li>
                    <li>General health and wellness information</li>
                  </ul>
                  <p className="text-muted-foreground">
                    Is provided for informational purposes only and does not constitute medical advice, diagnosis, or treatment recommendations.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Professional Medical Consultation Required</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Always seek the advice of qualified healthcare professionals regarding:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Any medical condition or health concern</li>
                    <li>Questions about specific procedures or treatments</li>
                    <li>Before making any decisions about your health</li>
                    <li>If you experience any symptoms or health problems</li>
                  </ul>
                  <p className="text-muted-foreground">
                    Never disregard professional medical advice or delay seeking it because of something you have read on this website.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Individual Results May Vary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Please understand that:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Results shown in before and after photos are not typical for all patients</li>
                    <li>Individual results depend on various factors including age, health, and healing ability</li>
                    <li>No guarantee of specific results can be made</li>
                    <li>Complications and risks are possible with any medical procedure</li>
                    <li>Recovery times and experiences vary from person to person</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Emergency Situations</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    If you are experiencing a medical emergency, please:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Call emergency services immediately (911 or local emergency number)</li>
                    <li>Go to the nearest emergency room</li>
                    <li>Do not rely on information from this website for emergency care</li>
                    <li>For post-operative emergencies, contact our emergency line: +251115579490</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>5. Website Information Accuracy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    While we strive to provide accurate and up-to-date information:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Medical information changes frequently</li>
                    <li>We cannot guarantee the accuracy of all information</li>
                    <li>Information may not be applicable to your specific situation</li>
                    <li>We reserve the right to update or modify information without notice</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>6. Third-Party Links</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our website may contain links to third-party websites. We are not responsible for the content, 
                    privacy policies, or practices of these external sites. The inclusion of any link does not imply 
                    endorsement by Marcia Surgical Center.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>7. Limitation of Liability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Marcia Surgical Center shall not be liable for any direct, indirect, incidental, special, 
                    or consequential damages arising from the use of information on this website or reliance on 
                    such information. This includes but is not limited to medical complications, misdiagnosis, 
                    or treatment decisions based on website content.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>8. Contact for Medical Questions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    For medical questions or concerns, please contact us directly:
                  </p>
                  <div className="bg-accent/10 p-4 rounded-lg">
                    <p className="font-medium">Marcia Surgical Center</p>
                    <p className="text-sm text-muted-foreground">Bole, Behind Dembel City Center</p>
                    <p className="text-sm text-muted-foreground">Addis Ababa, Ethiopia</p>
                    <p className="text-sm text-muted-foreground">Phone: +251115579490</p>
                    <p className="text-sm text-muted-foreground">Emergency: +251115579490</p>
                    <p className="text-sm text-muted-foreground">Email: info@ethiosurgery.com</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>9. Acknowledgment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    By using this website and our services, you acknowledge that you have read, understood, 
                    and agree to this Medical Disclaimer. You understand that the information provided is not 
                    a substitute for professional medical advice and that you should consult with qualified 
                    healthcare professionals for any medical concerns.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MedicalDisclaimer;
