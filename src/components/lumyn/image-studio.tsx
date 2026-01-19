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
import { User } from 'firebase/auth';
import { Header } from './header';

export type GeneratedImage = {
  id: string;
  prompt: string;
  originalUrl: string;
  enhancedUrl?: string;
};

interface ImageStudioProps {
  user: User;
}

export function ImageStudio({ user }: ImageStudioProps) {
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
      const hasReferences = faceReference || bodyReference || outfitReference;

      if (hasReferences) {
        result = await generateImageFromReferences({
          prompt: basePrompt,
          faceImageUrl: faceReference,
          bodyImageUrl: bodyReference,
          outfitImageUrl: outfitReference,
          negativePrompt,
        });
      } else {
        result = await generateImageFromPrompt({ prompt: basePrompt, negativePrompt });
      }
      
      if (!result || !result.imageUrl) {
        throw new Error('Image generation failed to return a valid URL.');
      }
      
      if (result.isPlaceholder) {
        toast({
            variant: 'destructive',
            title: 'Billed Account Required',
            description: 'Image generation is only available on a billed plan. Showing a placeholder image instead.',
        });
      }

      const newImage: GeneratedImage = {
        id: new Date().toISOString(),
        prompt: basePrompt,
        originalUrl: result.imageUrl,
      };
      setCurrentImage(newImage);
      setHistory((prev) => [newImage, ...prev]);

      if (!result.isPlaceholder) {
        toast({
            title: 'Image Generated',
            description: 'Your vision has come to life.',
        });
      }

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate image. The free tier quota might be exceeded. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPreset = (preset: string) => {
    const presetPrompt = `A high-fashion, influencer-style image with a ${preset} theme.`;
    setPrompt(presetPrompt);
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
        description: 'Could not enhance the image. The free tier quota might be exceeded.',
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
        <Header user={user} />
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
