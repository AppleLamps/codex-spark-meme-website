import { LoaderCircle } from "lucide-react";

interface CanvasPreviewProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  loading: boolean;
  error: string | null;
}

export function CanvasPreview({ canvasRef, loading, error }: CanvasPreviewProps) {
  return (
    <section className="sticky top-24 rounded-2xl border border-white/10 bg-card p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-muted">Preview</h2>
      <div className="overflow-hidden rounded-2xl bg-black/50">
        <canvas ref={canvasRef} className="mx-auto block h-auto max-w-full" aria-label="Meme preview canvas" />
      </div>
      {loading && (
        <p className="mt-2 inline-flex items-center gap-2 text-xs text-muted">
          <LoaderCircle className="h-3 w-3 animate-spin" />
          Loading image...
        </p>
      )}
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </section>
  );
}
