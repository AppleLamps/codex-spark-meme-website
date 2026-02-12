"use client";

import { DragDropZone } from "@/components/ui/DragDropZone";

interface ImageUploaderProps {
  onImageReady: (src: string) => void;
}

export function ImageUploader({ onImageReady }: ImageUploaderProps) {
  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") onImageReady(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Upload</h2>
      <DragDropZone onFile={handleFile} />
    </section>
  );
}
