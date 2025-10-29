
'use client';

import Image from 'next/image';
import { History } from 'lucide-react';
import type { GeneratedImage } from './image-studio';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

interface HistorySidebarProps {
  history: GeneratedImage[];
  currentImageId?: string | null;
  onSelectImage: (image: GeneratedImage) => void;
}

export function HistorySidebar({
  history,
  currentImageId,
  onSelectImage,
}: HistorySidebarProps) {
  return (
    <aside className="border-l bg-card hidden xl:flex flex-col">
      <div className="p-4 border-b">
        <h2 className="text-xl font-headline flex items-center gap-2">
          <History />
          Generation History
        </h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="grid grid-cols-2 gap-2 p-4">
          {history.length === 0 && (
            <p className="text-sm text-muted-foreground col-span-2 text-center mt-4">
              Your generated images will appear here.
            </p>
          )}
          {history.map((item) => (
            <button
              key={item.id}
              className={cn(
                'aspect-square rounded-lg overflow-hidden relative group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background',
                currentImageId === item.id && 'ring-2 ring-primary'
              )}
              onClick={() => onSelectImage(item)}
              aria-label={`View generated image with prompt: ${item.prompt}`}
            >
              <Image
                src={item.enhancedUrl || item.originalUrl}
                alt={item.prompt}
                fill
                sizes="(max-width: 1280px) 150px, 150px"
                className="object-cover transition-transform group-hover:scale-105"
                data-ai-hint="fashion accessory"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white text-xs p-2 line-clamp-2">
                  {item.prompt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
