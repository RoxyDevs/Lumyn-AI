'use client';

import Image from 'next/image';
import { Download, Sparkles, Image as ImageIcon } from 'lucide-react';
import type { GeneratedImage } from './image-studio';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { cn } from '@/lib/utils';
import { Logo } from './icons';

interface ViewerProps {
  image: GeneratedImage | null;
  isLoading: boolean;
  isEnhancing: boolean;
  onEnhance: () => void;
  aspectRatio?: string;
}

function getAspectRatioClass(aspectRatio: string | undefined) {
    switch (aspectRatio) {
        case '1:1':
            return 'aspect-square';
        case '9:16':
            return 'aspect-[9/16]';
        case '3:4':
            return 'aspect-[3/4]';
        case '16:9':
            return 'aspect-video';
        case '4:3':
        default:
            return 'aspect-[4/3]';
    }
}

export function Viewer({
  image,
  isLoading,
  isEnhancing,
  onEnhance,
  aspectRatio = '4:3',
}: ViewerProps) {
  const displayUrl = image?.enhancedUrl || image?.originalUrl;

  const handleDownload = () => {
    if (!displayUrl) return;
    const link = document.createElement('a');
    link.href = displayUrl;
    link.download = `lumyn-ai-${image?.id || Date.now()}.png`;
    // For external URLs, this will navigate. For data URIs, it will download.
    // A server-side proxy would be needed for force-downloading external URLs.
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const aspectRatioClass = getAspectRatioClass(aspectRatio);

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 gap-6">
      <div className="flex-1 flex items-center justify-center">
        <Card className={cn("w-full max-w-3xl flex items-center justify-center relative overflow-hidden shadow-lg", aspectRatioClass)}>
          {isLoading && !image && (
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-4"
              aria-live="polite"
              aria-busy="true"
            >
              <Skeleton className="w-full h-full" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
                <p className="text-white text-lg font-semibold animate-pulse">
                  Generating your vision...
                </p>
              </div>
            </div>
          )}
          {!isLoading && !image && (
            <div className="text-center text-muted-foreground p-8 flex flex-col items-center">
              <Logo className="h-16 w-auto mb-4" />
              <h2 className="text-2xl font-headline mb-2 text-foreground">
                Welcome to Lumyn AI
              </h2>
              <p>
                Describe your idea or select a style preset to begin creating.
              </p>
            </div>
          )}
          {displayUrl && (
            <>
              <Image
                key={displayUrl}
                src={displayUrl}
                alt={image?.prompt || 'AI generated image'}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                className="object-contain animate-in fade-in"
              />
              {image.enhancedUrl && (
                <Badge
                  variant="secondary"
                  className="absolute top-4 right-4 bg-primary/20 text-primary-foreground border-primary"
                >
                  <Sparkles className="w-4 h-4 mr-1.5" />
                  Enhanced
                </Badge>
              )}
            </>
          )}
        </Card>
      </div>

      {image && (
        <Card className="w-full max-w-3xl mx-auto">
          <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
            <p className="text-sm text-muted-foreground flex-1 truncate">
              <span className="font-semibold text-foreground">Prompt:</span>{' '}
              {image.prompt}
            </p>
            <Separator orientation="vertical" className="h-8 hidden sm:block" />
            <div className="flex gap-2 self-start sm:self-center">
              <Button
                variant="secondary"
                onClick={onEnhance}
                disabled={isEnhancing || !!image.enhancedUrl}
              >
                <Sparkles className="mr-2" />
                {isEnhancing ? 'Enhancing...' : 'Enhance'}
              </Button>
              <Button onClick={handleDownload} disabled={!displayUrl}>
                <Download className="mr-2" />
                Download
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
