"use client";

import { Upload } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DragDropZoneProps {
  onFile: (file: File) => void;
}

export function DragDropZone({ onFile }: DragDropZoneProps) {
  const [active, setActive] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (file?.type.startsWith("image/")) onFile(file);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload image"
      className={cn(
        "rounded-2xl border border-dashed border-white/20 bg-panel p-5 text-sm text-muted",
        active && "border-accent/70 bg-accent/10 text-fg",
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
        <Upload className="h-5 w-5" />
        <p>Drop an image or click to browse.</p>
      </div>
    </div>
  );
}
