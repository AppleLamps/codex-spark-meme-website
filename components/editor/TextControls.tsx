interface TextControlsProps {
  topText: string;
  bottomText: string;
  onTopChange: (value: string) => void;
  onBottomChange: (value: string) => void;
}

export function TextControls({
  topText,
  bottomText,
  onTopChange,
  onBottomChange,
}: TextControlsProps) {
  return (
    <section className="space-y-3 rounded-2xl border border-white/10 bg-card p-4">
      <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Text</h2>
      <label className="grid gap-2 text-sm">
        <span>Top text</span>
        <input
          className="rounded-xl border border-white/15 bg-panel px-3 py-2"
          value={topText}
          onChange={(event) => onTopChange(event.currentTarget.value)}
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span>Bottom text</span>
        <input
          className="rounded-xl border border-white/15 bg-panel px-3 py-2"
          value={bottomText}
          onChange={(event) => onBottomChange(event.currentTarget.value)}
        />
      </label>
    </section>
  );
}
