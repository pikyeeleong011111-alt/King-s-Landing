import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Award, ShieldCheck, Target, Users } from 'lucide-react';
import Image from 'next/image';

const AboutPage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section id="about-us" className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">About Us</h1>
                <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                    About 888KING
                </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-muted-foreground mb-6">
                  888KING is a leading global entertainment and gaming platform dedicated to providing players with a safe, fair, and exciting online experience. With a strong presence in Asia and expanding operations in regions such as Papua, we are committed to offering world-class services that combine innovation, trust, and customer satisfaction.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  At 888KING, we believe in building long-term relationships with our players and partners. Our customer support team operates 24/7, ensuring that every user receives timely assistance whenever needed. We place great emphasis on transparency, data security, and responsible gaming, making us a trusted choice among millions of players worldwide.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  We constantly collaborate with international and local partners to bring new opportunities, localized services, and exclusive promotions tailored to the needs of different regions. In Papua, as well as other markets, our goal is to create a platform that not only entertains but also contributes positively to the community and industry development.
                </p>
              </div>
              <div>
                <Image
                    src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755778520/raw_xvjlgj.png"
                    alt="Our team"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mt-16">
                <div>
                    <h2 className="text-3xl font-bold font-headline mb-4 flex items-center"><Target className="h-8 w-8 mr-3 text-primary"/> Our Vision</h2>
                    <p className="text-lg text-muted-foreground">
                        To become the most trusted and innovative entertainment platform in the world, where every player feels valued and every experience is extraordinary.
                    </p>
                </div>
                <div>
                    <h2 className="text-3xl font-bold font-headline mb-4 flex items-center"><Award className="h-8 w-8 mr-3 text-primary"/> Our Mission</h2>
                    <ul className="list-disc list-inside text-lg text-muted-foreground space-y-2">
                        <li>Provide a secure, fair, and enjoyable gaming environment.</li>
                        <li>Deliver world-class customer service with local understanding.</li>
                        <li>Drive growth through innovation and strong global partnerships.</li>
                        <li>Promote responsible gaming and sustainable industry practices.</li>
                    </ul>
                </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
