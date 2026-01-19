
'use server';
/**
 * @fileOverview Generates an image based on multiple image references and a text prompt.
 *
 * - generateImageFromReferences - A function that handles the image generation process.
 * - GenerateImageFromReferencesInput - The input type for the generateImageFromReferences function.
 * - GenerateImageFromReferencesOutput - The return type for the generateImageFromReferences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageFromReferencesInputSchema = z.object({
  prompt: z.string().describe('The text prompt to guide the image generation.'),
  faceImageUrl: z.string().nullable().describe('A data URI of the face reference image.'),
  bodyImageUrl: z.string().nullable().describe('A data URI of the body reference image.'),
  outfitImageUrl: z.string().nullable().describe('A data URI of the outfit reference image.'),
  negativePrompt: z.string().optional().describe('The negative prompt to exclude elements from the image.'),
});
export type GenerateImageFromReferencesInput = z.infer<typeof GenerateImageFromReferencesInputSchema>;

const GenerateImageFromReferencesOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
  isPlaceholder: z.boolean().optional().describe('Indicates if the image is a placeholder due to API limitations.'),
});
export type GenerateImageFromReferencesOutput = z.infer<typeof GenerateImageFromReferencesOutputSchema>;

export async function generateImageFromReferences(input: GenerateImageFromReferencesInput): Promise<GenerateImageFromReferencesOutput> {
  return generateImageFromReferencesFlow(input);
}

const generateImageFromReferencesFlow = ai.defineFlow(
  {
    name: 'generateImageFromReferencesFlow',
    inputSchema: GenerateImageFromReferencesInputSchema,
    outputSchema: GenerateImageFromReferencesOutputSchema,
  },
  async (input) => {
    // CONTINGENCY: The Imagen API and multi-image reference models require a billed account
    // or have very restrictive free tiers. To prevent the app from crashing,
    // we will return a placeholder image and a flag.
    console.log('Image generation API requires a billed account. Returning a placeholder image.');
    const placeholderUrl = `https://picsum.photos/seed/${Math.random()}/1024/768`;
    return {
      imageUrl: placeholderUrl,
      isPlaceholder: true,
    };
  }
);
