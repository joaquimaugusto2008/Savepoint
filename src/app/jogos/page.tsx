import type { Metadata } from "next";
import Link from "next/link";
import { GameGrid } from "@/components/GameCard";
import SearchBox from "@/components/SearchBox";
import { getCatalogo } from "@/lib/games";
import { PLATFORMS, PLATFORM_KEYS, type PlatformKey } from "@/lib/types";

export const metadata: Metadata = { title: "Jogos por plataforma" };

type Props = { searchParams: Promise<{ plataforma?: string; busca?: string }> };

export default async function Jogos({ searchParams }: Props) {
  const { plataforma, busca = "" } = await searchParams;
  const plat = PLATFORM_KEYS.includes(plataforma as PlatformKey) ? (plataforma as PlatformKey) : undefined;
  const jogos = await getCatalogo({ plataforma: plat, busca });

  // Monta o link de cada filtro mantendo a busca atual
  const link = (p?: PlatformKey) => {
    const q = new URLSearchParams();
    if (p) q.set("plataforma", p);
    if (busca) q.set("busca", busca);
    const s = q.toString();
    return s ? `/jogos?${s}` : "/jogos";
  };

  return (
    <section className="band">
      <div className="wrap">
        <h1>Jogos</h1>
        <p>Escolha a plataforma para ver os jogos disponíveis nela.</p>
        <nav className="filters" aria-label="Plataforma">
          <Link className={`chip${!plat ? " on" : ""}`} href={link()}>Todas</Link>
          {PLATFORM_KEYS.map((k) => (
            <Link key={k} className={`chip${plat === k ? " on" : ""}`} href={link(k)}>{PLATFORMS[k].label}</Link>
          ))}
        </nav>
        <SearchBox inicial={busca} />
        <p className="note">
          {jogos.length} {jogos.length === 1 ? "jogo" : "jogos"}
          {plat ? ` para ${PLATFORMS[plat].label}` : ""}
          {busca ? ` com "${busca}"` : ""}
        </p>
        <GameGrid games={jogos} />
      </div>
    </section>
  );
}
