"use client";

import { Lightbulb, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import ExportDialog from "@/components/ad-genius/ExportDialog";
import { AdVariation } from "@/lib/types";

type HeaderProps = {
  selectedAd: AdVariation | null;
  selectedAdRef: HTMLDivElement | null;
};

export default function Header({ selectedAd, selectedAdRef }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-20 px-4 md:px-8 bg-background/80 backdrop-blur-sm border-b">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary text-primary-foreground">
          <Lightbulb className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tighter text-foreground font-headline">
          AdGenius
        </h1>
      </div>
      <div className="flex items-center gap-4">
        {selectedAd && selectedAdRef && (
          <ExportDialog ad={selectedAd} adRef={selectedAdRef}>
            <Button>
              <Download className="mr-2" />
              Export Ad
            </Button>
          </ExportDialog>
        )}
      </div>
    </header>
  );
}
