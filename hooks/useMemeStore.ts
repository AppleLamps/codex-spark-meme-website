"use client";

import { create } from "zustand";
import { DEFAULT_BOTTOM_TEXT, DEFAULT_STYLE, DEFAULT_TOP_TEXT } from "@/lib/defaults";
import { MEME_TEMPLATES } from "@/lib/templates";
import { MemeActions, MemeState } from "@/types/meme";

type MemeSnapshot = Pick<
  MemeState,
  "selectedTemplateId" | "imageSrc" | "topText" | "bottomText" | "style"
>;

type MemeStore = MemeState &
  MemeActions & {
    past: MemeSnapshot[];
    future: MemeSnapshot[];
  };

const initialTemplate = MEME_TEMPLATES[0];
const HISTORY_LIMIT = 80;

const createInitialSnapshot = (): MemeSnapshot => ({
  selectedTemplateId: initialTemplate.id,
  imageSrc: initialTemplate.src,
  topText: DEFAULT_TOP_TEXT,
  bottomText: DEFAULT_BOTTOM_TEXT,
  style: { ...DEFAULT_STYLE },
});

const snapshotFromState = (state: Pick<MemeStore, keyof MemeSnapshot>): MemeSnapshot => ({
  selectedTemplateId: state.selectedTemplateId,
  imageSrc: state.imageSrc,
  topText: state.topText,
  bottomText: state.bottomText,
  style: { ...state.style },
});

const snapshotEquals = (left: MemeSnapshot, right: MemeSnapshot) =>
  left.selectedTemplateId === right.selectedTemplateId &&
  left.imageSrc === right.imageSrc &&
  left.topText === right.topText &&
  left.bottomText === right.bottomText &&
  left.style.fontFamily === right.style.fontFamily &&
  left.style.fontSize === right.style.fontSize &&
  left.style.textColor === right.style.textColor &&
  left.style.strokeColor === right.style.strokeColor &&
  left.style.strokeWidth === right.style.strokeWidth &&
  left.style.shadow === right.style.shadow;

const commitSnapshot = (state: MemeStore, next: MemeSnapshot): Partial<MemeStore> => {
  const current = snapshotFromState(state);
  if (snapshotEquals(current, next)) return {};

  const past = [...state.past, current];
  if (past.length > HISTORY_LIMIT) past.shift();

  return {
    ...next,
    past,
    future: [],
    canUndo: past.length > 0,
    canRedo: false,
  };
};

export const useMemeStore = create<MemeStore>((set) => ({
  ...createInitialSnapshot(),
  canUndo: false,
  canRedo: false,
  past: [],
  future: [],
  setTemplate: (templateId, src) =>
    set((state) =>
      commitSnapshot(state, {
        ...snapshotFromState(state),
        selectedTemplateId: templateId,
        imageSrc: src,
      }),
    ),
  setImageSrc: (src) =>
    set((state) =>
      commitSnapshot(state, {
        ...snapshotFromState(state),
        imageSrc: src,
        selectedTemplateId: "custom-upload",
      }),
    ),
  setTopText: (value) =>
    set((state) =>
      commitSnapshot(state, {
        ...snapshotFromState(state),
        topText: value,
      }),
    ),
  setBottomText: (value) =>
    set((state) =>
      commitSnapshot(state, {
        ...snapshotFromState(state),
        bottomText: value,
      }),
    ),
  setStyle: (style) =>
    set((state) =>
      commitSnapshot(state, {
        ...snapshotFromState(state),
        style: {
          ...state.style,
          ...style,
        },
      }),
    ),
  undo: () =>
    set((state) => {
      const previous = state.past[state.past.length - 1];
      if (!previous) return {};

      const past = state.past.slice(0, -1);
      const future = [snapshotFromState(state), ...state.future].slice(0, HISTORY_LIMIT);

      return {
        ...previous,
        past,
        future,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
      };
    }),
  redo: () =>
    set((state) => {
      const [next, ...future] = state.future;
      if (!next) return {};

      const past = [...state.past, snapshotFromState(state)].slice(-HISTORY_LIMIT);

      return {
        ...next,
        past,
        future,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
      };
    }),
  resetMeme: () =>
    set((state) =>
      commitSnapshot(state, {
        ...createInitialSnapshot(),
      }),
    ),
}));
