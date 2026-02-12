"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Megaphone, Users, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const personas = [
  {
    id: "creator",
    label: "Creators",
    icon: WandSparkles,
    kicker: "For Content Creators",
    headline: ["MAKE", "SCROLL-STOPPING MEMES"],
    copy:
      "Go from idea to post in under a minute with clean templates, fast caption controls, and export quality that holds up on every feed.",
    cta: "Create My Meme",
  },
  {
    id: "brand",
    label: "Brand Teams",
    icon: Megaphone,
    kicker: "For Marketing Teams",
    headline: ["TURN TRENDS", "INTO CAMPAIGNS"],
    copy:
      "Launch reactive meme content without waiting on design handoffs. Keep voice, style, and timing aligned with your audience.",
    cta: "Launch Campaign Meme",
  },
  {
    id: "community",
    label: "Communities",
    icon: Users,
    kicker: "For Community Managers",
    headline: ["REPLY FASTER", "WITH BETTER MEMES"],
    copy:
      "Keep chats active and social replies sharp with a meme workflow built for speed, relevance, and personality.",
    cta: "Open Community Studio",
  },
] as const;

const showcases = [
  { src: "/templates/template-01.svg", label: "Reaction Ready" },
  { src: "/templates/template-08.svg", label: "Workplace Chaos" },
  { src: "/templates/template-12.svg", label: "Hot Take Energy" },
];

export function ConversionHero() {
  const [activePersonaId, setActivePersonaId] = useState<(typeof personas)[number]["id"]>("creator");
  const activePersona = useMemo(
    () => personas.find((persona) => persona.id === activePersonaId) ?? personas[0],
    [activePersonaId],
  );

  return (
    <div className="editor-card pulse-border outline-grid rise-in relative overflow-hidden rounded-[1.8rem] px-6 py-8 md:px-10 md:py-12">
      <div className="absolute -top-20 right-2 h-44 w-44 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute -bottom-24 -left-8 h-52 w-52 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="spot-tag">{activePersona.kicker}</p>

          <div className="flex flex-wrap gap-2">
            {personas.map((persona) => (
              <button
                key={persona.id}
                type="button"
                onClick={() => setActivePersonaId(persona.id)}
                aria-pressed={activePersonaId === persona.id}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition",
                  activePersonaId === persona.id
                    ? "border-primary/55 bg-primary/20 text-fg"
                    : "border-line bg-panel/45 text-muted hover:border-accent/45 hover:text-fg",
                )}
              >
                <persona.icon className="h-3.5 w-3.5" />
                {persona.label}
              </button>
            ))}
          </div>

          <h1 className="display text-6xl leading-[0.9] text-fg sm:text-7xl md:text-8xl">
            <span className="block">{activePersona.headline[0]}</span>
            <span className="block">{activePersona.headline[1]}</span>
          </h1>

          <p className="max-w-xl text-base text-muted sm:text-lg">{activePersona.copy}</p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/editor"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-black uppercase tracking-[0.08em] text-bg transition hover:brightness-110"
            >
              {activePersona.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center rounded-xl border border-line bg-panel/70 px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent/45"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {showcases.map((item) => (
            <article key={item.label} className="frost-panel rounded-2xl p-3">
              <div className="overflow-hidden rounded-xl border border-line">
                <Image src={item.src} alt={item.label} width={560} height={300} className="h-36 w-full object-cover" />
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted">{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
