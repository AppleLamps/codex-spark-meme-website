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
    <section className="editor-card space-y-3 rounded-2xl p-4">
      <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-muted">Caption Text</h2>
      <label className="grid gap-2 text-sm">
        <span className="text-muted">Top text</span>
        <input
          className="rounded-xl border border-line bg-panel px-3 py-2 text-sm"
          value={topText}
          onChange={(event) => onTopChange(event.currentTarget.value)}
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-muted">Bottom text</span>
        <input
          className="rounded-xl border border-line bg-panel px-3 py-2 text-sm"
          value={bottomText}
          onChange={(event) => onBottomChange(event.currentTarget.value)}
        />
      </label>
    </section>
  );
}
