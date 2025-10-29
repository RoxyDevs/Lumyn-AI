'use server';

/**
 * @fileOverview A flow to enhance a user's text-to-image prompt.
 *
 * - enhancePrompt - A function that enhances a user's prompt.
 * - EnhancePromptInput - The input type for the enhancePrompt function.
 * - EnhancePromptOutput - The return type for the enhancePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhancePromptInputSchema = z.object({
  prompt: z.string().describe('The user-provided prompt to enhance.'),
});
export type EnhancePromptInput = z.infer<typeof EnhancePromptInputSchema>;

const EnhancePromptOutputSchema = z.object({
  enhancedPrompt: z.string().describe('The AI-enhanced prompt.'),
});
export type EnhancePromptOutput = z.infer<typeof EnhancePromptOutputSchema>;

export async function enhancePrompt(input: EnhancePromptInput): Promise<EnhancePromptOutput> {
  return enhancePromptFlow(input);
}

const enhancePromptSystemPrompt = `You are a professional prompt engineer for a text-to-image AI. Your task is to take a user's basic idea and transform it into a detailed, descriptive, and photorealistic prompt.

Guidelines:
- Expand on the user's concept with vivid details.
- Specify lighting conditions (e.g., golden hour, soft studio light, cinematic lighting).
- Describe the composition (e.g., wide shot, close-up, rule of thirds).
- Add details about the environment, atmosphere, and mood.
- Include keywords that lead to high-quality, hyper-realistic, full HD, or 8K results (e.g., 'photorealistic', 'hyperdetailed', '8k', 'DSLR', 'cinematic').
- Do NOT change the core subject of the user's prompt.
- The output should be only the new prompt text, without any preamble or explanation.`;

const enhancePromptFlow = ai.defineFlow(
  {
    name: 'enhancePromptFlow',
    inputSchema: EnhancePromptInputSchema,
    outputSchema: EnhancePromptOutputSchema,
  },
  async input => {
    const llmResponse = await ai.generate({
      prompt: input.prompt,
      model: 'googleai/gemini-2.5-flash',
      system: enhancePromptSystemPrompt,
    });

    const enhancedPrompt = llmResponse.text;
    return {enhancedPrompt};
  }
);
