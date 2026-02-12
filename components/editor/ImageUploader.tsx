"use client";

import { DragDropZone } from "@/components/ui/DragDropZone";

interface ImageUploaderProps {
  onImageReady: (src: string) => void;
  onUploadError: (message: string) => void;
}

export function ImageUploader({ onImageReady, onUploadError }: ImageUploaderProps) {
  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onerror = () => {
      onUploadError("Upload failed while reading your file. Please try another image.");
    };
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        onImageReady(result);
        return;
      }
      onUploadError("Upload failed. Please try a supported image type.");
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="editor-card space-y-2 rounded-2xl p-4">
      <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-muted">Upload</h2>
      <DragDropZone onFile={handleFile} onReject={onUploadError} />
    </section>
  );
}
