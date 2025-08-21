import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Gamepad2, Dices, Heart, Star } from 'lucide-react';

const games = [
  {
    title: '神龍寶藏',
    description: '探索古老的神龍寶藏，贏取豐厚獎勵。',
    icon: <Gamepad2 className="h-6 w-6 text-accent" />,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'fantasy slot'
  },
  {
    title: '皇家輪盤',
    description: '體驗經典輪盤的刺激與優雅。',
    icon: <Dices className="h-6 w-6 text-accent" />,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'roulette wheel'
  },
  {
    title: '黑傑克高手',
    description: '挑戰莊家，向21點進發。',
    icon: <Heart className="h-6 w-6 text-accent" />,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'playing cards'
  },
  {
    title: '星際大戰',
    description: '在星際間穿梭，尋找宇宙的寶藏。',
    icon: <Star className="h-6 w-6 text-accent" />,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'space arcade'
  },
];

const GameShowcaseSection = () => {
  return (
    <section id="games" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
          热门游戏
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
                <Button className="w-full bg-primary/90 hover:bg-primary">即刻開玩</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameShowcaseSection;
