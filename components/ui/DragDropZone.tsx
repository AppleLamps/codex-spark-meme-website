"use client";

import { Upload } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DragDropZoneProps {
  onFile: (file: File) => void;
  onReject?: (message: string) => void;
  maxSizeMb?: number;
}

export function DragDropZone({ onFile, onReject, maxSizeMb = 10 }: DragDropZoneProps) {
  const [active, setActive] = useState(false);
  const [rejection, setRejection] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const maxSizeBytes = maxSizeMb * 1024 * 1024;

  const handleFiles = (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      const message = "Only image files are supported (PNG, JPG, WEBP, GIF).";
      setRejection(message);
      onReject?.(message);
      return;
    }

    if (file.size > maxSizeBytes) {
      const message = `File is too large. Maximum size is ${maxSizeMb}MB.`;
      setRejection(message);
      onReject?.(message);
      return;
    }

    setRejection(null);
    onFile(file);
  };

  return (
    <div className="space-y-2">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload image"
        className={cn(
          "rounded-2xl border border-dashed border-line bg-panel p-5 text-sm text-muted transition",
          active && "border-accent/70 bg-accent/15 text-fg",
          rejection && "border-hot/65 bg-hot/10",
        )}
        onDragOver={(event) => {
          event.preventDefault();
          setActive(true);
        }}
        onDragLeave={() => setActive(false)}
        onDrop={(event) => {
          event.preventDefault();
          setActive(false);
          handleFiles(event.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          hidden
          accept="image/*"
          onChange={(event) => handleFiles(event.currentTarget.files)}
        />
        <div className="flex items-center gap-3">
          <Upload className="h-5 w-5 text-primary" />
          <p className="font-semibold">Drop an image or click to browse.</p>
        </div>
      </div>
      <p className={cn("text-xs text-muted", rejection && "text-hot")}>
        {rejection ?? `Supports PNG, JPG, WEBP, GIF up to ${maxSizeMb}MB.`}
      </p>
    </div>
  );
}
