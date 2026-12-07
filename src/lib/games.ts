// Camada de acesso aos jogos (como um "service" no Java).
// As páginas chamam só estas funções; elas decidem se buscam na RAWG
// ou nos dados locais, e nunca quebram o site se a RAWG falhar.

import { JOGOS } from "@/data/jogos";
import { idsDasPlataformas, imagemMenor, plataformasDaRawg, rawg, rawgConfigurada, traduzGenero } from "./rawg";
import { PLATFORM_KEYS, type Game, type LocalGame, type PlatformKey } from "./types";

interface RawgPlataforma {
  platform: { id: number; name: string };
  requirements?: { minimum?: string; recommended?: string };
  requirements_en?: { minimum?: string; recommended?: string } | null;
}

interface RawgGame {
  id: number;
  slug: string;
  name: string;
  released?: string | null;
  background_image?: string | null;
  background_image_additional?: string | null;
  genres?: { name: string }[];
  platforms?: RawgPlataforma[] | null;
  short_screenshots?: { image: string }[];
  // Só no detalhe do jogo:
  description_raw?: string;
  developers?: { name: string }[];
  publishers?: { name: string }[];
  website?: string;
  redirect?: boolean;
}

interface RawgLista {
  results: RawgGame[];
}

const TODAS = idsDasPlataformas(PLATFORM_KEYS);
const LOCAL = new Map(JOGOS.map((j) => [j.slug, j]));

const doLocal = (j: LocalGame): Game => ({ ...j, screenshots: [] });

/** Primeiro parágrafo da descrição, com no máximo ~500 caracteres. */
function resumo(texto?: string) {
  const p = (texto ?? "").split("\n").map((s) => s.trim()).find(Boolean) ?? "";
  return p.length > 500 ? p.slice(0, 497).replace(/\s+\S*$/, "") + "..." : p;
}

function daRawg(g: RawgGame, screenshots: string[] = []): Game {
  const local = LOCAL.get(g.slug);
  const plataformas = plataformasDaRawg(g.platforms ?? []);
  const pc = (g.platforms ?? []).find((p) => p.platform.id === 4);
  const req = pc?.requirements_en ?? pc?.requirements;
  return {
    slug: g.slug,
    name: g.name,
    // O texto em português escrito por nós tem prioridade sobre o da RAWG (em inglês)
    summary: local?.summary ?? resumo(g.description_raw),
    style: local?.style,
    year: g.released ? Number(g.released.slice(0, 4)) : local?.year,
    genres: local?.genres ?? (g.genres ?? []).map((x) => traduzGenero(x.name)),
    platforms: plataformas.length ? plataformas : (local?.platforms ?? []),
    developer: g.developers?.[0]?.name ?? local?.developer,
    publisher: g.publishers?.[0]?.name ?? local?.publisher,
    cover: imagemMenor(g.background_image),
    heroImage: g.background_image ?? undefined,
    screenshots: (screenshots.length ? screenshots : (g.short_screenshots ?? []).slice(1).map((s) => s.image))
      .slice(0, 6)
      .map((s) => imagemMenor(s)!),
    characters: local?.characters ?? [],
    charactersTitle: local?.charactersTitle,
    hue: local?.hue,
    free: local?.free,
    isNew: local?.isNew,
    officialSite: local?.officialSite ?? (g.website || undefined),
    pcRequirementsText: req && (req.minimum || req.recommended) ? req : undefined,
  };
}

async function comFallback<T>(nome: string, daApi: () => Promise<T>, local: () => T): Promise<T> {
  if (!rawgConfigurada()) return local();
  try {
    return await daApi();
  } catch (e) {
    console.error(`[RAWG] ${nome} falhou, usando dados locais:`, e);
    return local();
  }
}

const porSlugs = (slugs: string[]) =>
  slugs.map((s) => LOCAL.get(s)).filter((j): j is LocalGame => !!j).map(doLocal);

const dia = (d: Date) => d.toISOString().slice(0, 10);

export function getLancamentos(): Promise<Game[]> {
  return comFallback(
    "lançamentos",
    async () => {
      const hoje = new Date();
      const inicio = new Date(hoje.getTime() - 120 * 24 * 3600 * 1000);
      const r = await rawg<RawgLista>("games", {
        dates: `${dia(inicio)},${dia(hoje)}`,
        platforms: TODAS,
        ordering: "-added",
        page_size: 8,
      });
      return r.results.map((g) => daRawg(g));
    },
    () => porSlugs(["grand-theft-auto-vi", "black-myth-wukong", "marvels-spider-man-2", "baldurs-gate-3"]),
  );
}

export function getPopulares(): Promise<Game[]> {
  return comFallback(
    "populares",
    async () => {
      const r = await rawg<RawgLista>("games", { platforms: TODAS, ordering: "-added", page_size: 12 });
      return r.results.map((g) => daRawg(g));
    },
    () =>
      porSlugs([
        "minecraft",
        "fortnite",
        "grand-theft-auto-v",
        "hogwarts-legacy",
        "forza-horizon-5",
        "elden-ring",
        "resident-evil-4",
        "stardew-valley",
      ]),
  );
}

export function getCatalogo(filtro: { plataforma?: PlatformKey; busca?: string }): Promise<Game[]> {
  const busca = filtro.busca?.trim() ?? "";
  const plats = filtro.plataforma ? idsDasPlataformas([filtro.plataforma]) : TODAS;
  return comFallback(
    "catálogo",
    async () => {
      const r = await rawg<RawgLista>(
        "games",
        busca
          ? { search: busca.slice(0, 80), search_precise: "true", platforms: plats, page_size: 30 }
          : { platforms: plats, ordering: "-added", page_size: 40 },
      );
      return r.results.map((g) => daRawg(g));
    },
    () => {
      const b = busca.toLowerCase();
      return JOGOS.filter(
        (j) =>
          (!filtro.plataforma || j.platforms.includes(filtro.plataforma)) &&
          (!b ||
            j.name.toLowerCase().includes(b) ||
            j.slug.includes(b.replace(/\s+/g, "-")) ||
            j.genres.some((g) => g.toLowerCase().includes(b))),
      ).map(doLocal);
    },
  );
}

export function getJogo(slug: string): Promise<Game | null> {
  const local = () => (LOCAL.get(slug) ? doLocal(LOCAL.get(slug)!) : null);
  return comFallback(
    "jogo",
    async () => {
      const seguro = encodeURIComponent(slug);
      let g: RawgGame;
      try {
        g = await rawg<RawgGame>(`games/${seguro}`);
      } catch {
        return local(); // jogo não existe na RAWG
      }
      // A RAWG avisa quando o slug mudou
      if (g.redirect && g.slug && g.slug !== slug) g = await rawg<RawgGame>(`games/${encodeURIComponent(g.slug)}`);
      const shots = await rawg<{ results: { image: string }[] }>(`games/${seguro}/screenshots`, { page_size: 6 })
        .then((r) => r.results.map((s) => s.image))
        .catch(() => []);
      return daRawg(g, shots);
    },
    local,
  );
}

/** Lista simples de todos os jogos locais (usada no "Roda no meu PC?" e na Platina). */
export const jogosLocais = () => JOGOS.map(doLocal);
