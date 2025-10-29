
'use client';

import { Wand2, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from './icons';

interface GenerationPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  onApplyPreset: (preset: string) => void;
  isLoading: boolean;
}

const stylePresets = [
  'Luxury Lifestyle',
  'Modern Fashion',
  'Beach Elegance',
  'Urban Chic',
];

export function GenerationPanel({
  prompt,
  setPrompt,
  onGenerate,
  onApplyPreset,
  isLoading,
}: GenerationPanelProps) {
  return (
    <aside className="border-r bg-card hidden md:flex flex-col p-4">
      <div className="flex items-center gap-2 p-2 mb-4">
        <Logo className="w-8 h-8 text-primary" />
        <h1 className="text-2xl font-headline font-bold text-foreground">
          Lumyn AI
        </h1>
      </div>
      <Card className="flex-1 flex flex-col border-0 shadow-none">
        <CardContent className="p-2 flex-1 flex flex-col gap-6">
          <div className="grid gap-2">
            <Label htmlFor="prompt" className="text-lg font-headline">
              Describe your vision
            </Label>
            <Textarea
              id="prompt"
              placeholder="e.g., A stylish woman walking in Paris, Eiffel Tower in the background, golden hour"
              className="min-h-[120px] text-base"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <Button onClick={onGenerate} disabled={isLoading || !prompt}>
            <Wand2 className="mr-2" />
            {isLoading ? 'Generating...' : 'Generate Image'}
          </Button>

          <Separator />

          <div className="grid gap-3">
            <h3 className="text-lg font-headline flex items-center gap-2">
              <Palette />
              Style Presets
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {stylePresets.map((preset) => (
                <Button
                  key={preset}
                  variant="outline"
                  size="sm"
                  onClick={() => onApplyPreset(preset)}
                  disabled={isLoading}
                  className="h-12"
                >
                  {preset}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
