"use client";

import { RefObject, useState } from "react";
import { toFileName } from "@/lib/utils";

export function useExport(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const [busy, setBusy] = useState(false);

  const downloadPng = async (label: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return "Canvas unavailable.";
    setBusy(true);
    const blob = await canvasToBlob(canvas);
    if (!blob) {
      setBusy(false);
      return "Could not generate PNG.";
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${toFileName(label)}.png`;
    link.click();
    URL.revokeObjectURL(url);
    setBusy(false);
    return "PNG downloaded.";
  };

  const copyToClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return "Canvas unavailable.";
    if (!navigator.clipboard || typeof window.ClipboardItem === "undefined") {
      return "Clipboard unsupported. Use Download PNG.";
    }
    setBusy(true);
    const blob = await canvasToBlob(canvas);
    if (!blob) {
      setBusy(false);
      return "Copy failed.";
    }
    await navigator.clipboard.write([new window.ClipboardItem({ "image/png": blob })]);
    setBusy(false);
    return "Image copied to clipboard.";
  };

  return { busy, downloadPng, copyToClipboard };
}

function canvasToBlob(canvas: HTMLCanvasElement) {
  return new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png", 1);
  });
}
