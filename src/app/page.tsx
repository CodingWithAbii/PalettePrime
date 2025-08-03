import { PaletteGenerator } from "@/components/PaletteGenerator";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <>
      <PaletteGenerator />
      <Toaster />
    </>
  );
}
