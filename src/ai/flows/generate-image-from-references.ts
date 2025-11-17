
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
    const mediaParts: any[] = [];
    
    let combinedPrompt = `Generate a full HD, hyper-realistic image. ${input.prompt}.`;

    if (input.faceImageUrl) {
        mediaParts.push({ media: { url: input.faceImageUrl } });
        combinedPrompt += "\n\nUse the first image as a reference for the person's face.";
    }
    if (input.bodyImageUrl) {
        mediaParts.push({ media: { url: input.bodyImageUrl } });
        combinedPrompt += "\nUse the second image as a reference for the person's body type and size.";
    }
    if (input.outfitImageUrl) {
        mediaParts.push({ media: { url: input.outfitImageUrl } });
        combinedPrompt += "\nUse the third image as a reference for the outfit.";
    }
    
    combinedPrompt += "\n\nCombine all these references to create a cohesive, single image of one person. The final image should be of the highest quality, appearing like a real photograph."
    if (input.negativePrompt) {
        combinedPrompt += `\n\nExclude the following: ${input.negativePrompt}`;
    }

    const promptForModel = [
        ...mediaParts,
        { text: combinedPrompt },
    ];
    
    // Use a model capable of handling multiple image inputs and creating a new image.
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: promptForModel,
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
        throw new Error("The model did not return an image.");
    }

    return { imageUrl: media.url! };
  }
);
