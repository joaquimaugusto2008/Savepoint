import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { jogosLocais } from "@/lib/games";
import { GUIAS } from "@/data/platina";

type Props = { params: Promise<{ slug: string }> };

const jogoDo = (slug: string) => jogosLocais().find((j) => j.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = jogoDo((await params).slug);
  return j ? { title: `Como platinar ${j.name}: guia, dicas e tempo` } : { title: "Guia não encontrado" };
}

export default async function GuiaPlatina({ params }: Props) {
  const { slug } = await params;
  const jogo = jogoDo(slug);
  const g = GUIAS[slug];
  if (!jogo || !g) notFound();

  const onde = [
    jogo.platforms.some((p) => p === "ps5" || p === "ps4") && "Platina no PlayStation",
    jogo.platforms.some((p) => p === "xsx" || p === "xone") && "100% das conquistas no Xbox",
    jogo.platforms.includes("pc") && "100% das conquistas na Steam",
  ].filter(Boolean);

  const dados: [string, string][] = [
    ["Dificuldade", `${g.difficulty}/10`],
    ["Tempo estimado", g.time],
    ["Jogadas", g.playthroughs],
    ["Troféus perdíveis", g.missable],
    ["Exige online", g.online],
    ["Dificuldade exigida", g.requiredDifficulty],
  ];

  return (
    <section className="band">
      <div className="wrap">
        <Link href="/platina">← Todos os guias</Link>
        <div className="trophy" style={{ marginTop: 14 }}>
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M18 8h28v14a14 14 0 0 1-28 0Z" fill="#dfe6ee" />
            <path d="M32 8h14v14a14 14 0 0 1-14 14Z" fill="#b9c4d1" />
            <path d="M18 12H8c0 10 5 15 12 15M46 12h10c0 10-5 15-12 15" stroke="#dfe6ee" strokeWidth="4" fill="none" />
            <rect x="28" y="36" width="8" height="10" fill="#b9c4d1" />
            <rect x="18" y="46" width="28" height="8" rx="2" fill="#dfe6ee" />
          </svg>
          <div>
            <div style={{ color: "#e9dcf0", fontSize: 14 }}>{onde.join(" · ")}</div>
            <h1 style={{ margin: 0, fontSize: "clamp(28px,4vw,42px)" }}>Como platinar {jogo.name}</h1>
          </div>
        </div>
        <div className="pgrid">
          {dados.map(([k, v]) => (
            <div className="stat" key={k}><div className="k">{k}</div><div className="v">{v}</div></div>
          ))}
        </div>
        <div className="cols">
          <div className="box">
            <h3>Roteiro</h3>
            <ol className="steps">{g.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
          <div className="box">
            <h3>Dicas e macetes</h3>
            <ul className="tips" style={{ margin: 0, paddingLeft: "1.2em" }}>{g.tips.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <p><Link href={`/jogos/${slug}`}>Ver página do jogo →</Link></p>
      </div>
    </section>
  );
}
