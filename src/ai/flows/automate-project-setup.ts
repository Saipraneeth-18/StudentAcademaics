'use server';

/**
 * @fileOverview Automates project setup tasks such as creating a timeline, assigning roles, and managing approvals.
 *
 * - automateProjectSetup - A function that handles the automated project setup process.
 * - AutomateProjectSetupInput - The input type for the automateProjectSetup function.
 * - AutomateProjectSetupOutput - The return type for the automateProjectSetup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateProjectSetupInputSchema = z.object({
  initiativeDescription: z
    .string()
    .describe('A description of the interdisciplinary initiative.'),
  departmentsInvolved: z
    .string()
    .describe(
      'A comma-separated list of departments involved in the initiative.'
    ),
  educatorName: z.string().describe('The name of the educator initiating the project.'),
});
export type AutomateProjectSetupInput = z.infer<typeof AutomateProjectSetupInputSchema>;

const AutomateProjectSetupOutputSchema = z.object({
  timeline: z.string().describe('A proposed timeline for the initiative.'),
  roles: z.string().describe('Suggested roles for participants in the initiative.'),
  approvalProcess: z
    .string()
    .describe('A description of the approval process required.'),
});
export type AutomateProjectSetupOutput = z.infer<typeof AutomateProjectSetupOutputSchema>;

export async function automateProjectSetup(
  input: AutomateProjectSetupInput
): Promise<AutomateProjectSetupOutput> {
  return automateProjectSetupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automateProjectSetupPrompt',
  input: {schema: AutomateProjectSetupInputSchema},
  output: {schema: AutomateProjectSetupOutputSchema},
  prompt: `You are an AI project management assistant specializing in setting up interdisciplinary academic initiatives. You will generate a timeline, suggest roles, and describe the approval process. Ensure that the approval process accounts for the departments involved.

Initiative Description: {{{initiativeDescription}}}
Departments Involved: {{{departmentsInvolved}}}
Educator Name: {{{educatorName}}}

Output in the following JSON format:
{
  "timeline": "...",
  "roles": "...",
  "approvalProcess": "..."
}
`,
});

const automateProjectSetupFlow = ai.defineFlow(
  {
    name: 'automateProjectSetupFlow',
    inputSchema: AutomateProjectSetupInputSchema,
    outputSchema: AutomateProjectSetupOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
