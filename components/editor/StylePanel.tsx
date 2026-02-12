"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { ColorPicker } from "@/components/ui/ColorPicker";
import { Select } from "@/components/ui/Select";
import { Slider } from "@/components/ui/Slider";
import { MEME_FONTS } from "@/lib/fonts";
import { MemeStyle } from "@/types/meme";

interface StylePanelProps {
  style: MemeStyle;
  onChange: (style: Partial<MemeStyle>) => void;
}

export function StylePanel({ style, onChange }: StylePanelProps) {
  const [open, setOpen] = useState(true);

  return (
    <section className="editor-card rounded-2xl p-4">
      <button
        type="button"
        className="flex w-full items-center justify-between"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle style panel"
      >
        <span className="text-sm font-bold uppercase tracking-[0.15em] text-muted">Style Controls</span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {open && (
        <div className="mt-4 grid gap-4">
          <Select
            label="Font family"
            value={style.fontFamily}
            options={MEME_FONTS}
            onChange={(value) => onChange({ fontFamily: value })}
          />
          <label className="grid gap-2 text-sm">
            <span className="text-muted">Font size: {style.fontSize}px</span>
            <Slider value={style.fontSize} min={24} max={88} onChange={(value) => onChange({ fontSize: value })} />
          </label>
          <ColorPicker label="Text color" value={style.textColor} onChange={(value) => onChange({ textColor: value })} />
          <ColorPicker label="Stroke color" value={style.strokeColor} onChange={(value) => onChange({ strokeColor: value })} />
          <label className="grid gap-2 text-sm">
            <span className="text-muted">Stroke width: {style.strokeWidth}px</span>
            <Slider value={style.strokeWidth} min={1} max={12} onChange={(value) => onChange({ strokeWidth: value })} />
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-line bg-panel"
              checked={style.shadow}
              onChange={(e) => onChange({ shadow: e.currentTarget.checked })}
            />
            <span className="text-muted">Enable text shadow</span>
          </label>
        </div>
      )}
    </section>
  );
}
