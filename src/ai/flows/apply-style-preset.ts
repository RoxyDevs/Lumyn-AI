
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
  isPlaceholder: z.boolean().optional().describe('Indicates if the image is a placeholder due to API limitations.'),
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
  async (input) => {
    // CONTINGENCY: The Imagen API requires a billed account.
    // To prevent the app from crashing for free-tier users, we will return a placeholder.
    console.log('Imagen API requires a billed account. Returning a placeholder image.');
    const placeholderUrl = `https://picsum.photos/seed/${Math.random()}/1024/768`;
    return {
      imageUrl: placeholderUrl,
      isPlaceholder: true,
    };
  }
);
