import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Gamepad2, Dices, Heart, Star } from 'lucide-react';
import Link from 'next/link';

const games = [
  {
    title: "Dragon's Treasure",
    description: 'Explore ancient dragon treasures and win great rewards.',
    icon: <Gamepad2 className="h-6 w-6 text-accent" />,
    image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755782183/raw_esyzcw.png',
    aiHint: 'fantasy slot'
  },
  {
    title: 'Royal Roulette',
    description: 'Experience the excitement and elegance of classic roulette.',
    icon: <Dices className="h-6 w-6 text-accent" />,
    image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755782062/raw_adyxdj.png',
    aiHint: 'roulette wheel'
  },
  {
    title: 'Blackjack Master',
    description: 'Challenge the dealer and aim for 21.',
    icon: <Heart className="h-6 w-6 text-accent" />,
    image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755782343/raw_z8xvws.png',
    aiHint: 'playing cards'
  },
  {
    title: 'Star Quest',
    description: 'Travel through the stars to find cosmic treasures.',
    icon: <Star className="h-6 w-6 text-accent" />,
    image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755782483/raw_jckevp.png',
    aiHint: 'space arcade'
  },
];

const GameShowcaseSection = () => {
  return (
    <section id="games" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
          Popular Games
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {games.map((game, index) => (
            <Card key={index} className="overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2">
              <CardHeader className="p-0">
                <Image
                  src={game.image}
                  alt={game.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint={game.aiHint}
                />
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                    {game.icon}
                    <CardTitle className="ml-3 font-headline text-xl">{game.title}</CardTitle>
                </div>
                <p className="text-muted-foreground">{game.description}</p>
              </CardContent>
              <CardFooter>
                <Link href="https://heylink.me/truspin" target="_blank" className="w-full">
                    <Button className="w-full bg-primary/90 hover:bg-primary">Play Now</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameShowcaseSection;
