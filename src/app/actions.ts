
'use server';

import { generateIndianHistoryResponse } from '@/ai/flows/generate-indian-history-response';

export interface AIResponse {
  role: 'assistant';
  content: string;
  imageUrls?: string[];
}

export async function getAIResponse(prompt: string): Promise<AIResponse> {
  try {
    if (!prompt) {
      return {
        role: 'assistant',
        content: "Please provide a prompt.",
      };
    }
    const aiResponse = await generateIndianHistoryResponse({ prompt });
    
    if (!aiResponse.response && (!aiResponse.imageUrls || aiResponse.imageUrls.length === 0)) {
       return {
            role: 'assistant',
            content: "I couldn't find any information for that. Please try another topic.",
        };
    }

    return {
      role: 'assistant',
      content: aiResponse.response,
      imageUrls: aiResponse.imageUrls,
    };
  } catch (error) {
    console.error("Error getting AI response:", error);
    return {
      role: 'assistant',
      content: 'Sorry, I encountered an error while processing your request. Please try again later.',
    };
  }
}
