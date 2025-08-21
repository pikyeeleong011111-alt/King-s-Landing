import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift } from "lucide-react";
import Image from "next/image";

const promotions = [
    {
        title: "100% Welcome Bonus",
        description: "Sign up now and get a 100% bonus on your first deposit, up to $500!",
        image: "https://placehold.co/800x600.png",
        aiHint: "welcome bonus"
    },
    {
        title: "VIP Royal Club",
        description: "Join our VIP program to enjoy exclusive benefits, cash rebates, and personalized service.",
        image: "https://placehold.co/800x600.png",
        aiHint: "vip program"
    }
];

const PromotionsPage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section id="promotions" className="py-16 sm:py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">Latest Promotions</h1>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {promotions.map((promo, index) => (
                    <Card key={index} className="flex flex-col md:flex-row items-center overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                        <div className="w-full md:w-1/2 h-64 md:h-full">
                            <Image
                                src={promo.image}
                                alt={promo.title}
                                width={800}
                                height={600}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                data-ai-hint={promo.aiHint}
                            />
                        </div>
                        <div className="w-full md:w-1/2">
                            <CardHeader>
                                <Gift className="h-8 w-8 text-accent mb-2"/>
                                <CardTitle className="font-headline text-2xl">{promo.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">{promo.description}</CardDescription>
                            </CardContent>
                            <div className="p-6 pt-0">
                                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                                    Learn More
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PromotionsPage;
