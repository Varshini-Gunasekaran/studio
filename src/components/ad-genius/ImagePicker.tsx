"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "@/lib/utils";
import { useState } from "react";

type ImagePickerProps = {
  children: React.ReactNode;
  onImageSelect: (imageUrl: string) => void;
};

export default function ImagePicker({ children, onImageSelect }: ImagePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Choose a Stock Image</DialogTitle>
          <DialogDescription>
            Select a background image for your ad.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {PlaceHolderImages.map((image) => (
                <div
                key={image.id}
                className="relative aspect-square rounded-md overflow-hidden cursor-pointer group"
                onClick={() => {
                    onImageSelect(image.imageUrl);
                    setIsOpen(false);
                }}
                >
                <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    data-ai-hint={image.imageHint}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>
            ))}
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
