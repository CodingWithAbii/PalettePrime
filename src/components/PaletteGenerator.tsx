"use client";

import { useState, useEffect, useCallback } from "react";
import { Download, Upload, Shuffle, HelpCircle, Palette, Copy } from "lucide-react";

import { ColorSwatch } from "./ColorSwatch";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { generateRandomPalette } from "@/lib/colors";
import { AIPaletteSheet } from "./AIPaletteSheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CopyPaletteDialog } from "./CopyPaletteDialog";

export function PaletteGenerator() {
  const [palette, setPalette] = useState<string[]>([]);
  const [locked, setLocked] = useState<boolean[]>([]);
  const { toast } = useToast();

  const generatePalette = useCallback(() => {
    const newPalette = generateRandomPalette();
    setPalette((prevPalette) => {
        if (prevPalette.length === 0) return newPalette;
        return prevPalette.map((color, i) => (locked[i] ? color : newPalette[i]));
    });
  }, [locked]);

  useEffect(() => {
    const newPalette = generateRandomPalette();
    setPalette(newPalette);
    setLocked(new Array(newPalette.length).fill(false));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.code === "Space" && target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
        e.preventDefault();
        generatePalette();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [generatePalette]);

  const toggleLock = (index: number) => {
    setLocked(currentLocked => {
        const newLocked = [...currentLocked];
        newLocked[index] = !newLocked[index];
        return newLocked;
    });
  };

  const updateColor = (index: number, newColor: string) => {
    setPalette(currentPalette => {
        const newPalette = [...currentPalette];
        newPalette[index] = newColor;
        return newPalette;
    });
  };
  
  const handleAiPaletteSelect = (newPalette: string[]) => {
    setPalette(newPalette);
    setLocked(new Array(newPalette.length).fill(false));
    toast({ title: 'AI Palette applied!', description: 'The new palette has been set.' });
  }

  const savePalette = () => {
    const data = JSON.stringify({ palette, locked });
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "palette-prime.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "Palette Saved!", description: "The palette has been saved as a JSON file." });
  };
  
  const loadPalette = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.palette && Array.isArray(data.palette) && data.locked && Array.isArray(data.locked)) {
            setPalette(data.palette);
            setLocked(data.locked);
            toast({ title: "Palette Loaded!", description: "The palette has been loaded successfully." });
          } else {
             toast({ variant: "destructive", title: "Invalid File", description: "The selected file is not a valid palette file." });
          }
        } catch (error) {
           toast({ variant: "destructive", title: "Error Loading File", description: "Could not parse the palette file." });
        }
      };
      reader.readAsText(file);
      event.target.value = '';
    }
  };

  return (
    <div className="h-dvh w-screen flex flex-col bg-background text-foreground">
       <header className="p-4 border-b bg-card flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-3">
          <Palette className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold font-headline hidden sm:block">Palette Prime</h1>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
            <TooltipProvider>
                 <Tooltip>
                    <TooltipTrigger asChild>
                         <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground mr-4 p-2 rounded-md border">
                            <HelpCircle className="h-4 w-4" />
                            <span>Press SPACE to generate</span>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>You can also lock colors you like!</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>

            <Button variant="outline" onClick={generatePalette} size="icon" className="md:hidden">
                <Shuffle className="h-4 w-4"/>
                <span className="sr-only">Generate</span>
            </Button>
            <Button variant="outline" onClick={generatePalette} className="hidden md:inline-flex">
                <Shuffle className="md:mr-2 h-4 w-4"/>
                <span>Generate</span>
            </Button>
            <AIPaletteSheet onPaletteSelect={handleAiPaletteSelect} />
            <CopyPaletteDialog palette={palette} />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" onClick={savePalette}>
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Save Palette</span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent><p>Save as .json</p></TooltipContent>
              </Tooltip>
               <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" asChild>
                        <label htmlFor="load-palette-input" className="cursor-pointer flex items-center justify-center">
                            <Upload className="h-4 w-4" />
                            <input id="load-palette-input" type="file" accept=".json" className="sr-only" onChange={loadPalette}/>
                            <span className="sr-only">Load Palette</span>
                        </label>
                    </Button>
                </TooltipTrigger>
                <TooltipContent><p>Load .json file</p></TooltipContent>
              </Tooltip>
            </TooltipProvider>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {palette.map((color, i) => (
            <ColorSwatch
              key={`${color}-${i}`}
              color={color}
              isLocked={locked[i]}
              onLockToggle={() => toggleLock(i)}
              onColorUpdate={(newColor) => updateColor(i, newColor)}
            />
          ))}
      </main>
    </div>
  );
}
