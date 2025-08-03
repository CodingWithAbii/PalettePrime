import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GithubLink() {
  return (
    <a
      href="https://github.com/CodingWithAbii/PalettePrime"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 left-4 z-50"
    >
      <Button variant="outline" className="bg-background backdrop-blur-sm shadow-md border-primary/20 hover:bg-black/5 transition-colors">
        <Github className="mr-2 h-4 w-4" />
        Get Code
      </Button>
    </a>
  );
}
