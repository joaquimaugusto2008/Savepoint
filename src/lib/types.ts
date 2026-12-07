// Tipos compartilhados do projeto (parecido com as classes de modelo/DTO no Java).

export type PlatformKey = "ps5" | "ps4" | "xsx" | "xone" | "pc" | "switch";

export const PLATFORMS: Record<PlatformKey, { label: string; rawgId: number }> = {
  ps5: { label: "PS5", rawgId: 187 },
  ps4: { label: "PS4", rawgId: 18 },
  xsx: { label: "Xbox Series", rawgId: 186 },
  xone: { label: "Xbox One", rawgId: 1 },
  pc: { label: "PC", rawgId: 4 },
  switch: { label: "Nintendo Switch", rawgId: 7 },
};

export const PLATFORM_KEYS = Object.keys(PLATFORMS) as PlatformKey[];

export interface Character {
  name: string;
  description?: string;
  image?: string;
}

/** Jogo como o site usa, venha ele da RAWG ou dos dados locais. */
export interface Game {
  slug: string;
  name: string;
  summary: string;
  style?: string;
  year?: number;
  genres: string[];
  platforms: PlatformKey[];
  developer?: string;
  publisher?: string;
  cover?: string;
  heroImage?: string;
  screenshots: string[];
  characters: Character[];
  charactersTitle?: string;
  hue?: [number, number];
  free?: boolean;
  isNew?: boolean;
  officialSite?: string;
  /** Requisitos de PC em texto, como a RAWG fornece */
  pcRequirementsText?: { minimum?: string; recommended?: string };
}

/** Formato dos jogos cadastrados à mão em src/data/jogos.ts */
export interface LocalGame {
  slug: string;
  name: string;
  summary: string;
  style?: string;
  year?: number;
  genres: string[];
  platforms: PlatformKey[];
  developer?: string;
  publisher?: string;
  characters: Character[];
  charactersTitle?: string;
  hue?: [number, number];
  free?: boolean;
  isNew?: boolean;
  officialSite?: string;
}

export interface Spec {
  cpu: string;
  gpu: string;
  ram: number;
}

export interface Requirements {
  min: Spec;
  rec: Spec;
  diskGB: number;
}

export interface TrophyGuide {
  difficulty: number;
  time: string;
  playthroughs: string;
  missable: string;
  online: string;
  requiredDifficulty: string;
  steps: string[];
  tips: string[];
}
