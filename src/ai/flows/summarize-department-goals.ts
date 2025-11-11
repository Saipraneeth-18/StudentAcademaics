'use server';

/**
 * @fileOverview Summarizes the goals and priorities of different departments involved in a collaboration.
 *
 * - summarizeDepartmentGoals - A function that summarizes department goals.
 * - SummarizeDepartmentGoalsInput - The input type for the summarizeDepartmentGoals function.
 * - SummarizeDepartmentGoalsOutput - The return type for the summarizeDepartmentGoals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDepartmentGoalsInputSchema = z.object({
  departmentGoals: z.string().describe('The goals and priorities of the department.'),
  perspective: z.string().describe('The perspective or role of the user requesting the summary.'),
});
export type SummarizeDepartmentGoalsInput = z.infer<typeof SummarizeDepartmentGoalsInputSchema>;

const SummarizeDepartmentGoalsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the department goals tailored to the user\u2019s perspective.'),
});
export type SummarizeDepartmentGoalsOutput = z.infer<typeof SummarizeDepartmentGoalsOutputSchema>;

export async function summarizeDepartmentGoals(input: SummarizeDepartmentGoalsInput): Promise<SummarizeDepartmentGoalsOutput> {
  return summarizeDepartmentGoalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDepartmentGoalsPrompt',
  input: {schema: SummarizeDepartmentGoalsInputSchema},
  output: {schema: SummarizeDepartmentGoalsOutputSchema},
  prompt: `You are an expert in summarizing information for educators.

You will receive the goals and priorities of a department and the perspective of the user requesting the summary. You will provide a concise summary of the department's goals tailored to the user's perspective.

Department Goals: {{{departmentGoals}}}
User Perspective: {{{perspective}}}`,
});

const summarizeDepartmentGoalsFlow = ai.defineFlow(
  {
    name: 'summarizeDepartmentGoalsFlow',
    inputSchema: SummarizeDepartmentGoalsInputSchema,
    outputSchema: SummarizeDepartmentGoalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
