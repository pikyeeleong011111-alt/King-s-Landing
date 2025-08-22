import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-background to-card">
        <div className="absolute inset-0 bg-grid-slate-100/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom mask-image:[linear-gradient(to_bottom,transparent,white,transparent)]"></div>
        <div className="container mx-auto px-4 text-center relative">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            888King Slot PNG Download Free – Transparent Background Logo
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Download Free 888King Slot PNG with transparent background. High-quality casino game logo image, easy to use for design, gaming, and branding.
            </p>
            <div className="mt-8 flex justify-center gap-4">
            <Link href="https://heylink.me/truspin" target="_blank">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
                    Join Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </Link>
             <Link href="https://cr.go888king.com" target="_blank">
                <Button size="lg" variant="outline" className="transition-transform hover:scale-105">
                    Download Now <Download className="ml-2 h-5 w-5" />
                </Button>
            </Link>
            </div>
        </div>
    </section>
  );
};

export default HeroSection;
