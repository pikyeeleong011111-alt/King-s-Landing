import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import GameShowcaseSection from '@/components/sections/game-showcase';
import PromotionsSection from '@/components/sections/promotions';
import AiRecommenderSection from '@/components/sections/ai-recommender-section';
import TestimonialsSection from '@/components/sections/testimonials';
import BlogSection from '@/components/sections/blog';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GameShowcaseSection />
        <PromotionsSection />
        <AiRecommenderSection />
        <TestimonialsSection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
