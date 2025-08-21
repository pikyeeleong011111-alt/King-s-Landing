import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: 'Player Wang',
    quote: 'This is the best platform I have ever played on. The withdrawal speed is super fast, and there are many types of games! The customer service is very patient, and the experience is first-class.',
    avatar: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755779781/raw_tvf0ih.png',
    aiHint: 'male portrait'
  },
  {
    name: 'LuckyGoddess',
    quote: 'Won a huge prize here! The interface is beautiful, and it runs very smoothly. Highly recommended to all friends who like excitement.',
    avatar: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755779557/raw_xuihbo.png',
    aiHint: 'female portrait'
  },
  {
    name: 'Veteran Ming',
    quote: 'As a veteran player, the professionalism and reliability of 888KING make me very assured. The promotional activities are also very generous, trustworthy.',
    avatar: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755779708/raw_fptd7b.png',
    aiHint: 'mature man'
  },
  {
    name: 'GameNewbie',
    quote: 'This is my first time playing online games. The instructions here are very clear and easy to get started. And the games recommended by AI are really fun!',
    avatar: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755780052/raw_j5o6i9.png',
    aiHint: 'young person'
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
          Player Testimonials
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
