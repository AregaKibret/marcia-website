import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TermsOfService = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-24 bg-accent/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-muted-foreground">
              Please read these terms carefully before using our services or website.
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
              <Card>
                <CardHeader>
                  <CardTitle>1. Acceptance of Terms</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    By accessing and using the Marcia Surgical Center website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Medical Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Marcia Surgical Center provides medical and surgical services. Please note that:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>All medical services are provided by licensed healthcare professionals</li>
                    <li>Consultations and procedures are subject to medical evaluation and approval</li>
                    <li>Results may vary and are not guaranteed</li>
                    <li>Medical advice provided online is for informational purposes only</li>
                    <li>In-person consultation is required for proper medical assessment</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Appointment and Consultation Policy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    When scheduling appointments or consultations:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Appointments must be confirmed at least 24 hours in advance</li>
                    <li>Cancellations should be made at least 24 hours before the scheduled time</li>
                    <li>Late arrivals may result in rescheduling</li>
                    <li>Consultation fees are due at the time of service</li>
                    <li>We reserve the right to refuse service if deemed medically inappropriate</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Payment Terms</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Payment terms and conditions:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Payment is due at the time of service unless other arrangements are made</li>
                    <li>We accept cash, bank transfers, and major credit cards</li>
                    <li>International patients may be required to pay in advance</li>
                    <li>Refunds are subject to our refund policy and medical necessity</li>
                    <li>Additional charges may apply for emergency services or after-hours care</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>5. Website Use</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    When using our website, you agree to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Provide accurate and truthful information</li>
                    <li>Not use the website for any unlawful purpose</li>
                    <li>Respect intellectual property rights</li>
                    <li>Not attempt to gain unauthorized access to our systems</li>
                    <li>Use the website in accordance with applicable laws</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>6. Limitation of Liability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Marcia Surgical Center shall not be liable for any direct, indirect, incidental, special, 
                    or consequential damages resulting from the use or inability to use our services or website. 
                    This includes but is not limited to damages for loss of profits, use, data, or other intangible losses.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>7. Privacy and Confidentiality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We are committed to protecting your privacy and maintaining the confidentiality of your medical information. 
                    Our collection, use, and disclosure of personal information is governed by our Privacy Policy, 
                    which is incorporated into these Terms of Service by reference.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>8. Governing Law</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    These Terms of Service shall be governed by and construed in accordance with the laws of Ethiopia. 
                    Any disputes arising from these terms or our services shall be subject to the jurisdiction of the courts of Ethiopia.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>9. Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-accent/10 p-4 rounded-lg">
                    <p className="font-medium">Marcia Surgical Center</p>
                    <p className="text-sm text-muted-foreground">Bole, Behind Dembel City Center</p>
                    <p className="text-sm text-muted-foreground">Addis Ababa, Ethiopia</p>
                    <p className="text-sm text-muted-foreground">Phone: +251115579490</p>
                    <p className="text-sm text-muted-foreground">Email: info@ethiosurgery.com</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>10. Changes to Terms</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately 
                    upon posting on our website. Your continued use of our services after any changes constitutes acceptance 
                    of the new terms. We encourage you to review these terms periodically.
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

export default TermsOfService;
