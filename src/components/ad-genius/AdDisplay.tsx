"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import AdCard from "./AdCard";
import { AdVariation } from "@/lib/types";
import { AlertCircle, PenLine } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

type AdDisplayProps = {
  isPending: boolean;
  adVariations: AdVariation[];
  error: string | null;
  selectedAd: AdVariation | null;
  onSelectAd: (ad: AdVariation) => void;
  onUpdateAd: (ad: AdVariation) => void;
  onRegenerateAd: (ad: AdVariation, feedback: string) => void;
  regeneratingId: string | null;
  adCardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
};

export default function AdDisplay({
  isPending,
  adVariations,
  error,
  selectedAd,
  onSelectAd,
  onUpdateAd,
  onRegenerateAd,
  regeneratingId,
  adCardRefs,
}: AdDisplayProps) {
  if (isPending) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[400px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-md mx-auto">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (adVariations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-full">
        <PenLine className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold font-headline text-foreground">
          Your Ads Will Appear Here
        </h2>
        <p className="text-muted-foreground mt-2">
          Fill out the form to generate your first set of ad variations.
        </p>
      </div>
    );
  }

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {adVariations.map((ad, index) => (
          <CarouselItem key={ad.id} className="md:basis-1/2">
            <div className="p-1">
              <AdCard
                ref={el => adCardRefs.current[index] = el}
                ad={ad}
                isSelected={selectedAd?.id === ad.id}
                isRegenerating={regeneratingId === ad.id}
                onSelect={() => onSelectAd(ad)}
                onUpdate={onUpdateAd}
                onRegenerate={onRegenerateAd}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
