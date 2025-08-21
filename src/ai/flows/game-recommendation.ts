'use server';

/**
 * @fileOverview Recommends games based on viewing history.
 *
 * - recommendGames - A function that recommends games.
 * - RecommendGamesInput - The input type for the recommendGames function.
 * - RecommendGamesOutput - The return type for the recommendGames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendGamesInputSchema = z.object({
  viewingHistory: z.string().describe('The user\'s viewing history.'),
});
export type RecommendGamesInput = z.infer<typeof RecommendGamesInputSchema>;

const RecommendGamesOutputSchema = z.object({
  recommendations: z.array(
    z.string().describe('A recommended game based on viewing history.')
  ).describe('A list of game recommendations')
});
export type RecommendGamesOutput = z.infer<typeof RecommendGamesOutputSchema>;

export async function recommendGames(input: RecommendGamesInput): Promise<RecommendGamesOutput> {
  return recommendGamesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendGamesPrompt',
  input: {schema: RecommendGamesInputSchema},
  output: {schema: RecommendGamesOutputSchema},
  prompt: `Based on the user's viewing history, recommend some games that they might enjoy.

Here is the viewing history: {{{viewingHistory}}}

Respond with a list of game recommendations.`,
});

const recommendGamesFlow = ai.defineFlow(
  {
    name: 'recommendGamesFlow',
    inputSchema: RecommendGamesInputSchema,
    outputSchema: RecommendGamesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
