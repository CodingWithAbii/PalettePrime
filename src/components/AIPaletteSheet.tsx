"use client";

import { useState, type FC } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { suggestPaletteFromTheme, type SuggestPaletteFromThemeOutput } from "@/ai/flows/suggest-palette";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AIPaletteSheetProps {
  onPaletteSelect: (palette: string[]) => void;
}

const formSchema = z.object({
  theme: z.string().min(3, "Please describe a theme, e.g. 'ocean sunset'"),
});

export const AIPaletteSheet: FC<AIPaletteSheetProps> = ({ onPaletteSelect }) => {
  const [suggestions, setSuggestions] = useState<SuggestPaletteFromThemeOutput['palettes']>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      theme: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result = await suggestPaletteFromTheme({ theme: values.theme });
      if (result && result.palettes) {
        setSuggestions(result.palettes);
      } else {
        toast({ variant: "destructive", title: "Error", description: "Could not generate palettes. The AI may be unavailable." });
      }
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "An unexpected error occurred while generating palettes." });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSelect = (palette: string[]) => {
    onPaletteSelect(palette);
    setIsOpen(false);
    form.reset();
    setSuggestions([]);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button>
          <Sparkles className="md:mr-2 h-4 w-4" />
          <span className="hidden md:inline">AI Suggestions</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle>AI Palette Suggestions</SheetTitle>
          <SheetDescription>
            Describe a theme, and let AI generate color palettes for you.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="theme"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Theme Description</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., autumn forest, cyberpunk city" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Palettes
              </Button>
            </form>
          </Form>
        </div>

        <ScrollArea className="flex-1">
            <div className="space-y-4 pr-4">
                {suggestions.length > 0 && (
                    <h3 className="font-semibold text-muted-foreground">Click a palette to use it</h3>
                )}
                {suggestions.map((palette, i) => (
                <div key={i} className="cursor-pointer group" onClick={() => handleSelect(palette)}>
                    <div className="flex h-16 w-full rounded-lg overflow-hidden transition-transform group-hover:scale-105 shadow-md">
                    {palette.map((color, j) => (
                        <div key={j} style={{ backgroundColor: color }} className="flex-1" />
                    ))}
                    </div>
                </div>
                ))}
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
