import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Newspaper, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'How to Maximize Your Wins in "Dragon\'s Treasure"',
    excerpt: 'We share some pro tips to help you improve your win rate in the latest hit game...',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'gaming strategy'
  },
  {
    title: 'The Importance of Responsible Gaming',
    excerpt: 'While you enjoy the games, we also care about your well-being. Learn how to practice responsible gaming.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'responsible gambling'
  },
  {
    title: 'New Payment Method: Cryptocurrency',
    excerpt: 'We now support deposits and withdrawals using Bitcoin and Ethereum for faster, more secure transactions.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'cryptocurrency payment'
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
          Official Blog
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="overflow-hidden group flex flex-col transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2">
              <CardHeader className="p-0">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint={post.aiHint}
                />
              </CardHeader>
              <div className='flex flex-col flex-grow'>
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button variant="link" className="p-0 text-accent">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
