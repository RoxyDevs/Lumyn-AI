
'use server';

/**
 * @fileOverview AI-powered image enhancement flow using GFPGAN and Real-ESRGAN.
 *
 * - enhanceGeneratedImage - A function that enhances a generated image.
 * - EnhanceGeneratedImageInput - The input type for the enhanceGeneratedImage function.
 * - EnhanceGeneratedImageOutput - The return type for the enhanceGeneratedImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceGeneratedImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'The generated image to enhance, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  
    ),
});
export type EnhanceGeneratedImageInput = z.infer<typeof EnhanceGeneratedImageInputSchema>;

const EnhanceGeneratedImageOutputSchema = z.object({
  enhancedPhotoDataUri: z.string().describe('The enhanced image as a data URI.'),
});
export type EnhanceGeneratedImageOutput = z.infer<typeof EnhanceGeneratedImageOutputSchema>;

export async function enhanceGeneratedImage(input: EnhanceGeneratedImageInput): Promise<EnhanceGeneratedImageOutput> {
  return enhanceGeneratedImageFlow(input);
}

const enhanceGeneratedImageFlow = ai.defineFlow(
  {
    name: 'enhanceGeneratedImageFlow',
    inputSchema: EnhanceGeneratedImageInputSchema,
    outputSchema: EnhanceGeneratedImageOutputSchema,
  },
  async input => {
    // Directly use the Gemini 2.5 Flash Image model for image enhancement
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: 'enhance the details and upscale the image quality'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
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
      throw new Error('Image enhancement failed: No media returned from the model.');
    }

    return {enhancedPhotoDataUri: media.url!};
  }
);
