'use server';
/**
 * @fileOverview A Genkit flow that generates a plain-English narrative explaining a user's financial risk profile.
 *
 * - aiRiskProfileNarrative - A function that triggers the AI to generate the risk narrative.
 * - AiRiskProfileNarrativeInput - The input type for the aiRiskProfileNarrative function.
 * - AiRiskProfileNarrativeOutput - The return type for the aiRiskProfileNarrative function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiRiskProfileNarrativeInputSchema = z.object({
  overallRisk: z
    .number()
    .min(0)
    .max(100)
    .describe('The overall risk score (0-100), where higher is riskier.'),
  riskTier: z
    .enum(['Low', 'Medium', 'High', 'Very High'])
    .describe('The categorized risk tier.'),
  financialRisk: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .describe('The financial risk score (0-100).'),
  behavioralRisk: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .describe('The behavioral risk score (0-100).'),
  marketRisk: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .describe('The market risk score (0-100).'),
  creditScore: z.number().min(300).max(900).optional().describe('The user\'s current credit score.'),
});
export type AiRiskProfileNarrativeInput = z.infer<
  typeof AiRiskProfileNarrativeInputSchema
>;

const AiRiskProfileNarrativeOutputSchema = z.object({
  narrative: z.string().describe('A plain English narrative of the user\'s financial risk profile.'),
});
export type AiRiskProfileNarrativeOutput = z.infer<
  typeof AiRiskProfileNarrativeOutputSchema
>;

export async function aiRiskProfileNarrative(
  input: AiRiskProfileNarrativeInput
): Promise<AiRiskProfileNarrativeOutput> {
  return aiRiskProfileNarrativeFlow(input);
}

const aiRiskProfileNarrativePrompt = ai.definePrompt({
  name: 'aiRiskProfileNarrativePrompt',
  input: {schema: AiRiskProfileNarrativeInputSchema},
  output: {schema: AiRiskProfileNarrativeOutputSchema},
  prompt: `You are an expert financial advisor specializing in risk assessment. Your task is to generate a concise, plain English narrative that explains a user's overall financial risk profile, summarizing key risk factors and their implications.

Consider the following risk metrics:
Overall Risk Score: {{{overallRisk}}} (Tier: {{{riskTier}}})
{{#if financialRisk}}Financial Risk Score: {{{financialRisk}}}{{/if}}
{{#if behavioralRisk}}Behavioral Risk Score: {{{behavioralRisk}}}{{/if}}
{{#if marketRisk}}Market Risk Score: {{{marketRisk}}}{{/if}}
{{#if creditScore}}Current Credit Score: {{{creditScore}}}{{/if}}

Focus on explaining the meaning of these scores, highlighting the most significant contributors to the risk profile (both positive and negative), and suggesting what the scores imply for their financial standing. The narrative should be easy to understand for a non-financial expert.

Keep the narrative to a single paragraph, approximately 3-5 sentences long.`,
});

const aiRiskProfileNarrativeFlow = ai.defineFlow(
  {
    name: 'aiRiskProfileNarrativeFlow',
    inputSchema: AiRiskProfileNarrativeInputSchema,
    outputSchema: AiRiskProfileNarrativeOutputSchema,
  },
  async input => {
    const {output} = await aiRiskProfileNarrativePrompt(input);
    return output!;
  }
);
