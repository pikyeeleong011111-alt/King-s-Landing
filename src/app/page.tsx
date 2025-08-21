import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import GameShowcaseSection from '@/components/sections/game-showcase';
import TestimonialsSection from '@/components/sections/testimonials';
import FaqSection from '@/components/sections/faq';
import InstallationGuideSection from '@/components/sections/installation-guide';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GameShowcaseSection />
        <TestimonialsSection />
        <FaqSection />
        <InstallationGuideSection />
      </main>
      <Footer />
    </div>
  );
}
