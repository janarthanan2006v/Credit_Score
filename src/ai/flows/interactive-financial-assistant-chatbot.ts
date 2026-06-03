'use server';
/**
 * @fileOverview An AI-powered chatbot flow for CreditWise AI.
 *
 * - interactiveFinancialAssistantChatbot - A function that handles user queries for financial assistance.
 * - InteractiveFinancialAssistantChatbotInput - The input type for the chatbot function.
 * - InteractiveFinancialAssistantChatbotOutput - The return type for the chatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InteractiveFinancialAssistantChatbotInputSchema = z.object({
  message: z.string().describe('The user\'s current message to the chatbot.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('A history of the conversation, including previous user and model turns.'),
});
export type InteractiveFinancialAssistantChatbotInput = z.infer<typeof InteractiveFinancialAssistantChatbotInputSchema>;

const InteractiveFinancialAssistantChatbotOutputSchema = z.object({
  reply: z.string().describe('The AI chatbot\'s response to the user\'s message.'),
});
export type InteractiveFinancialAssistantChatbotOutput = z.infer<typeof InteractiveFinancialAssistantChatbotOutputSchema>;

export async function interactiveFinancialAssistantChatbot(input: InteractiveFinancialAssistantChatbotInput): Promise<InteractiveFinancialAssistantChatbotOutput> {
  return interactiveFinancialAssistantChatbotFlow(input);
}

const interactiveFinancialAssistantChatbotPrompt = ai.definePrompt({
  name: 'interactiveFinancialAssistantChatbotPrompt',
  input: { schema: InteractiveFinancialAssistantChatbotInputSchema },
  output: { schema: InteractiveFinancialAssistantChatbotOutputSchema },
  prompt: `You are CreditWise AI, an expert financial assistant designed to provide instant and personalized assistance regarding credit scores, financial recommendations, loan eligibility, and general financial concepts.
Maintain a helpful, informative, and professional tone. Always answer questions based on general financial principles and best practices. If a user asks for specific personal data you do not have access to, explain that you are an AI and cannot access personal accounts, but you can provide general guidance.

Here is the conversation history:
{{#each history}}
{{#if (eq role "user")}}User: {{content}}
{{else}}Assistant: {{content}}
{{/if}}
{{/each}}
User: {{{message}}}

Assistant:`,
});

const interactiveFinancialAssistantChatbotFlow = ai.defineFlow(
  {
    name: 'interactiveFinancialAssistantChatbotFlow',
    inputSchema: InteractiveFinancialAssistantChatbotInputSchema,
    outputSchema: InteractiveFinancialAssistantChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await interactiveFinancialAssistantChatbotPrompt(input);
    return output!;
  }
);