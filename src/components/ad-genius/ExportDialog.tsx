"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AdVariation } from "@/lib/types";
import { Download, FileImage, FileText, FileType, Loader2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type ExportDialogProps = {
  children: React.ReactNode;
  ad: AdVariation;
  adRef: HTMLDivElement;
};

export default function ExportDialog({ children, ad, adRef }: ExportDialogProps) {
  const [isExporting, setIsExporting] = useState<"image" | "pdf" | null>(null);
  const { toast } = useToast();

  const handleExportImage = async () => {
    setIsExporting("image");
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(adRef, { useCORS: true });
      const link = document.createElement("a");
      link.download = `${ad.headline.slice(0, 20).replace(/\s/g, "_")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      toast({ variant: "destructive", title: "Export Failed", description: "Could not export as image." });
    } finally {
      setIsExporting(null);
    }
  };

  const handleExportPdf = async () => {
    setIsExporting("pdf");
    try {
        const { jsPDF } = (await import("jspdf"));
        const html2canvas = (await import("html2canvas")).default;
        const canvas = await html2canvas(adRef, { useCORS: true });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${ad.headline.slice(0, 20).replace(/\s/g, '_')}.pdf`);
    } catch (error) {
        toast({ variant: "destructive", title: "Export Failed", description: "Could not export as PDF." });
    } finally {
        setIsExporting(null);
    }
  };

  const handleCopyText = () => {
    const textToCopy = `Headline: ${ad.headline}\n\nBody: ${ad.bodyText}`;
    navigator.clipboard.writeText(textToCopy);
    toast({ title: "Copied to Clipboard", description: "Ad copy has been copied." });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Export Your Ad</DialogTitle>
          <DialogDescription>
            Choose your desired format to export the ad.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Button onClick={handleExportImage} disabled={!!isExporting} variant="outline">
            {isExporting === 'image' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <FileImage className="mr-2 h-4 w-4" />
            )}
            Download as Image (.png)
          </Button>
          <Button onClick={handleExportPdf} disabled={!!isExporting} variant="outline">
            {isExporting === 'pdf' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <FileType className="mr-2 h-4 w-4" />
            )}
            Download as PDF
          </Button>
          <Button onClick={handleCopyText} disabled={!!isExporting} variant="outline">
            <Copy className="mr-2 h-4 w-4" />
            Copy Text
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
