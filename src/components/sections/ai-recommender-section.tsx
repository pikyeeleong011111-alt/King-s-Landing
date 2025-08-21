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
    message: "观看历史必须至少包含10个字符。",
  }).max(500, {
    message: "观看历史不能超过500个字符。",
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
        title: "推荐出错了",
        description: "无法获取游戏推荐，请稍后再试。",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-recommender" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-4">
          AI 游戏推荐
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
        告诉我们您喜欢观看的游戏直播或视频，我们的人工智能将为您量身推荐您可能喜欢的游戏。
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Wand2 className="mr-2 text-accent" />
                <span className="font-headline">寻找您的下一款最爱</span>
              </CardTitle>
              <CardDescription>
              例如：“我喜欢看《艾尔登法环》和《博德之门3》的直播。”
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
                        <FormLabel>您的观看历史</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="在这里输入您的观看历史..."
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
                        正在生成推荐...
                      </>
                    ) : (
                      "获取推荐"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="min-h-[300px]">
            <CardHeader>
                <CardTitle className="font-headline">为您推荐</CardTitle>
                <CardDescription>
                根据您的喜好，我们为您挑选了以下游戏。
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
                    <p>您的推荐将显示在这里。</p>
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
