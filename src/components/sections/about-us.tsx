import { Award, Users, ShieldCheck } from "lucide-react";
import Image from "next/image";

const AboutUsSection = () => {
    return (
        <section id="about-us" className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-1">
                        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6">About 888KING</h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            888KING is a premier online entertainment platform dedicated to providing a royal-class gaming experience. We offer an unparalleled selection of games, generous rewards, and a secure environment for all our players.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <Award className="h-8 w-8 text-primary mr-4 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-xl font-headline">Unmatched Game Selection</h3>
                                    <p className="text-muted-foreground">From classic slots to live dealer games, our library is curated to provide endless entertainment and big wins.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <Users className="h-8 w-8 text-primary mr-4 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-xl font-headline">Player-Centric Approach</h3>
                                    <p className="text-muted-foreground">We prioritize our players with 24/7 customer support, fast transactions, and exclusive promotions tailored to your needs.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <ShieldCheck className="h-8 w-8 text-primary mr-4 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-xl font-headline">Secure & Fair Gaming</h3>
                                    <p className="text-muted-foreground">Operating with the highest standards of security and fairness, we ensure your data and funds are always protected.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <Image
                            src="https://placehold.co/600x600.png"
                            alt="About 888KING"
                            width={600}
                            height={600}
                            className="rounded-lg shadow-2xl w-full h-auto object-cover"
                            data-ai-hint="casino lobby"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutUsSection;
