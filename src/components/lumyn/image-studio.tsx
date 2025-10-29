
'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { applyStylePreset } from '@/ai/flows/apply-style-preset';
import { enhanceGeneratedImage } from '@/ai/flows/enhance-generated-image';
import { generateImageFromPrompt } from '@/ai/flows/generate-image-from-prompt';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { GenerationPanel } from './generation-panel';
import { HistorySidebar } from './history-sidebar';
import { Viewer } from './viewer';

export type GeneratedImage = {
  id: string;
  prompt: string;
  originalUrl: string;
  enhancedUrl?: string;
};

export function ImageStudio() {
  const { toast } = useToast();
  const [prompt, setPrompt] = useState<string>('');
  
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);

  useEffect(() => {
    async function loadInitialHistory() {
      try {
        const response = await fetch('/placeholder-images.json');
        if (!response.ok) {
          throw new Error('Failed to fetch placeholder images');
        }
        const data: { placeholderImages: ImagePlaceholder[] } = await response.json();
        const initialHistory = data.placeholderImages.map((p) => ({
          id: p.id,
          prompt: p.description,
          originalUrl: p.imageUrl,
        }));
        setHistory(initialHistory);
      } catch (error) {
        console.error("Could not load initial image history:", error);
        toast({
          variant: 'destructive',
          title: 'Error Loading History',
          description: 'Could not load placeholder images.',
        });
      }
    }
    loadInitialHistory();
  }, [toast]);

  const handleGenerate = async (basePrompt: string) => {
    setIsLoading(true);
    setCurrentImage(null);
    try {
      const result = await generateImageFromPrompt({ prompt: basePrompt });
      const newImage: GeneratedImage = {
        id: new Date().toISOString(),
        prompt: basePrompt,
        originalUrl: result.imageUrl,
      };
      setCurrentImage(newImage);
      setHistory((prev) => [newImage, ...prev]);
      toast({
        title: 'Image Generated',
        description: 'Your vision has come to life.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate image. Please try a different prompt.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPreset = async (preset: string) => {
    const presetPrompt = `A high-fashion, influencer-style image with a ${preset} theme.`;
    setPrompt(presetPrompt);
    handleGenerate(presetPrompt);
  };

  const handleEnhance = async () => {
    if (!currentImage || isEnhancing) return;

    setIsEnhancing(true);
    try {
      const result = await enhanceGeneratedImage({
        photoDataUri: currentImage.enhancedUrl || currentImage.originalUrl,
      });
      const enhancedUrl = result.enhancedPhotoDataUri;

      if (!enhancedUrl) {
        throw new Error('Enhancement returned no image.');
      }

      const updatedImage = { ...currentImage, enhancedUrl };
      setCurrentImage(updatedImage);

      setHistory((prev) =>
        prev.map((h) => (h.id === currentImage.id ? updatedImage : h))
      );

      toast({
        title: 'Image Enhanced',
        description: 'The image has been refined with superior quality.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Enhancement Failed',
        description: 'Could not enhance the image. Please try again.',
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[350px_1fr] lg:grid-cols-[400px_1fr] xl:grid-cols-[400px_1fr_300px]">
      <GenerationPanel
        prompt={prompt}
        setPrompt={setPrompt}
        onGenerate={() => handleGenerate(prompt)}
        onApplyPreset={handleApplyPreset}
        isLoading={isLoading}
      />
      <main className="flex flex-col bg-background">
        <Viewer
          image={currentImage}
          isLoading={isLoading}
          isEnhancing={isEnhancing}
          onEnhance={handleEnhance}
        />
      </main>
      <HistorySidebar
        history={history}
        currentImageId={currentImage?.id}
        onSelectImage={(image) => {
          setCurrentImage(image);
          setPrompt(image.prompt);
        }}
      />
    </div>
  );
}
