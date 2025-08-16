'use server';

/**
 * @fileOverview An AI agent that provides information on Indian history based on user prompts and incorporates relevant images.
 *
 * - generateIndianHistoryResponse - A function that generates a response to a user prompt related to Indian history, including relevant images.
 * - GenerateIndianHistoryResponseInput - The input type for the generateIndianHistoryResponse function.
 * - GenerateIndianHistoryResponseOutput - The return type for the generateIndianHistoryResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { generateHistoricalImage } from './generate-historical-image';

const GenerateIndianHistoryResponseInputSchema = z.object({
  prompt: z.string().describe('The user prompt related to Indian history.'),
});
export type GenerateIndianHistoryResponseInput = z.infer<typeof GenerateIndianHistoryResponseInputSchema>;

const GenerateIndianHistoryResponseOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user prompt.'),
  imageUrls: z.array(z.string()).describe('A list of URLs for relevant images.'),
});
export type GenerateIndianHistoryResponseOutput = z.infer<typeof GenerateIndianHistoryResponseOutputSchema>;

export async function generateIndianHistoryResponse(input: GenerateIndianHistoryResponseInput): Promise<GenerateIndianHistoryResponseOutput> {
  return generateIndianHistoryResponseFlow(input);
}

const textGenerationPrompt = ai.definePrompt({
  name: 'generateIndianHistoryTextPrompt',
  input: {schema: GenerateIndianHistoryResponseInputSchema},
  output: {schema: z.object({ response: z.string() })},
  prompt: `You are an AI chatbot providing information about Indian history.  You should respond to the user prompt with accurate and engaging information.

  User Prompt: {{{prompt}}}`, 
});

const generateIndianHistoryResponseFlow = ai.defineFlow(
  {
    name: 'generateIndianHistoryResponseFlow',
    inputSchema: GenerateIndianHistoryResponseInputSchema,
    outputSchema: GenerateIndianHistoryResponseOutputSchema,
  },
  async input => {
    let textResponse = '';
    try {
      // First, generate the text response.
      const { output: textOutput } = await textGenerationPrompt(input);

      if (!textOutput || !textOutput.response) {
        throw new Error('Failed to generate text response.');
      }
      textResponse = textOutput.response;
    } catch (e) {
      console.error('Text generation failed.', e);
      // If text generation fails, we cannot proceed.
      throw new Error('I was unable to generate a response for that topic. Please try another one.');
    }


    // Then, generate the image.
    let imageUrls: string[] = [];
    try {
      const imageOutput = await generateHistoricalImage({ prompt: input.prompt });
      if (imageOutput && imageOutput.imageUrl) {
        imageUrls.push(imageOutput.imageUrl);
      }
    } catch (e) {
      console.error('Image generation failed, returning text only.', e);
      // It's okay if image generation fails, we can proceed without it.
    }
    
    return {
      response: textResponse,
      imageUrls: imageUrls,
    };
  }
);
