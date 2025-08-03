"use client";

import { useState, type FC } from 'react';
import { Copy, Lock, Unlock, Palette, Check } from 'lucide-react';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { hexToRgb, hexToHsl, rgbToHex, hslToRgb, getTextColor } from '@/lib/colors';

interface ColorSwatchProps {
  color: string;
  isLocked: boolean;
  onColorUpdate: (newColor: string) => void;
  onLockToggle: () => void;
}

const ColorValue: FC<{ label: string; value: string; hideLabelOnMobile?: boolean }> = ({ label, value, hideLabelOnMobile = false }) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopied(true);
    toast({ title: 'Copied!', description: `${label} ${value} copied to clipboard.` });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between text-xs">
        <span className={cn(
            "font-medium uppercase text-current/70",
            hideLabelOnMobile && "sm:inline hidden"
        )}>{label}</span>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy}>
            {copied ? <Check className="h-3 w-3 text-accent" /> : <Copy className="h-3 w-3" />}
        </Button>
      </div>
      <span className="font-mono text-sm">{value}</span>
    </div>
  );
};

export const ColorSwatch: FC<ColorSwatchProps> = ({ color, isLocked, onColorUpdate, onLockToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const textColor = getTextColor(color);
  const rgb = hexToRgb(color) ?? { r: 0, g: 0, b: 0 };
  const hsl = hexToHsl(color) ?? { h: 0, s: 0, l: 0 };

  const handleSliderChange = (type: 'h' | 's' | 'l') => (value: number[]) => {
    const newHsl = { ...hsl, [type]: value[0] };
    onColorUpdate(rgbToHex(hslToRgb(newHsl)));
  };

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHex = e.target.value.toUpperCase();
    if (/^#([0-9A-F]{3}){1,2}$/i.test(newHex)) {
      onColorUpdate(newHex);
    }
  };

  return (
    <div
      className="relative flex-1 flex flex-col justify-end w-full min-h-0 p-4 md:p-6 transition-colors duration-500 ease-in-out"
      style={{ backgroundColor: color, color: textColor }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative z-10">
        <div className={cn(
            "absolute bottom-full left-0 right-0 mb-4 flex justify-center gap-2 transition-opacity duration-200",
            (isHovered || isLocked) ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/30">
                <Palette className="h-5 w-5" style={{ color: textColor }} />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-4 space-y-4">
                <div className="space-y-2">
                    <Label>HEX</Label>
                    <Input value={color} onChange={handleHexChange} className="font-mono"/>
                </div>
                <div className="space-y-2">
                    <Label>Hue ({hsl.h})</Label>
                    <Slider value={[hsl.h]} max={360} step={1} onValueChange={handleSliderChange('h')} />
                </div>
                <div className="space-y-2">
                    <Label>Saturation ({hsl.s}%)</Label>
                    <Slider value={[hsl.s]} max={100} step={1} onValueChange={handleSliderChange('s')} />
                </div>
                <div className="space-y-2">
                    <Label>Lightness ({hsl.l}%)</Label>
                    <Slider value={[hsl.l]} max={100} step={1} onValueChange={handleSliderChange('l')} />
                </div>
            </PopoverContent>
          </Popover>

          <Button
            variant="ghost"
            size="icon"
            onClick={onLockToggle}
            className="h-10 w-10 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/30"
          >
            {isLocked ? (
                <Lock className="h-5 w-5" style={{ color: textColor }} />
            ) : (
                <Unlock className="h-5 w-5" style={{ color: textColor }} />
            )}
          </Button>
        </div>
        
        <div className="hidden md:block space-y-4 p-4 rounded-lg bg-black/20 backdrop-blur-sm">
            <ColorValue label="HEX" value={color} hideLabelOnMobile={true} />
            <ColorValue label="RGB" value={`${rgb.r.toFixed(0)}, ${rgb.g.toFixed(0)}, ${rgb.b.toFixed(0)}`} />
            <ColorValue label="HSL" value={`${hsl.h}, ${hsl.s}%, ${hsl.l}%`} />
        </div>
      </div>
    </div>
  );
};
