export type ThemeMode = "dark" | "light";

export type TextPlacement = "top" | "bottom";

export interface MemeTemplate {
  id: string;
  name: string;
  src: string;
  category: string;
}

export interface MemeStyle {
  fontFamily: string;
  fontSize: number;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
  shadow: boolean;
}

export interface MemeState {
  selectedTemplateId: string;
  imageSrc: string;
  topText: string;
  bottomText: string;
  style: MemeStyle;
  canUndo: boolean;
  canRedo: boolean;
}

export interface MemeActions {
  setTemplate: (templateId: string, src: string) => void;
  setImageSrc: (src: string) => void;
  setTopText: (value: string) => void;
  setBottomText: (value: string) => void;
  setStyle: (style: Partial<MemeStyle>) => void;
  undo: () => void;
  redo: () => void;
  resetMeme: () => void;
}
