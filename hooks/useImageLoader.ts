"use client";

import { useEffect, useState } from "react";

interface UseImageLoaderResult {
  image: HTMLImageElement | null;
  loading: boolean;
  error: string | null;
}

interface LoadedImage {
  src: string;
  image: HTMLImageElement;
}

export function useImageLoader(src: string): UseImageLoaderResult {
  const [loaded, setLoaded] = useState<LoadedImage | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      setLoaded({ src, image: img });
      setFailedSrc(null);
    };
    img.onerror = () => {
      if (cancelled) return;
      setLoaded(null);
      setFailedSrc(src);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  const image = loaded?.src === src ? loaded.image : null;
  const error = failedSrc === src ? "Image failed to load." : null;
  const loading = Boolean(src) && !image && !error;

  return { image, loading, error };
}
