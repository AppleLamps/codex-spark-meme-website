"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import { PREVIEW_SIZE } from "@/lib/defaults";
import { MemeStyle } from "@/types/meme";

interface UseCanvasInput {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  image: HTMLImageElement | null;
  topText: string;
  bottomText: string;
  style: MemeStyle;
}

export function useCanvas({ canvasRef, image, topText, bottomText, style }: UseCanvasInput) {
  const [ready, setReady] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const width = PREVIEW_SIZE.width;
      const height = PREVIEW_SIZE.height;
      canvas.width = width * 2;
      canvas.height = height * 2;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      drawCoverImage(ctx, image, width, height);
      drawTextBlock(ctx, topText, "top", width, height, style);
      drawTextBlock(ctx, bottomText, "bottom", width, height, style);
      setReady(true);
    }, 140);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [bottomText, canvasRef, image, style, topText]);

  return { ready };
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const scale = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;
  ctx.drawImage(image, x, y, drawWidth, drawHeight);
}

function drawTextBlock(
  ctx: CanvasRenderingContext2D,
  text: string,
  placement: "top" | "bottom",
  width: number,
  height: number,
  style: MemeStyle,
) {
  const value = text.trim();
  if (!value) return;
  const maxWidth = width * 0.92;
  const font = `${style.fontSize}px "${style.fontFamily}", sans-serif`;
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.lineJoin = "round";
  const lines = wrapText(ctx, value.toUpperCase(), maxWidth);
  const lineHeight = style.fontSize * 1.08;
  const margin = 24;
  const startY = placement === "top" ? margin : height - margin - lines.length * lineHeight;
  ctx.fillStyle = style.textColor;
  ctx.strokeStyle = style.strokeColor;
  ctx.lineWidth = style.strokeWidth;
  ctx.shadowColor = style.shadow ? "rgba(0,0,0,0.35)" : "transparent";
  ctx.shadowBlur = style.shadow ? 10 : 0;
  lines.forEach((line, index) => {
    const y = startY + index * lineHeight;
    ctx.strokeText(line, width / 2, y);
    ctx.fillText(line, width / 2, y);
  });
  ctx.shadowBlur = 0;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      return;
    }
    if (current) lines.push(current);
    current = word;
  });
  if (current) lines.push(current);
  return lines;
}
