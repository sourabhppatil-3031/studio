'use server';

/**
 * @fileOverview A Genkit flow for generating historical images based on a text prompt.
 *
 * - generateHistoricalImage - Generates an image from a prompt.
 * - GenerateHistoricalImageInput - The input type for the generateHistoricalImage function.
 * - GenerateHistoricalImageOutput - The return type for the generateHistoricalImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHistoricalImageInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the historical image to generate.'),
});
export type GenerateHistoricalImageInput = z.infer<typeof GenerateHistoricalImageInputSchema>;

const GenerateHistoricalImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateHistoricalImageOutput = z.infer<typeof GenerateHistoricalImageOutputSchema>;

export async function generateHistoricalImage(input: GenerateHistoricalImageInput): Promise<GenerateHistoricalImageOutput> {
  return generateHistoricalImageFlow(input);
}

const generateHistoricalImageFlow = ai.defineFlow(
  {
    name: 'generateHistoricalImageFlow',
    inputSchema: GenerateHistoricalImageInputSchema,
    outputSchema: GenerateHistoricalImageOutputSchema,
  },
  async ({ prompt }) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Generate a photorealistic image depicting: ${prompt}. The image should look like a photograph from the described historical period.`,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media || !media.url) {
      throw new Error('Image generation failed to produce an image.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
