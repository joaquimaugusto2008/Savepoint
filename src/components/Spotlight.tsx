import Image from "next/image";
import Link from "next/link";

// Destaque do lançamento na página inicial.
// Recebe a imagem oficial do jogo (da RAWG); sem ela, mostra a ilustração própria.
// Para trocar o destaque, edite os textos e links abaixo.
export default function Spotlight({ imagem }: { imagem?: string }) {
  return (
    <section className="spot band">
      {imagem ? (
        <div className="spotimg">
          <Image src={imagem} alt="Grand Theft Auto VI" fill priority sizes="100vw" />
        </div>
      ) : (
        <Ilustracao />
      )}
      <div className="wrap">
        <span className="badge">Lançamento · 19 de novembro de 2026</span>
        <h1>Grand Theft Auto VI</h1>
        <p>Lucia e Jason chegam a Vice City, no estado de Leonida. Já disponível para PS5 e Xbox Series. Ainda sem data para PC.</p>
        <div className="acts">
          <Link className="btn" href="/jogos/grand-theft-auto-vi">Ver página do jogo</Link>
          <a className="btn ghost" href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">
            Site oficial da Rockstar
          </a>
        </div>
      </div>
    </section>
  );
}

function Ilustracao() {
  return (
    <svg className="sky" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a0f5c" />
              <stop offset=".45" stopColor="#d9367a" />
              <stop offset=".75" stopColor="#ff8a3d" />
              <stop offset="1" stopColor="#ffc96b" />
            </linearGradient>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff7a59" />
              <stop offset="1" stopColor="#2a0d3f" />
            </linearGradient>
            <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1b0a2a" stopOpacity=".85" />
              <stop offset=".6" stopColor="#1b0a2a" stopOpacity="0" />
            </linearGradient>
            <symbol id="palm" viewBox="0 0 60 200">
              <path d="M30 200c-2-60 0-110 6-150" stroke="#1b0a2a" strokeWidth="6" fill="none" />
              <g fill="#1b0a2a">
                <path d="M36 50c-20-14-40-10-50 6 18-8 34-6 50-6Z" />
                <path d="M36 50c18-18 40-16 54-2-20-6-36-4-54 2Z" />
                <path d="M36 50c-6-24-24-36-40-34 18 6 30 18 40 34Z" />
                <path d="M36 50c10-22 30-30 46-24-18 2-34 10-46 24Z" />
                <path d="M36 50c-14 4-26 18-28 36 8-16 18-28 28-36Z" />
              </g>
            </symbol>
          </defs>
          <rect width="1200" height="420" fill="url(#sun)" />
          <circle cx="820" cy="250" r="110" fill="#ffd979" opacity=".9" />
          <rect x="700" y="262" width="240" height="6" fill="url(#sun)" />
          <rect x="700" y="282" width="240" height="9" fill="url(#sun)" />
          <rect x="700" y="304" width="240" height="12" fill="url(#sun)" />
          <g fill="#2a0d3f">
            <rect x="560" y="210" width="34" height="110" />
            <rect x="600" y="180" width="26" height="140" />
            <rect x="632" y="230" width="40" height="90" />
            <rect x="980" y="196" width="30" height="124" />
            <rect x="1016" y="232" width="44" height="88" />
            <rect x="1066" y="170" width="24" height="150" />
          </g>
          <rect y="318" width="1200" height="102" fill="url(#sea)" />
          <g fill="#ffd979" opacity=".5">
            <rect x="760" y="330" width="120" height="3" />
            <rect x="780" y="346" width="80" height="3" />
            <rect x="796" y="362" width="48" height="3" />
          </g>
          <use href="#palm" x="1080" y="140" width="90" height="300" />
          <use href="#palm" x="460" y="190" width="70" height="240" />
          <use href="#palm" x="1140" y="200" width="60" height="220" />
          <rect width="1200" height="420" fill="url(#fade)" />
        </svg>
  );
}
