'use server';
/**
 * @fileOverview A Genkit flow for generating personalized financial recommendations based on a user's credit profile.
 *
 * - generatePersonalizedFinancialRecommendations - A function that handles the generation process.
 * - PersonalizedFinancialRecommendationsInput - The input type for the function.
 * - PersonalizedFinancialRecommendationsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedFinancialRecommendationsInputSchema = z.object({
  currentCreditScore: z.number().int().min(300).max(900).describe('The user\'s current credit score.'),
  monthlyIncome: z.number().min(0).describe('The user\'s monthly income.'),
  totalExistingDebt: z.number().min(0).describe('The user\'s total existing debt.'),
  numberOfActiveLoans: z.number().int().min(0).describe('The number of active loans the user has.'),
  creditUtilization: z.number().min(0).max(100).describe('The user\'s credit utilization percentage (0-100).'),
  paymentHistory: z.number().min(0).max(100).describe('The user\'s payment history percentage (0-100% of payments made on time).'),
  employmentStabilityYears: z.number().min(0).describe('The number of years the user has been in their current employment.'),
  creditHistoryLengthYears: z.number().min(0).describe('The length of the user\'s credit history in years.'),
  savingsBalance: z.number().min(0).describe('The user\'s current savings balance.'),
  numberOfCreditInquiries: z.number().int().min(0).describe('The number of credit inquiries in the last 6 months.'),
  hasDefaults: z.boolean().describe('Whether the user has any defaults in the last 3 years.'),
  hasBankruptcy: z.boolean().describe('Whether the user has any active bankruptcies.'),
  riskCategory: z.enum(['Low', 'Medium', 'High', 'Very High']).describe('The user\'s overall risk category.').optional(), // Optional as it might be derived or not always present
});

export type PersonalizedFinancialRecommendationsInput = z.infer<typeof PersonalizedFinancialRecommendationsInputSchema>;

const RecommendationOutputItemSchema = z.object({
  id: z.string().describe('Unique identifier for the recommendation.'),
  priority: z.enum(['High', 'Medium', 'Low']).describe('The priority of the recommendation.'),
  icon: z.string().describe('An emoji relevant to the recommendation category (e.g., 💳, 💰, 💡).'),
  title: z.string().describe('A short, actionable headline for the recommendation.'),
  description: z.string().describe('A 2-3 sentence explanation of the recommendation.'),
  expectedScoreImpact: z.string().describe('The estimated impact on the credit score, e.g., \"+15 to +40 points\".'),
  category: z.enum([
    'Credit Utilization Management',
    'Payment Habit Improvement',
    'Debt Reduction Strategy',
    'Credit Mix Optimization',
    'New Credit Inquiry Control',
    'Savings & Emergency Fund Building',
    'Income Documentation Tips',
    'General Financial Advice' // Added a more general category
  ]).describe('The category of the recommendation.'),
});

const PersonalizedFinancialRecommendationsOutputSchema = z.array(RecommendationOutputItemSchema);
export type PersonalizedFinancialRecommendationsOutput = z.infer<typeof PersonalizedFinancialRecommendationsOutputSchema>;

export async function generatePersonalizedFinancialRecommendations(input: PersonalizedFinancialRecommendationsInput):
  Promise<PersonalizedFinancialRecommendationsOutput> {
  return personalizedFinancialRecommendationsFlow(input);
}

const personalizedRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: { schema: PersonalizedFinancialRecommendationsInputSchema },
  output: { schema: PersonalizedFinancialRecommendationsOutputSchema },
  prompt: `You are an expert financial advisor and credit score optimization specialist. Your goal is to provide personalized, actionable financial recommendations to a user based on their credit profile. Generate a list of recommendations, each with a priority, a relevant icon (emoji), a concise title, a brief description, the estimated impact on their credit score, and its category. Focus on providing diverse advice across different aspects of credit health.

Here is the user's current financial and credit profile:
Current Credit Score: {{{currentCreditScore}}}
{{#if riskCategory}}Risk Category: {{{riskCategory}}}{{/if}}
Monthly Income: ₹{{{monthlyIncome}}}
Total Existing Debt: ₹{{{totalExistingDebt}}}
Number of Active Loans: {{{numberOfActiveLoans}}}
Credit Utilization: {{{creditUtilization}}}%
Payment History: {{{paymentHistory}}}% on time
Employment Stability: {{{employmentStabilityYears}}} years
Credit History Length: {{{creditHistoryLengthYears}}} years
Savings Balance: ₹{{{savingsBalance}}}
Number of Credit Inquiries (last 6 months): {{{numberOfCreditInquiries}}}
Defaults in Last 3 Years: {{{hasDefaults}}}
Active Bankruptcies: {{{hasBankruptcy}}}

Provide at least 5 distinct recommendations. Ensure the 'id' field is a unique string for each recommendation.
`,
});

const personalizedFinancialRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFinancialRecommendationsFlow',
    inputSchema: PersonalizedFinancialRecommendationsInputSchema,
    outputSchema: PersonalizedFinancialRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedRecommendationsPrompt(input);
    return output!;
  }
);
