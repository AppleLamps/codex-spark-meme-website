"use client";

import { create } from "zustand";
import { DEFAULT_BOTTOM_TEXT, DEFAULT_STYLE, DEFAULT_TOP_TEXT } from "@/lib/defaults";
import { MEME_TEMPLATES } from "@/lib/templates";
import { MemeActions, MemeState } from "@/types/meme";

type MemeStore = MemeState & MemeActions;

const initialTemplate = MEME_TEMPLATES[0];

export const useMemeStore = create<MemeStore>((set) => ({
  selectedTemplateId: initialTemplate.id,
  imageSrc: initialTemplate.src,
  topText: DEFAULT_TOP_TEXT,
  bottomText: DEFAULT_BOTTOM_TEXT,
  style: DEFAULT_STYLE,
  setTemplate: (templateId, src) =>
    set({
      selectedTemplateId: templateId,
      imageSrc: src,
    }),
  setImageSrc: (src) =>
    set({
      imageSrc: src,
      selectedTemplateId: "custom-upload",
    }),
  setTopText: (value) => set({ topText: value }),
  setBottomText: (value) => set({ bottomText: value }),
  setStyle: (style) =>
    set((state) => ({
      style: {
        ...state.style,
        ...style,
      },
    })),
}));
