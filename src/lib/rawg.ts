// Cliente da API da RAWG (https://rawg.io/apidocs).
// Roda só no servidor: a chave nunca chega ao navegador.
// Termos da RAWG: todas as páginas que usam os dados precisam de um link para rawg.io (está no rodapé).

import { PLATFORMS, type PlatformKey } from "./types";

const KEY = process.env.RAWG_API_KEY ?? "";

export const rawgConfigurada = () => KEY !== "";

/** Faz uma consulta GET na RAWG. O resultado fica em cache por 1 hora. */
export async function rawg<T>(caminho: string, params: Record<string, string | number | undefined> = {}): Promise<T> {
  const q = new URLSearchParams({ key: KEY });
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") q.set(k, String(v));
  const res = await fetch(`https://api.rawg.io/api/${caminho}?${q}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`RAWG ${caminho} respondeu ${res.status}`);
  return (await res.json()) as T;
}

const PLATAFORMA_POR_ID = new Map(
  (Object.entries(PLATFORMS) as [PlatformKey, { rawgId: number }][]).map(([k, v]) => [v.rawgId, k]),
);

export const plataformasDaRawg = (lista: { platform: { id: number } }[] = []) =>
  [...new Set(lista.map((p) => PLATAFORMA_POR_ID.get(p.platform.id)).filter((k): k is PlatformKey => !!k))];

export const idsDasPlataformas = (keys: PlatformKey[]) => keys.map((k) => PLATFORMS[k].rawgId).join(",");

const GENEROS: Record<string, string> = {
  Action: "Ação",
  Adventure: "Aventura",
  RPG: "RPG",
  Shooter: "Tiro",
  Racing: "Corrida",
  Sports: "Esporte",
  Platformer: "Plataforma",
  Strategy: "Estratégia",
  Simulation: "Simulação",
  Fighting: "Luta",
  Puzzle: "Quebra-cabeça",
  Arcade: "Arcade",
  Indie: "Indie",
  Casual: "Casual",
  "Massively Multiplayer": "Multijogador massivo",
  Family: "Família",
  "Board Games": "Tabuleiro",
  Card: "Cartas",
  Educational: "Educativo",
};
export const traduzGenero = (g: string) => GENEROS[g] ?? g;

/** Endereço da imagem original. O componente <Image> do Next.js já reduz o tamanho sozinho. */
export const imagemMenor = (url: string | null | undefined) => url ?? undefined;
