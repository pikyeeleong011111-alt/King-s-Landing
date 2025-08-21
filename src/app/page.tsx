import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import GameShowcaseSection from '@/components/sections/game-showcase';
import PromotionsSection from '@/components/sections/promotions';
import TestimonialsSection from '@/components/sections/testimonials';
import FaqSection from '@/components/sections/faq';
import AboutUsSection from '@/components/sections/about-us';
import ContactUsSection from '@/components/sections/contact-us';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GameShowcaseSection />
        <PromotionsSection />
        <AboutUsSection />
        <ContactUsSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
