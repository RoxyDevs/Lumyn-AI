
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
  negativePrompt: z.string().optional().describe('The negative prompt to exclude elements from the image.'),
});
export type ApplyStylePresetInput = z.infer<typeof ApplyStylePresetInputSchema>;

const ApplyStylePresetOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
});
export type ApplyStylePresetOutput = z.infer<typeof ApplyStylePresetOutputSchema>;

export async function applyStylePreset(input: ApplyStylePresetInput): Promise<ApplyStylePresetOutput> {
  return applyStylePresetFlow(input);
}

const applyStylePresetFlow = ai.defineFlow(
  {
    name: 'applyStylePresetFlow',
    inputSchema: ApplyStylePresetInputSchema,
    outputSchema: ApplyStylePresetOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: `Generate an image in the style of ${input.stylePreset}. Focus on capturing the essence of the style. ${input.negativePrompt ? `Exclude the following: ${input.negativePrompt}` : ''}`,
      model: 'googleai/gemini-2.5-flash-image-preview',
      config: {
        responseModalities: ['IMAGE'],
        safetySettings: [
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_ONLY_HIGH',
          },
        ],
      },
    });
    if (!media) {
      throw new Error('No image was generated.');
    }

    return {imageUrl: media.url};
  }
);
