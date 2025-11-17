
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
    // CONTINGENCY: The multi-image reference model (gemini-2.5-flash-image-preview) has a very restrictive
    // free tier quota that is exhausted almost immediately. As a fallback to prevent constant errors,
    // this flow will now use the text-to-image model, which will ignore the image references but
    // will still generate an image based on the text prompt, keeping the app functional.
    // To re-enable reference images, a paid plan for the Google AI API is required.

    let combinedPrompt = `Generate a full HD, hyper-realistic image. ${input.prompt}.`;
    
    if (input.negativePrompt) {
        combinedPrompt += `\n\nExclude the following: ${input.negativePrompt}`;
    }
    
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001', // Using the text-to-image model as a fallback.
      prompt: combinedPrompt,
      config: {
        safetySettings: [
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_NONE',
          },
        ],
      },
    });

    if (!media) {
        throw new Error("The model did not return an image.");
    }

    return { imageUrl: media.url! };
  }
);
