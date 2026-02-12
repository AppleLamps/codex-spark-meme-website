export function Footer() {
  return (
    <footer className="border-t border-line/60 py-8">
      <div className="mx-auto grid max-w-6xl gap-3 px-4 text-sm text-muted md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="display text-2xl leading-none text-fg">MemeForge Studio</p>
          <p className="mt-1">Create, caption, export, and post. Everything runs in your browser.</p>
        </div>
        <p className="text-xs uppercase tracking-[0.2em]">No signup. No watermark. Fast exports.</p>
      </div>
    </footer>
  );
}
