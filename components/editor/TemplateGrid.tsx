import { MEME_TEMPLATES } from "@/lib/templates";
import { TemplateCard } from "@/components/editor/TemplateCard";

interface TemplateGridProps {
  selectedTemplateId: string;
  onSelect: (templateId: string, src: string) => void;
}

export function TemplateGrid({ selectedTemplateId, onSelect }: TemplateGridProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Templates</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {MEME_TEMPLATES.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={template.id === selectedTemplateId}
            onClick={() => onSelect(template.id, template.src)}
          />
        ))}
      </div>
    </section>
  );
}
