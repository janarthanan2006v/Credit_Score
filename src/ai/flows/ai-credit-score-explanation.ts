'use server';
/**
 * @fileOverview A Genkit flow that generates a clear, AI-driven narrative explaining the factors influencing a user's credit score.
 *
 * - explainCreditScore - A function that handles the credit score explanation process.
 * - AiCreditScoreExplanationInput - The input type for the explainCreditScore function.
 * - AiCreditScoreExplanationOutput - The return type for the explainCreditScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCreditScoreExplanationInputSchema = z.object({
  currentScore: z
    .number()
    .min(300)
    .max(900)
    .describe("The user's current credit score (300-900)."),
  riskCategory: z
    .string()
    .describe('The user\'s credit risk category (e.g., Poor, Fair, Good, Excellent).'),
  explanationBulletPoints: z
    .array(z.string())
    .describe(
      'An array of bullet points explaining factors that influenced the credit score, including their positive or negative impact. E.g., "Your payment history of 95% is excellent (+58 pts)"'
    ),
});
export type AiCreditScoreExplanationInput = z.infer<typeof AiCreditScoreExplanationInputSchema>;

const AiCreditScoreExplanationOutputSchema = z.object({
  narrative: z
    .string()
    .describe(
      "A clear, AI-generated paragraph explaining the top factors that influenced the user's credit score, highlighting both positive and negative impacts."
    ),
});
export type AiCreditScoreExplanationOutput = z.infer<typeof AiCreditScoreExplanationOutputSchema>;

export async function explainCreditScore(
  input: AiCreditScoreExplanationInput
): Promise<AiCreditScoreExplanationOutput> {
  return aiCreditScoreExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCreditScoreExplanationPrompt',
  input: {schema: AiCreditScoreExplanationInputSchema},
  output: {schema: AiCreditScoreExplanationOutputSchema},
  prompt: `You are an expert financial advisor and credit analyst. Your task is to provide a clear, concise, and easy-to-understand explanation of a user's credit score based on the provided data.

The user's current credit score is {{{currentScore}}}, which falls into the "{{{riskCategory}}}" category.

Here are the key factors that have influenced this score:
{{#each explanationBulletPoints}}
- {{{this}}}
{{/each}}

Please synthesize these points into a comprehensive paragraph that explains the most significant positive and negative factors, and briefly suggests how the user can maintain or improve their score. The explanation should be professional, empathetic, and actionable.`,
});

const aiCreditScoreExplanationFlow = ai.defineFlow(
  {
    name: 'aiCreditScoreExplanationFlow',
    inputSchema: AiCreditScoreExplanationInputSchema,
    outputSchema: AiCreditScoreExplanationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
