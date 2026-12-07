import type { Metadata } from "next";
import Link from "next/link";
import { jogosLocais } from "@/lib/games";
import { GUIAS } from "@/data/platina";
import type { PlatformKey } from "@/lib/types";

export const metadata: Metadata = {
  title: "Guias de platina e 100% das conquistas",
  description: "Roteiro, dificuldade, tempo e dicas para platinar seus jogos, num lugar só.",
};

const FAMILIAS: Record<string, { label: string; plats: PlatformKey[] }> = {
  ps: { label: "PlayStation", plats: ["ps5", "ps4"] },
  xb: { label: "Xbox", plats: ["xsx", "xone"] },
  pc: { label: "Steam (PC)", plats: ["pc"] },
};

type Props = { searchParams: Promise<{ plataforma?: string }> };

export default async function Platina({ searchParams }: Props) {
  const { plataforma } = await searchParams;
  const fam = plataforma && FAMILIAS[plataforma] ? plataforma : undefined;
  const lista = jogosLocais().filter(
    (j) => GUIAS[j.slug] && (!fam || j.platforms.some((p) => FAMILIAS[fam].plats.includes(p))),
  );
  return (
    <section className="band">
      <div className="wrap">
        <h1>Guias de platina</h1>
        <p>Escolha a plataforma e o jogo para ver o caminho até a platina (ou 100% das conquistas), com dicas e macetes.</p>
        <nav className="filters" aria-label="Plataforma">
          <Link className={`chip${!fam ? " on" : ""}`} href="/platina">Todas</Link>
          {Object.entries(FAMILIAS).map(([k, v]) => (
            <Link key={k} className={`chip${fam === k ? " on" : ""}`} href={`/platina?plataforma=${k}`}>{v.label}</Link>
          ))}
        </nav>
        <div className="grid">
          {lista.map((j) => {
            const g = GUIAS[j.slug];
            return (
              <Link key={j.slug} className="slot" href={`/platina/${j.slug}`}>
                <div className="meta">
                  <span className="title">{j.name}</span>
                  <div className="tags">
                    <span className="tag">Dificuldade {g.difficulty}/10</span>
                    <span className="tag">{g.time}</span>
                  </div>
                  <span className="note">Perdíveis: {g.missable}</span>
                </div>
              </Link>
            );
          })}
        </div>
        {!lista.length && <div className="empty">Nenhum guia para esta plataforma ainda.</div>}
      </div>
    </section>
  );
}
