
'use server';
/**
 * @fileOverview Generates an image based on a text prompt.
 *
 * - generateImageFromPrompt - A function that handles the image generation process.
 * - GenerateImageFromPromptInput - The input type for the generateImageFromPrompt function.
 * - GenerateImageFromPromptOutput - The return type for the generateImageFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageFromPromptInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate an image from.'),
  negativePrompt: z.string().optional().describe('The negative prompt to exclude elements from the image.'),
});
export type GenerateImageFromPromptInput = z.infer<typeof GenerateImageFromPromptInputSchema>;

const GenerateImageFromPromptOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
  isPlaceholder: z.boolean().optional().describe('Indicates if the image is a placeholder due to API limitations.'),
});
export type GenerateImageFromPromptOutput = z.infer<typeof GenerateImageFromPromptOutputSchema>;

export async function generateImageFromPrompt(input: GenerateImageFromPromptInput): Promise<GenerateImageFromPromptOutput> {
  return generateImageFromPromptFlow(input);
}

const generateImageFromPromptFlow = ai.defineFlow(
  {
    name: 'generateImageFromPromptFlow',
    inputSchema: GenerateImageFromPromptInputSchema,
    outputSchema: GenerateImageFromPromptOutputSchema,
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
