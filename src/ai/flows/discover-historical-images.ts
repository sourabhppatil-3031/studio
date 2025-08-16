'use server';

/**
 * @fileOverview This file defines a Genkit flow for discovering and extracting historical images
 * from a given text about Indian history.
 *
 * - discoverHistoricalImages - The main function to initiate the image discovery process.
 * - DiscoverHistoricalImagesInput - The input type for the discoverHistoricalImages function.
 * - DiscoverHistoricalImagesOutput - The output type for the discoverHistoricalImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiscoverHistoricalImagesInputSchema = z.object({
  query: z.string().describe('The query about Indian history to search for images.'),
  text: z.string().describe('The text about Indian history from which to extract images.'),
});
export type DiscoverHistoricalImagesInput = z.infer<typeof DiscoverHistoricalImagesInputSchema>;

const DiscoverHistoricalImagesOutputSchema = z.object({
  images: z.array(
    z.object({
      url: z.string().describe('URL of the historical image.'),
      altText: z.string().describe('Alternative text for the image.'),
    })
  ).describe('A list of historical images extracted from the text.'),
});
export type DiscoverHistoricalImagesOutput = z.infer<typeof DiscoverHistoricalImagesOutputSchema>;

export async function discoverHistoricalImages(input: DiscoverHistoricalImagesInput): Promise<DiscoverHistoricalImagesOutput> {
  return discoverHistoricalImagesFlow(input);
}

const discoverHistoricalImagesPrompt = ai.definePrompt({
  name: 'discoverHistoricalImagesPrompt',
  input: {schema: DiscoverHistoricalImagesInputSchema},
  output: {schema: DiscoverHistoricalImagesOutputSchema},
  prompt: `You are an AI assistant specialized in Indian history. Your task is to extract relevant historical images from the given text based on the user's query. Return the images in the requested JSON format.

Query: {{{query}}}

Text: {{{text}}}

Output only valid JSON.  Make sure the URL is a valid URL.
`,
});

const discoverHistoricalImagesFlow = ai.defineFlow(
  {
    name: 'discoverHistoricalImagesFlow',
    inputSchema: DiscoverHistoricalImagesInputSchema,
    outputSchema: DiscoverHistoricalImagesOutputSchema,
  },
  async input => {
    const {output} = await discoverHistoricalImagesPrompt(input);
    return output!;
  }
);
