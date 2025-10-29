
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
  aspectRatio: z.string().optional().describe('The aspect ratio for the generated image.'),
  negativePrompt: z.string().optional().describe('The negative prompt to exclude elements from the image.'),
});
export type GenerateImageFromPromptInput = z.infer<typeof GenerateImageFromPromptInputSchema>;

const GenerateImageFromPromptOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
});
export type GenerateImageFromPromptOutput = z.infer<typeof GenerateImageFromPromptOutputSchema>;

export async function generateImageFromPrompt(input: GenerateImageFromPromptInput): Promise<GenerateImageFromPromptOutput> {
  return generateImageFromPromptFlow(input);
}

const generateImageFromPromptPrompt = ai.definePrompt({
  name: 'generateImageFromPromptPrompt',
  input: {schema: GenerateImageFromPromptInputSchema},
  output: {schema: GenerateImageFromPromptOutputSchema},
  prompt: `Generate an image based on the following prompt:\n\n{{{prompt}}}`, 
});

const generateImageFromPromptFlow = ai.defineFlow(
  {
    name: 'generateImageFromPromptFlow',
    inputSchema: GenerateImageFromPromptInputSchema,
    outputSchema: GenerateImageFromPromptOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.school-flash-image-preview',
      prompt: `${input.prompt} ${input.negativePrompt ? `Exclude the following: ${input.negativePrompt}` : ''}`,
      config: {
        aspectRatio: input.aspectRatio,
        responseModalities: ['IMAGE'],
      },
    });

    return {imageUrl: media.url!};
  }
);
