import { LoaderCircle } from "lucide-react";

interface CanvasPreviewProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  loading: boolean;
  error: string | null;
}

export function CanvasPreview({ canvasRef, loading, error }: CanvasPreviewProps) {
  return (
    <section className="editor-card sticky top-24 rounded-2xl p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-muted">Live Preview</h2>
        <p className="text-xs text-muted">High-resolution canvas output</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-black/45">
        <canvas ref={canvasRef} className="mx-auto block h-auto max-w-full" aria-label="Meme preview canvas" />
      </div>
      {loading && (
        <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted">
          <LoaderCircle className="h-3 w-3 animate-spin" />
          Loading image...
        </p>
      )}
      {error && <p className="mt-3 text-xs text-hot">{error}</p>}
    </section>
  );
}
