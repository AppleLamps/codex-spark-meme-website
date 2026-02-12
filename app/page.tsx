import Link from "next/link";
import { Download, Palette, Upload } from "lucide-react";
import { ConversionHero } from "@/components/home/ConversionHero";

const steps = [
  {
    icon: Upload,
    title: "Pick Template Or Upload",
    detail: "Start with one of our meme classics or drop your own image instantly.",
  },
  {
    icon: Palette,
    title: "Style Captions Fast",
    detail: "Tune font, size, stroke, and colors with live updates on the preview canvas.",
  },
  {
    icon: Download,
    title: "Export And Share",
    detail: "Download high-quality PNGs or copy directly to clipboard for fast posting.",
  },
];

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <ConversionHero />

      <section id="how" className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="editor-card rounded-2xl p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-accent">
              <step.icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-black uppercase tracking-[0.05em]">{step.title}</h2>
            <p className="mt-2 text-sm text-muted">{step.detail}</p>
          </article>
        ))}
      </section>

      <section className="editor-card mt-8 grid gap-6 rounded-2xl p-6 md:mt-10 md:grid-cols-[1fr_auto] md:items-center md:px-8">
        <div>
          <p className="spot-tag">Built For Share Velocity</p>
          <h2 className="display mt-3 text-5xl leading-[0.92] sm:text-6xl">FROM IDEA TO POST IN 30 SECONDS</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            This experience is designed to feel premium while staying frictionless:
            zero account setup, instant previews, and exports that stay sharp on every
            platform.
          </p>
        </div>
        <Link
          href="/editor"
          className="inline-flex items-center justify-center rounded-xl bg-hot px-6 py-3 text-sm font-black uppercase tracking-[0.08em] text-white transition hover:brightness-110"
        >
          Open Meme Studio
        </Link>
      </section>
    </section>
  );
}
