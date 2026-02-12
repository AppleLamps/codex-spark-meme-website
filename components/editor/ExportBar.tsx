"use client";

import { Clipboard, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ExportBarProps {
  busy: boolean;
  onDownload: () => void;
  onCopy: () => void;
}

export function ExportBar({ busy, onDownload, onCopy }: ExportBarProps) {
  return (
    <div className="sticky bottom-4 z-10 mt-4 rounded-2xl border border-white/10 bg-card/95 p-3 backdrop-blur">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button className="w-full gap-2" onClick={onDownload} disabled={busy}>
          <Download className="h-4 w-4" />
          Download PNG
        </Button>
        <Button className="w-full gap-2 bg-fg text-bg" onClick={onCopy} disabled={busy}>
          <Clipboard className="h-4 w-4" />
          Copy to Clipboard
        </Button>
      </div>
    </div>
  );
}
