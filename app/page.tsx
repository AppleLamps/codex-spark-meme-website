import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-4 py-16">
      <div className="grid w-full gap-10 rounded-3xl border border-white/10 bg-card/80 p-8 shadow-soft md:grid-cols-[1.2fr_0.8fr] md:p-12">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1 text-sm text-accent">
            <Sparkles className="h-4 w-4" />
            Built for static hosting
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Turn any image into a meme in under ten seconds.
          </h1>
          <p className="max-w-xl text-lg text-muted">
            Pick a template, tweak text and styling, then export clean PNGs or copy
            directly to clipboard. No backend. No signup.
          </p>
          <Link
            href="/editor"
            className="inline-flex rounded-2xl bg-accent px-6 py-3 font-semibold text-black transition hover:brightness-110"
          >
            Open Meme Editor
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-6">
          <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-accent/30 blur-3xl" />
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Features</p>
          <ul className="mt-4 space-y-3 text-sm text-fg/90">
            <li>15+ built-in templates with fast horizontal browsing</li>
            <li>Drag-and-drop image upload with instant preview</li>
            <li>Canvas rendering at 2x for crisp retina exports</li>
            <li>Dark-first UI with one-tap light mode toggle</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
