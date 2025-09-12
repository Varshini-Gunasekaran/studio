"use client";

import { useState, useTransition, useRef } from "react";
import type { AdVariation } from "@/lib/types";
import { generateAdsAction, regenerateAdAction, generateImageAction } from "@/app/actions";
import AdGeneratorForm from "@/components/ad-genius/AdGeneratorForm";
import AdDisplay from "@/components/ad-genius/AdDisplay";
import Header from "@/components/ad-genius/Header";
import { useToast } from "@/hooks/use-toast";
import type { AdCopyInput } from "@/ai/flows/generate-ad-copy-variations";

export default function Home() {
  const [isPending, startTransition] = useTransition();
  const [adVariations, setAdVariations] = useState<AdVariation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedAd, setSelectedAd] = useState<AdVariation | null>(null);
  const [lastInput, setLastInput] = useState<AdCopyInput | null>(null);
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const adCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { toast } = useToast();

  const handleGenerateAds = (data: AdCopyInput) => {
    setError(null);
    setAdVariations([]);
    setSelectedAd(null);
    setLastInput(data);
    startTransition(async () => {
      const result = await generateAdsAction(data);
      if (result.error) {
        setError(result.error);
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: result.error,
        });
      } else if (result.data) {
        const variationsWithPlaceholders = result.data.adVariations.map(
          (ad, index) => ({
            ...ad,
            id: `${Date.now()}-${index}`,
            imageUrl: `https://picsum.photos/seed/${
              Date.now() + index
            }/1080/1080?blur=10`,
          })
        );
        setAdVariations(variationsWithPlaceholders);

        // Now, generate images for each variation
        variationsWithPlaceholders.forEach(async (ad) => {
          const imageResult = await generateImageAction(ad.imageSuggestion);
          if (imageResult.data) {
            handleUpdateAd({...ad, imageUrl: imageResult.data.imageUrl});
          } else {
            console.error(
              `Failed to generate image for: ${ad.imageSuggestion}`
            );
          }
        });
      }
    });
  };

  const handleUpdateAd = (updatedAd: AdVariation) => {
    setAdVariations((prev) =>
      prev.map((ad) => (ad.id === updatedAd.id ? updatedAd : ad))
    );
    if (selectedAd?.id === updatedAd.id) {
      setSelectedAd(updatedAd);
    }
  };

  const handleRegenerateAd = (ad: AdVariation, feedback: string) => {
    if (!lastInput) return;
    setRegeneratingId(ad.id);
    startTransition(async () => {
      try {
        const result = await regenerateAdAction({
          originalHeadline: ad.headline,
          originalBodyText: ad.bodyText,
          feedback: feedback,
          productName: lastInput.productName,
          targetAudience: lastInput.targetAudience,
          desiredToneStyle: lastInput.toneStyle,
        });

        if (result.error) {
          toast({
            variant: "destructive",
            title: "Regeneration Failed",
            description: result.error,
          });
        } else if (result.data) {
          handleUpdateAd({
            ...ad,
            headline: result.data.regeneratedHeadline,
            bodyText: result.data.regeneratedBodyText,
          });
          toast({
            title: "Ad Regenerated!",
            description: "The ad copy has been updated with your feedback.",
          });
        }
      } finally {
        setRegeneratingId(null);
      }
    });
  };


  return (
    <div className="flex flex-col min-h-screen">
      <Header
        selectedAd={selectedAd}
        selectedAdRef={adCardRefs.current[adVariations.findIndex(ad => ad.id === selectedAd?.id)]}
      />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 p-4 md:p-8">
        <div className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-24">
            <AdGeneratorForm
              isPending={isPending}
              onSubmit={handleGenerateAds}
            />
          </div>
        </div>
        <div className="lg:col-span-8 xl:col-span-9">
          <AdDisplay
            isPending={isPending}
            adVariations={adVariations}
            error={error}
            selectedAd={selectedAd}
            onSelectAd={setSelectedAd}
            onUpdateAd={handleUpdateAd}
            onRegenerateAd={handleRegenerateAd}
            regeneratingId={regeneratingId}
            adCardRefs={adCardRefs}
          />
        </div>
      </main>
    </div>
  );
}
