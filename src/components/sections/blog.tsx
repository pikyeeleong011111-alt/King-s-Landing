import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Newspaper, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: '如何在「神龍寶藏」中獲得最大勝利',
    excerpt: '我們將分享一些專業技巧，幫助您在最新的熱門遊戲中提高勝率...',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'gaming strategy'
  },
  {
    title: '負責任博彩的重要性',
    excerpt: '享受遊戲的同時，我們也關心您的健康。了解如何進行負責任的博彩。',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'responsible gambling'
  },
  {
    title: '最新支付方式上線：加密貨幣',
    excerpt: '我們現在支持使用比特幣和以太坊進行存取款，更快速，更安全。',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'cryptocurrency payment'
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
          官方博客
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
                    阅读更多 <ArrowRight className="ml-2 h-4 w-4" />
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
