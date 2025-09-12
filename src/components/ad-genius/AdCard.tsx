"use client";

import React, { useState, useRef, forwardRef, useEffect } from "react";
import Image from "next/image";
import { AdVariation } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Image as ImageIcon, Upload } from "lucide-react";
import ImagePicker from "./ImagePicker";

type AdCardProps = {
  ad: AdVariation;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (ad: AdVariation) => void;
};

const AdCard = forwardRef<HTMLDivElement, AdCardProps>(({ ad, isSelected, onSelect, onUpdate }, ref) => {
  const [localAd, setLocalAd] = useState(ad);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalAd(ad);
  }, [ad]);

  const handleTextChange = (field: "headline" | "bodyText", value: string) => {
    const updatedAd = { ...localAd, [field]: value };
    setLocalAd(updatedAd);
    onUpdate(updatedAd);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedAd = { ...localAd, imageUrl: reader.result as string };
        setLocalAd(updatedAd);
        onUpdate(updatedAd);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageSelect = (imageUrl: string) => {
    const updatedAd = { ...localAd, imageUrl };
    setLocalAd(updatedAd);
    onUpdate(updatedAd);
  };

  return (
    <Card
      ref={ref}
      className={cn(
        "overflow-hidden transition-all duration-300 shadow-md hover:shadow-2xl",
        isSelected
          ? "ring-4 ring-primary ring-offset-2"
          : "ring-1 ring-border"
      )}
    >
      <CardContent className="p-0">
        <div className="relative aspect-square w-full group">
          <Image
            src={localAd.imageUrl}
            alt={localAd.imageSuggestion}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={localAd.imageSuggestion}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <h2
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => handleTextChange("headline", e.currentTarget.innerText)}
              className="text-3xl font-bold font-headline mb-2 outline-none focus:ring-2 focus:ring-white rounded-md p-1"
            >
              {localAd.headline}
            </h2>
            <p
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => handleTextChange("bodyText", e.currentTarget.innerText)}
              className="text-base outline-none focus:ring-2 focus:ring-white rounded-md p-1"
            >
              {localAd.bodyText}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start p-4 bg-card">
         <div className="flex justify-between w-full">
            <div className="flex gap-2">
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" /> Upload
                </Button>
                <ImagePicker onImageSelect={handleImageSelect}>
                    <Button variant="outline" size="sm">
                        <ImageIcon className="mr-2 h-4 w-4" /> Choose
                    </Button>
                </ImagePicker>
            </div>
             <Button size="sm" onClick={onSelect} variant={isSelected ? "secondary" : "default"}>
                <CheckCircle className="mr-2 h-4 w-4" /> {isSelected ? "Selected" : "Select Ad"}
            </Button>
         </div>
      </CardFooter>
    </Card>
  );
});

AdCard.displayName = "AdCard";
export default AdCard;
