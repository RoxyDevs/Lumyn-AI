'use server';

/**
 * @fileOverview A flow to apply a style preset to generate an image.
 *
 * - applyStylePreset - A function that applies a style preset to generate an image.
 * - ApplyStylePresetInput - The input type for the applyStylePreset function.
 * - ApplyStylePresetOutput - The return type for the applyStylePreset function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ApplyStylePresetInputSchema = z.object({
  stylePreset: z
    .string()
    .describe("The style preset to apply (e.g., 'luxury lifestyle', 'modern fashion', 'beach elegance', 'urban chic')."),
});
export type ApplyStylePresetInput = z.infer<typeof ApplyStylePresetInputSchema>;

const ApplyStylePresetOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
});
export type ApplyStylePresetOutput = z.infer<typeof ApplyStylePresetOutputSchema>;

export async function applyStylePreset(input: ApplyStylePresetInput): Promise<ApplyStylePresetOutput> {
  return applyStylePresetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'applyStylePresetPrompt',
  input: {schema: ApplyStylePresetInputSchema},
  output: {schema: ApplyStylePresetOutputSchema},
  prompt: `Generate an image in the style of {{{stylePreset}}}. Focus on capturing the essence of the style.
`,
});

const applyStylePresetFlow = ai.defineFlow(
  {
    name: 'applyStylePresetFlow',
    inputSchema: ApplyStylePresetInputSchema,
    outputSchema: ApplyStylePresetOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: prompt,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });
    if (!media) {
      throw new Error('No image was generated.');
    }

    return {imageUrl: media.url};
  }
);
