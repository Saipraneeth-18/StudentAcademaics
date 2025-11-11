'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting potential collaborators and funding sources for interdisciplinary initiatives.
 *
 * - suggestPotentialCollaborators - A function that takes an initiative description and returns suggestions for collaborators and funding sources.
 * - SuggestPotentialCollaboratorsInput - The input type for the suggestPotentialCollaborators function.
 * - SuggestPotentialCollaboratorsOutput - The return type for the suggestPotentialCollaborators function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPotentialCollaboratorsInputSchema = z.object({
  initiativeDescription: z
    .string()
    .describe(
      'A detailed description of the interdisciplinary initiative, including its goals, scope, and target audience.'
    ),
});
export type SuggestPotentialCollaboratorsInput = z.infer<
  typeof SuggestPotentialCollaboratorsInputSchema
>;

const SuggestPotentialCollaboratorsOutputSchema = z.object({
  potentialCollaborators: z
    .array(z.string())
    .describe(
      'A list of potential collaborators, including their names, departments, and areas of expertise.'
    ),
  fundingSources: z
    .array(z.string())
    .describe(
      'A list of potential funding sources, including grant names, funding amounts, and application deadlines.'
    ),
});
export type SuggestPotentialCollaboratorsOutput = z.infer<
  typeof SuggestPotentialCollaboratorsOutputSchema
>;

export async function suggestPotentialCollaborators(
  input: SuggestPotentialCollaboratorsInput
): Promise<SuggestPotentialCollaboratorsOutput> {
  return suggestPotentialCollaboratorsFlow(input);
}

const suggestPotentialCollaboratorsPrompt = ai.definePrompt({
  name: 'suggestPotentialCollaboratorsPrompt',
  input: {schema: SuggestPotentialCollaboratorsInputSchema},
  output: {schema: SuggestPotentialCollaboratorsOutputSchema},
  prompt: `You are an AI assistant designed to suggest potential collaborators and funding sources for interdisciplinary initiatives.

  Given the following description of an interdisciplinary initiative, please provide a list of potential collaborators and funding sources.

  Initiative Description: {{{initiativeDescription}}}

  Format your response as a JSON object that conforms to the following schema:
  {
    "potentialCollaborators": ["Collaborator 1", "Collaborator 2", ...],
    "fundingSources": ["Funding Source 1", "Funding Source 2", ...]
  }

  Consider the initiative's goals, scope, and target audience when making your suggestions.
  `,
});

const suggestPotentialCollaboratorsFlow = ai.defineFlow(
  {
    name: 'suggestPotentialCollaboratorsFlow',
    inputSchema: SuggestPotentialCollaboratorsInputSchema,
    outputSchema: SuggestPotentialCollaboratorsOutputSchema,
  },
  async input => {
    const {output} = await suggestPotentialCollaboratorsPrompt(input);
    return output!;
  }
);
