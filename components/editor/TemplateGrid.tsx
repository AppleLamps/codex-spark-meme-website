"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { MEME_TEMPLATES, TEMPLATE_CATEGORIES } from "@/lib/templates";
import { TemplateCard } from "@/components/editor/TemplateCard";
import { cn } from "@/lib/utils";

interface TemplateGridProps {
  selectedTemplateId: string;
  onSelect: (templateId: string, src: string) => void;
}

export function TemplateGrid({ selectedTemplateId, onSelect }: TemplateGridProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const selectedTemplate = useMemo(
    () => MEME_TEMPLATES.find((template) => template.id === selectedTemplateId) ?? null,
    [selectedTemplateId],
  );

  const filteredTemplates = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MEME_TEMPLATES.filter((template) => {
      const inCategory = activeCategory === "All" || template.category === activeCategory;
      const inSearch =
        normalized.length === 0 ||
        template.name.toLowerCase().includes(normalized) ||
        template.category.toLowerCase().includes(normalized);
      return inCategory && inSearch;
    });
  }, [query, activeCategory]);

  const categories = ["All", ...TEMPLATE_CATEGORIES];
  const hasFilters = query.trim().length > 0 || activeCategory !== "All";
  const selectedOutsideFilter = Boolean(
    selectedTemplate && !filteredTemplates.some((template) => template.id === selectedTemplate.id),
  );
  const templatesToRender = selectedOutsideFilter && selectedTemplate
    ? [selectedTemplate, ...filteredTemplates]
    : filteredTemplates;

  return (
    <section className="editor-card space-y-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-muted">Templates</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted">
            {filteredTemplates.length}/{MEME_TEMPLATES.length} options
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="rounded-full border border-line bg-panel/45 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted transition hover:border-accent/45 hover:text-fg"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <label htmlFor="template-search" className="relative block">
        <span className="sr-only">Search templates</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          id="template-search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Search templates by name or category"
          className="w-full rounded-xl border border-line bg-panel py-2 pr-3 pl-9 text-sm"
        />
      </label>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap transition",
              activeCategory === category
                ? "border-primary/55 bg-primary/20 text-fg"
                : "border-line bg-panel/45 text-muted hover:border-accent/45 hover:text-fg",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {selectedOutsideFilter && (
        <p className="rounded-xl border border-primary/35 bg-primary/10 px-3 py-2 text-xs text-muted">
          Your selected template is pinned below because it does not match current filters.
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 pb-1 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {templatesToRender.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={template.id === selectedTemplateId}
            onClick={() => onSelect(template.id, template.src)}
          />
        ))}
        {filteredTemplates.length === 0 && (
          <p className="rounded-xl border border-line bg-panel/40 px-4 py-3 text-sm text-muted">
            No templates found. Try a different keyword or category.
          </p>
        )}
      </div>
    </section>
  );
}
