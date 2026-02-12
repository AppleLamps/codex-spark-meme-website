"use client";

import { useEffect, useRef, useState } from "react";
import { Redo2, RotateCcw, Undo2 } from "lucide-react";
import { CanvasPreview } from "@/components/editor/CanvasPreview";
import { ExportBar } from "@/components/editor/ExportBar";
import { ImageUploader } from "@/components/editor/ImageUploader";
import { StylePanel } from "@/components/editor/StylePanel";
import { TemplateGrid } from "@/components/editor/TemplateGrid";
import { TextControls } from "@/components/editor/TextControls";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { useCanvas } from "@/hooks/useCanvas";
import { useExport } from "@/hooks/useExport";
import { useImageLoader } from "@/hooks/useImageLoader";
import { useMemeStore } from "@/hooks/useMemeStore";

type ToastState = {
  message: string;
  tone: "default" | "error";
};

export function EditorLayout() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const {
    selectedTemplateId,
    imageSrc,
    topText,
    bottomText,
    style,
    canUndo,
    canRedo,
    setTemplate,
    setImageSrc,
    setTopText,
    setBottomText,
    setStyle,
    undo,
    redo,
    resetMeme,
  } = useMemeStore();
  const { image, loading, error } = useImageLoader(imageSrc);
  useCanvas({ canvasRef, image, topText, bottomText, style });
  const { busy, copyToClipboard, downloadPng } = useExport(canvasRef);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const isMeta = event.ctrlKey || event.metaKey;
      if (!isMeta) return;

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      const isEditable = tag === "INPUT" || tag === "TEXTAREA" || Boolean(target?.isContentEditable);
      if (isEditable) return;

      if (key === "z") {
        event.preventDefault();
        if (event.shiftKey || event.altKey) {
          if (!canRedo) return;
          redo();
          setToast({ message: "Redid change.", tone: "default" });
          return;
        }

        if (!canUndo) return;
        undo();
        setToast({ message: "Undid change.", tone: "default" });
        return;
      }

      if (key === "y") {
        event.preventDefault();
        if (!canRedo) return;
        redo();
        setToast({ message: "Redid change.", tone: "default" });
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [canRedo, canUndo, redo, undo]);

  const runAction = async (action: Promise<string>) => {
    try {
      setToast({ message: await action, tone: "default" });
    } catch {
      setToast({ message: "Action failed.", tone: "error" });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 md:py-9">
      <div className="editor-card mb-5 rounded-2xl p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="spot-tag">Meme Studio</p>
            <h1 className="display mt-2 text-5xl leading-[0.9] sm:text-6xl">EDIT YOUR NEXT POST</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Choose a template, upload your image, tweak style, and export clean assets
              for every social platform.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className="gap-2"
              disabled={!canUndo}
              onClick={() => {
                undo();
                setToast({ message: "Undid change.", tone: "default" });
              }}
            >
              <Undo2 className="h-4 w-4" />
              Undo
            </Button>
            <Button
              type="button"
              className="gap-2 bg-accent text-bg"
              disabled={!canRedo}
              onClick={() => {
                redo();
                setToast({ message: "Redid change.", tone: "default" });
              }}
            >
              <Redo2 className="h-4 w-4" />
              Redo
            </Button>
            <Button
              type="button"
              className="gap-2 bg-panel text-fg ring-1 ring-line hover:bg-card"
              disabled={!canUndo && !canRedo}
              onClick={() => {
                resetMeme();
                setToast({ message: "Reset to default meme.", tone: "default" });
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>
          <p className="text-xs text-muted">
            Shortcuts: Ctrl/Cmd+Z undo, Shift+Ctrl/Cmd+Z redo.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.06fr]">
        <div className="order-2 space-y-4 lg:order-1">
          <TemplateGrid selectedTemplateId={selectedTemplateId} onSelect={setTemplate} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <ImageUploader
              onImageReady={setImageSrc}
              onUploadError={(message) => setToast({ message: `Upload error: ${message}`, tone: "error" })}
            />
            <TextControls
              topText={topText}
              bottomText={bottomText}
              onTopChange={setTopText}
              onBottomChange={setBottomText}
            />
          </div>
          <StylePanel style={style} onChange={setStyle} />
        </div>
        <div className="order-1 lg:order-2">
          <CanvasPreview canvasRef={canvasRef} loading={loading} error={error} />
          <ExportBar
            busy={busy}
            onDownload={() => void runAction(downloadPng(topText || "meme"))}
            onCopy={() => void runAction(copyToClipboard())}
          />
        </div>
      </div>
      <Toast message={toast?.message ?? null} tone={toast?.tone} />
    </section>
  );
}
