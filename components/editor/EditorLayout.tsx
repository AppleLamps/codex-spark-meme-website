"use client";

import { useEffect, useRef, useState } from "react";
import { CanvasPreview } from "@/components/editor/CanvasPreview";
import { ExportBar } from "@/components/editor/ExportBar";
import { ImageUploader } from "@/components/editor/ImageUploader";
import { StylePanel } from "@/components/editor/StylePanel";
import { TemplateGrid } from "@/components/editor/TemplateGrid";
import { TextControls } from "@/components/editor/TextControls";
import { Toast } from "@/components/ui/Toast";
import { useCanvas } from "@/hooks/useCanvas";
import { useExport } from "@/hooks/useExport";
import { useImageLoader } from "@/hooks/useImageLoader";
import { useMemeStore } from "@/hooks/useMemeStore";

export function EditorLayout() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const {
    selectedTemplateId,
    imageSrc,
    topText,
    bottomText,
    style,
    setTemplate,
    setImageSrc,
    setTopText,
    setBottomText,
    setStyle,
  } = useMemeStore();
  const { image, loading, error } = useImageLoader(imageSrc);
  useCanvas({ canvasRef, image, topText, bottomText, style });
  const { busy, copyToClipboard, downloadPng } = useExport(canvasRef);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const runAction = async (action: Promise<string>) => {
    try {
      setToast(await action);
    } catch {
      setToast("Action failed.");
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        <div className="order-2 space-y-4 lg:order-1">
          <TemplateGrid selectedTemplateId={selectedTemplateId} onSelect={setTemplate} />
          <ImageUploader onImageReady={setImageSrc} />
          <TextControls
            topText={topText}
            bottomText={bottomText}
            onTopChange={setTopText}
            onBottomChange={setBottomText}
          />
          <StylePanel style={style} onChange={setStyle} />
          <ExportBar
            busy={busy}
            onDownload={() => void runAction(downloadPng(topText || "meme"))}
            onCopy={() => void runAction(copyToClipboard())}
          />
        </div>
        <div className="order-1 lg:order-2">
          <CanvasPreview canvasRef={canvasRef} loading={loading} error={error} />
        </div>
      </div>
      <Toast message={toast} />
    </section>
  );
}
