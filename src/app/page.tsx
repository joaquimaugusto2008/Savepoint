import Link from "next/link";
import Spotlight from "@/components/Spotlight";
import { GameGrid } from "@/components/GameCard";
import { getJogo, getLancamentos, getPopulares } from "@/lib/games";
import { rawgConfigurada } from "@/lib/rawg";

// Página inicial (rota "/"). É um Server Component: roda no servidor,
// busca os dados e manda o HTML pronto para o navegador (bom para o Google).
export default async function Home() {
  const [lancamentos, populares, gta6] = await Promise.all([
    getLancamentos(),
    getPopulares(),
    getJogo("grand-theft-auto-vi"),
  ]);
  return (
    <>
      <section className="hero band">
        <div className="wrap">
          <div>
            <h1>Tudo sobre o seu próximo jogo, num só lugar</h1>
            <p>Veja onde cada jogo é vendido, conheça a história e os personagens e descubra em segundos se ele roda no seu PC.</p>
          </div>
          <Crystal />
        </div>
      </section>
      <Spotlight imagem={gta6?.heroImage} />
      <section className="band">
        <div className="wrap">
          <div className="row"><h2>Lançamentos e destaques</h2><Link href="/jogos">Ver todos</Link></div>
          <GameGrid games={lancamentos} />
          <div className="row" style={{ marginTop: 40 }}><h2>Mais jogados</h2><Link href="/jogos">Ver todos</Link></div>
          <GameGrid games={populares} />
          {!rawgConfigurada() && (
            <p className="note">Modo de exemplo: coloque sua chave da RAWG no arquivo .env.local para carregar jogos e imagens oficiais (veja o README).</p>
          )}
        </div>
      </section>
    </>
  );
}

function Crystal() {
  return (
    <svg className="crystal" viewBox="0 0 300 300" role="img" aria-label="Cristal de save point brilhando">
      <defs>
        <radialGradient id="glow"><stop offset="0" stopColor="#2f8f5b" stopOpacity=".35" /><stop offset=".6" stopColor="#d8c39a" stopOpacity=".25" /><stop offset="1" stopColor="#d8c39a" stopOpacity="0" /></radialGradient>
        <linearGradient id="gem" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e6f6ec" /><stop offset=".5" stopColor="#4fb07c" /><stop offset="1" stopColor="#1e5e3c" /></linearGradient>
      </defs>
      <circle cx="150" cy="128" r="118" fill="url(#glow)" />
      <ellipse cx="150" cy="246" rx="78" ry="14" fill="#13241b" opacity=".18" />
      <g className="float">
        <path d="M150 30 210 125 150 220 90 125Z" fill="url(#gem)" />
        <path d="M150 30 210 125H150Z" fill="#fff" opacity=".45" />
        <path d="M150 220 90 125h60Z" fill="#13241b" opacity=".3" />
        <path d="M150 30v190" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      </g>
      <rect x="32" y="262" width="236" height="22" rx="4" fill="#e6dccb" />
      <rect className="fill" x="32" y="262" width="0" height="22" rx="4" fill="#2f8f5b" />
      <text x="150" y="278" textAnchor="middle" fontSize="13" fontWeight="700" fill="#13241b">SALVANDO...</text>
    </svg>
  );
}
