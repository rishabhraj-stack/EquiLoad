'use server';

/**
 * @fileOverview AI-assisted suggestions for class coverage when a colleague is absent.
 *
 * - aiSchedulerFacultyCoverage - A function that provides intelligent, advisory suggestions for class coverage.
 * - AiSchedulerFacultyCoverageInput - The input type for the aiSchedulerFacultyCoverage function.
 * - AiSchedulerFacultyCoverageOutput - The return type for the aiSchedulerFacultyCoverage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSchedulerFacultyCoverageInputSchema = z.object({
  absentFacultyName: z.string().describe('The name of the absent faculty member.'),
  courseName: z.string().describe('The name of the course that needs coverage.'),
  classSchedule: z.string().describe('The schedule of the class that needs coverage (e.g., days and times).'),
  availableFaculty: z.array(z.string()).describe('A list of faculty members who are potentially available to cover the class.'),
});
export type AiSchedulerFacultyCoverageInput = z.infer<typeof AiSchedulerFacultyCoverageInputSchema>;

const AiSchedulerFacultyCoverageOutputSchema = z.object({
  suggestedFaculty: z.array(z.string()).describe('A list of faculty members suggested to cover the class, with reasoning.'),
  reasoning: z.string().describe('The reasoning behind the faculty suggestions.'),
});
export type AiSchedulerFacultyCoverageOutput = z.infer<typeof AiSchedulerFacultyCoverageOutputSchema>;

export async function aiSchedulerFacultyCoverage(input: AiSchedulerFacultyCoverageInput): Promise<AiSchedulerFacultyCoverageOutput> {
  return aiSchedulerFacultyCoverageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSchedulerFacultyCoveragePrompt',
  input: {schema: AiSchedulerFacultyCoverageInputSchema},
  output: {schema: AiSchedulerFacultyCoverageOutputSchema},
  prompt: `You are an AI assistant designed to provide intelligent, advisory suggestions for class coverage when a colleague is absent. Given the following information, suggest suitable faculty members to cover the class and provide reasoning for your suggestions.\n\nAbsent Faculty Name: {{{absentFacultyName}}}\nCourse Name: {{{courseName}}}\nClass Schedule: {{{classSchedule}}}\nAvailable Faculty: {{#each availableFaculty}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n\nConsider factors such as faculty expertise, current workload, and availability when making your suggestions. The suggestions should be advisory and prioritize faculty with lower workloads. Provide clear and concise reasoning for each suggested faculty member.\n\nFormat your output as a list of suggested faculty members with a brief explanation of why they are suitable. Also, provide a general reasoning section explaining the overall approach to the suggestions.\n\nSuggested Faculty:
Reasoning: `,
});

const aiSchedulerFacultyCoverageFlow = ai.defineFlow(
  {
    name: 'aiSchedulerFacultyCoverageFlow',
    inputSchema: AiSchedulerFacultyCoverageInputSchema,
    outputSchema: AiSchedulerFacultyCoverageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
