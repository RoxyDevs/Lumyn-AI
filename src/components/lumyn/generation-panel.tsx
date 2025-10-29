
'use client';

import { Wand2, Palette, UploadCloud, User, PersonStanding, Shirt, Ratio, Sparkles, MinusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from './icons';
import { Input } from '../ui/input';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface GenerationPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  negativePrompt: string;
  setNegativePrompt: (prompt: string) => void;
  aspectRatio: string;
  setAspectRatio: (aspectRatio: string) => void;
  onGenerate: () => void;
  onApplyPreset: (preset: string) => void;
  onEnhancePrompt: () => void;
  isLoading: boolean;
  isEnhancingPrompt: boolean;
  setFaceReference: (file: File | null) => void;
  setBodyReference: (file: File | null) => void;
  setOutfitReference: (file: File | null) => void;
}

const stylePresets = [
  'Luxury Lifestyle',
  'Modern Fashion',
  'Beach Elegance',
  'Urban Chic',
  'Vintage Glamour',
  'Streetwear Edge',
  'Bohemian Spirit',
  'Minimalist Scandi',
  'Athleisure Comfort',
  'Futuristic Techwear',
  'Golden Hour Glow',
  'Film Noir',
  'Cottagecore Dream',
  'Cyberpunk City',
  'Desert Mirage',
  'Royalcore Fantasy',
];

const imageFormats = [
    { label: 'Standard (4:3)', value: '4:3' },
    { label: 'Cuadrado / Post (1:1)', value: '1:1' },
    { label: 'Historia / Reel (9:16)', value: '9:16' },
    { label: 'Retrato (4:5)', value: '4:5' },
    { label: 'Horizontal / Portada (16:9)', value: '16:9' },
]

const FileInput = ({
  label,
  icon,
  onFileChange,
  disabled,
}: {
  label: string;
  icon: React.ReactNode;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
}) => {
  const [fileName, setFileName] = useState('');
  const id = `file-input-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="flex items-center gap-2">
        {icon}
        {label}
      </Label>
      <div className="flex items-center gap-2">
        <Input
          id={id}
          type="file"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setFileName(file ? file.name : '');
            onFileChange(file);
          }}
          accept="image/*"
          disabled={disabled}
        />
        <label htmlFor={id} className="flex-1">
          <Button variant="outline" className="w-full justify-start font-normal" asChild>
            <div className="truncate">
              <UploadCloud className="mr-2" />
              {fileName || 'Choose image...'}
            </div>
          </Button>
        </label>
      </div>
    </div>
  );
};


export function GenerationPanel({
  prompt,
  setPrompt,
  negativePrompt,
  setNegativePrompt,
  aspectRatio,
  setAspectRatio,
  onGenerate,
  onApplyPreset,
  onEnhancePrompt,
  isLoading,
  isEnhancingPrompt,
  setFaceReference,
  setBodyReference,
  setOutfitReference,
}: GenerationPanelProps) {
  return (
    <aside className="border-r bg-card hidden md:flex flex-col p-4">
      <div className="flex items-center justify-center p-2 mb-4">
        <Logo className="h-10" />
      </div>
      <Card className="flex-1 flex flex-col border-0 shadow-none">
        <CardContent className="p-2 flex-1 flex flex-col gap-6">
          <div className="grid gap-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="prompt" className="text-lg font-headline">
                Describe your vision
              </Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={onEnhancePrompt}
                disabled={isLoading || isEnhancingPrompt || !prompt}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {isEnhancingPrompt ? 'Enhancing...' : 'Enhance'}
              </Button>
            </div>
            <Textarea
              id="prompt"
              placeholder="e.g., A stylish woman walking in Paris, Eiffel Tower in the background, golden hour"
              className="min-h-[120px] text-base"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading || isEnhancingPrompt}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="negative-prompt" className="text-lg font-headline flex items-center gap-2">
              <MinusCircle />
              Negative Prompt
            </Label>
            <Textarea
              id="negative-prompt"
              placeholder="e.g., text, watermark, blurry, low quality"
              className="text-base"
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              disabled={isLoading || isEnhancingPrompt}
            />
          </div>

          <div className="grid gap-2">
             <Label htmlFor="aspect-ratio" className="text-lg font-headline flex items-center gap-2">
                <Ratio /> Formato de Imagen
             </Label>
              <Select value={aspectRatio} onValueChange={setAspectRatio} disabled={isLoading}>
                <SelectTrigger id="aspect-ratio">
                    <SelectValue placeholder="Select image format" />
                </SelectTrigger>
                <SelectContent>
                    {imageFormats.map(format => (
                        <SelectItem key={format.value} value={format.value}>{format.label}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>

          <Separator />

          <div className="grid gap-4">
             <h3 className="text-lg font-headline">Image References</h3>
             <FileInput label="Face Reference" icon={<User />} onFileChange={setFaceReference} disabled={isLoading} />
             <FileInput label="Body Reference" icon={<PersonStanding />} onFileChange={setBodyReference} disabled={isLoading} />
             <FileInput label="Outfit Reference" icon={<Shirt />} onFileChange={setOutfitReference} disabled={isLoading} />
          </div>


          <Button onClick={onGenerate} disabled={isLoading || !prompt} className="mt-auto">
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
                  className="h-12 text-xs"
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
