
'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { applyStylePreset } from '@/ai/flows/apply-style-preset';
import { enhanceGeneratedImage } from '@/ai/flows/enhance-generated-image';
import { generateImageFromPrompt } from '@/ai/flows/generate-image-from-prompt';
import { generateImageFromReferences } from '@/ai/flows/generate-image-from-references';
import { enhancePrompt } from '@/ai/flows/enhance-prompt';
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
  const [negativePrompt, setNegativePrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<string>('4:3');
  const [faceReference, setFaceReference] = useState<string | null>(null);
  const [bodyReference, setBodyReference] = useState<string | null>(null);
  const [outfitReference, setOutfitReference] = useState<string | null>(null);

  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState<boolean>(false);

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
      }
    }
    loadInitialHistory();
  }, []);

  const handleGenerate = async (basePrompt: string) => {
    setIsLoading(true);
    setCurrentImage(null);
    try {
      let result;
      if (faceReference || bodyReference || outfitReference) {
        result = await generateImageFromReferences({
          prompt: basePrompt,
          faceImageUrl: faceReference,
          bodyImageUrl: bodyReference,
          outfitImageUrl: outfitReference,
          aspectRatio,
          negativePrompt,
        });
      } else {
        result = await generateImageFromPrompt({ prompt: basePrompt, aspectRatio, negativePrompt });
      }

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
    setIsLoading(true);
    setCurrentImage(null);
    try {
        const result = await applyStylePreset({ stylePreset: preset, aspectRatio, negativePrompt });
        const newImage: GeneratedImage = {
            id: new Date().toISOString(),
            prompt: presetPrompt,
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
            description: 'Could not generate image with the selected preset.',
        });
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleEnhancePrompt = async () => {
    if (!prompt) return;
    setIsEnhancingPrompt(true);
    try {
      const result = await enhancePrompt({ prompt });
      setPrompt(result.enhancedPrompt);
      toast({
        title: 'Prompt Enhanced',
        description: 'Your prompt has been improved by AI.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Enhancement Failed',
        description: 'Could not enhance the prompt. Please try again.',
      });
    } finally {
      setIsEnhancingPrompt(false);
    }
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

  const setFileReference = (file: File | null, setter: (value: string | null) => void) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setter(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setter(null);
    }
  };


  return (
    <div className="grid min-h-screen w-full md:grid-cols-[350px_1fr] lg:grid-cols-[400px_1fr] xl:grid-cols-[400px_1fr_300px]">
      <GenerationPanel
        prompt={prompt}
        setPrompt={setPrompt}
        negativePrompt={negativePrompt}
        setNegativePrompt={setNegativePrompt}
        aspectRatio={aspectRatio}
        setAspectRatio={setAspectRatio}
        onGenerate={() => handleGenerate(prompt)}
        onApplyPreset={handleApplyPreset}
        onEnhancePrompt={handleEnhancePrompt}
        isLoading={isLoading}
        isEnhancingPrompt={isEnhancingPrompt}
        setFaceReference={(file) => setFileReference(file, setFaceReference)}
        setBodyReference={(file) => setFileReference(file, setBodyReference)}
        setOutfitReference={(file) => setFileReference(file, setOutfitReference)}
      />
      <main className="flex flex-col bg-background">
        <Viewer
          image={currentImage}
          isLoading={isLoading}
          isEnhancing={isEnhancing}
          onEnhance={handleEnhance}
          aspectRatio={aspectRatio}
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
