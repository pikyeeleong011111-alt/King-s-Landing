import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: '玩家小王',
    quote: '這是我玩過最棒的平台，出金速度超快，遊戲種類也很多！客服非常有耐心，體驗一流。',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'male portrait'
  },
  {
    name: '幸运女神',
    quote: '在这里赢了一大笔奖金！界面很漂亮，玩起来非常流畅。强烈推荐给所有喜欢刺激的朋友。',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'female portrait'
  },
  {
    name: '老手阿明',
    quote: '作为一名老玩家，888KING的专业性和可靠性让我非常放心。优惠活动也很给力，值得信赖。',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'mature man'
  },
  {
    name: '游戏新手',
    quote: '我是第一次玩在线游戏，这里的指引很清晰，很容易上手。而且AI推荐的游戏真的很好玩！',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'young person'
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
          玩家见证
        </h2>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full flex flex-col justify-between">
                    <CardContent className="p-6 text-center flex-grow">
                        <Quote className="h-8 w-8 text-primary mx-auto mb-4 transform rotate-180"/>
                        <p className="text-muted-foreground italic mb-6">
                            "{testimonial.quote}"
                        </p>
                    </CardContent>
                    <div className="bg-secondary/30 p-4 flex flex-col items-center">
                        <Avatar className="mb-2">
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
