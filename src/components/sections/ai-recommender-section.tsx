"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { recommendGames, RecommendGamesOutput } from "@/ai/flows/game-recommendation";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Wand2, Loader2, Gamepad2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const FormSchema = z.object({
  viewingHistory: z.string().min(10, {
    message: "Viewing history must be at least 10 characters.",
  }).max(500, {
    message: "Viewing history must not be longer than 500 characters.",
  }),
});

const AiRecommenderSection = () => {
  const { toast } = useToast();
  const [recommendations, setRecommendations] = useState<RecommendGamesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      viewingHistory: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await recommendGames(data);
      setRecommendations(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error fetching recommendations",
        description: "Could not get game recommendations. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-recommender" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-4">
          AI Game Recommender
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
        Tell us what game streams or videos you enjoy watching, and our AI will recommend games you might like.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Wand2 className="mr-2 text-accent" />
                <span className="font-headline">Find Your Next Favorite</span>
              </CardTitle>
              <CardDescription>
              For example: "I like watching streams of Elden Ring and Baldur's Gate 3."
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="viewingHistory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Viewing History</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter your viewing history here..."
                            className="resize-none"
                            rows={5}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating Recommendations...
                      </>
                    ) : (
                      "Get Recommendations"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="min-h-[300px]">
            <CardHeader>
                <CardTitle className="font-headline">Recommended For You</CardTitle>
                <CardDescription>
                Based on your preferences, here are some games we've picked for you.
                </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-4 w-[200px]" />
                    </div>
                    <div className="flex items-center space-x-4">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-4 w-[250px]" />
                    </div>
                    <div className="flex items-center space-x-4">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-4 w-[220px]" />
                    </div>
                </div>
              )}
              {recommendations && recommendations.recommendations.length > 0 && (
                <ul className="space-y-3">
                  {recommendations.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-center text-lg">
                      <Gamepad2 className="h-5 w-5 mr-3 text-primary" />
                      {rec}
                    </li>
                  ))}
                </ul>
              )}
              {!isLoading && (!recommendations || recommendations.recommendations.length === 0) && (
                <div className="text-center text-muted-foreground pt-8">
                    <p>Your recommendations will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AiRecommenderSection;
