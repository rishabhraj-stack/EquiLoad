'use server';
/**
 * @fileOverview AI-driven overload balancing suggestions for faculty workload management.
 *
 * - aiSchedulerSuggestsOverloadBalancing - A function that provides AI-driven suggestions for rebalancing faculty workloads.
 * - AISchedulerSuggestsOverloadBalancingInput - The input type for the aiSchedulerSuggestsOverloadBalancing function.
 * - AISchedulerSuggestsOverloadBalancingOutput - The return type for the aiSchedulerSuggestsOverloadBalancing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISchedulerSuggestsOverloadBalancingInputSchema = z.object({
  facultyName: z.string().describe('The name of the faculty member requesting overload balancing suggestions.'),
  facultyWorkloadScore: z.number().describe('The current workload score of the faculty member.'),
  availableCourses: z.array(z.string()).describe('List of courses the faculty member is qualified to teach.'),
  facultySchedules: z.record(z.string(), z.any()).describe('A record of all faculty schedules and workload scores.'),
});
export type AISchedulerSuggestsOverloadBalancingInput = z.infer<typeof AISchedulerSuggestsOverloadBalancingInputSchema>;

const AISchedulerSuggestsOverloadBalancingOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      facultyMember: z.string().describe('The name of the faculty member who is overloaded.'),
      course: z.string().describe('The course that can be reassigned.'),
      reason: z.string().describe('The reason for the suggestion.'),
    })
  ).describe('A list of suggestions for overload balancing.'),
});
export type AISchedulerSuggestsOverloadBalancingOutput = z.infer<typeof AISchedulerSuggestsOverloadBalancingOutputSchema>;

export async function aiSchedulerSuggestsOverloadBalancing(input: AISchedulerSuggestsOverloadBalancingInput): Promise<AISchedulerSuggestsOverloadBalancingOutput> {
  return aiSchedulerSuggestsOverloadBalancingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSchedulerSuggestsOverloadBalancingPrompt',
  input: {schema: AISchedulerSuggestsOverloadBalancingInputSchema},
  output: {schema: AISchedulerSuggestsOverloadBalancingOutputSchema},
  prompt: `You are an AI assistant designed to suggest workload rebalancing options for faculty members in a college environment.

  Given the current faculty member's workload score ({facultyWorkloadScore}) and available courses they can teach, analyze the schedules and workload of other faculty members to identify potential overload situations.

  Suggest courses that the current faculty member ({facultyName}) can take over to alleviate the workload of overloaded colleagues.

  Consider the following faculty schedules and workloads:
  {{#each facultySchedules}}
  - {{key}}: Workload Score = {{this.facultyWorkloadScore}}, Courses = {{this.courses}}
  {{/each}}

  Available Courses for {facultyName}: {{availableCourses}}

  Provide a list of suggestions with the overloaded faculty member's name, the course that can be reassigned, and the reason for the suggestion.
  The suggestions should follow this format:
  {
   "suggestions": [
    {
     "facultyMember": "Name of Overloaded Faculty",
     "course": "Course Code",
     "reason": "Explanation for the suggestion"
    }
   ]
  }
  `,
});

const aiSchedulerSuggestsOverloadBalancingFlow = ai.defineFlow(
  {
    name: 'aiSchedulerSuggestsOverloadBalancingFlow',
    inputSchema: AISchedulerSuggestsOverloadBalancingInputSchema,
    outputSchema: AISchedulerSuggestsOverloadBalancingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
