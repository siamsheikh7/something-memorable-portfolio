import { create } from "zustand";

export type SceneName =
  | "hero"
  | "skills"
  | "work"
  | "about"
  | "experience"
  | "github"
  | "contact";

interface UIState {
  /** Active page atmosphere — drives the background system and nav tone. */
  scene: SceneName;
  setScene: (scene: SceneName) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

export const useUI = create<UIState>()((set) => ({
  scene: "hero",
  setScene: (scene) => set({ scene }),
  paletteOpen: false,
  setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
}));
