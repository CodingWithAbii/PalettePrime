
"use client";

import { useState, type FC } from 'react';
import { Copy, Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface CopyPaletteDialogProps {
  palette: string[];
}

const CodeBlock: FC<{ language: string; code: string }> = ({ language, code }) => {
    const { toast } = useToast();
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        toast({ title: 'Copied to clipboard!' });
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative">
            <pre className="bg-muted text-muted-foreground p-4 rounded-md text-sm overflow-x-auto">
                <code className={`language-${language}`}>{code}</code>
            </pre>
            <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2 h-7 w-7"
                onClick={handleCopy}
            >
                {copied ? <Check className="h-4 w-4 text-accent-foreground" /> : <Copy className="h-4 w-4" />}
            </Button>
        </div>
    );
};


export const CopyPaletteDialog: FC<CopyPaletteDialogProps> = ({ palette }) => {
  const formats = {
    hex: palette.join(', '),
    css: `:root {\n${palette.map((color, i) => `  --color-${i + 1}: ${color};`).join('\n')}\n}`,
    tailwind: `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
${palette.map((color, i) => `        'color-${i + 1}': '${color}',`).join('\n')}
      },
    },
  },
  plugins: [],
}`,
  };

  return (
    <Dialog>
       <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <DialogTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy Palette</span>
                    </Button>
                </DialogTrigger>
            </TooltipTrigger>
            <TooltipContent><p>Export palette</p></TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Export Palette</DialogTitle>
          <DialogDescription>
            Copy your generated palette in various formats.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex items-center space-x-2 pb-4">
            {palette.map((color, i) => (
                <div key={i} className="h-10 w-10 rounded-md border" style={{ backgroundColor: color }} />
            ))}
        </div>

        <Tabs defaultValue="hex" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hex">HEX</TabsTrigger>
            <TabsTrigger value="css">CSS</TabsTrigger>
            <TabsTrigger value="tailwind">Tailwind</TabsTrigger>
          </TabsList>
          <TabsContent value="hex">
            <CodeBlock language="text" code={formats.hex} />
          </TabsContent>
          <TabsContent value="css">
             <CodeBlock language="css" code={formats.css} />
          </TabsContent>
          <TabsContent value="tailwind">
            <CodeBlock language="javascript" code={formats.tailwind} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
