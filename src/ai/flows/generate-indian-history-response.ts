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

const prompt = ai.definePrompt({
  name: 'generateIndianHistoryResponsePrompt',
  input: {schema: GenerateIndianHistoryResponseInputSchema},
  output: {schema: GenerateIndianHistoryResponseOutputSchema},
  prompt: `You are an AI chatbot providing information about Indian history.  You should respond to the user prompt with accurate and engaging information.

  If relevant, include information about related images from books and articles, and include the URLs of those images in the imageUrls field. Prioritize high-quality images.

  User Prompt: {{{prompt}}}`, 
});

const generateIndianHistoryResponseFlow = ai.defineFlow(
  {
    name: 'generateIndianHistoryResponseFlow',
    inputSchema: GenerateIndianHistoryResponseInputSchema,
    outputSchema: GenerateIndianHistoryResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
