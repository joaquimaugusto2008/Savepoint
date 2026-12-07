import Cover from "./Cover";
import TiltLink from "./TiltLink";
import { PLATFORMS, type Game } from "@/lib/types";

// Mostra até 3 plataformas e resume o resto como "+N"
function plataformas(game: Game) {
  const nomes = game.platforms.map((p) => PLATFORMS[p].label);
  return nomes.length > 3 ? `${nomes.slice(0, 3).join(" · ")} +${nomes.length - 3}` : nomes.join(" · ");
}

// Todos os cards têm o mesmo formato: imagem, nome, até 2 gêneros, ano e plataformas.
// A descrição completa fica na página do jogo.
export default function GameCard({ game }: { game: Game }) {
  return (
    <TiltLink className="slot tilt" href={`/jogos/${game.slug}`}>
      <Cover game={game} />
      <div className="meta">
        <span className="title">{game.name}</span>
        <div className="tags one">
          {game.genres.slice(0, 2).map((g) => (
            <span className="tag" key={g}>{g}</span>
          ))}
        </div>
        <span className="note foot">
          {game.year ? `${game.year} · ` : ""}
          {plataformas(game)}
        </span>
      </div>
    </TiltLink>
  );
}

export function GameGrid({ games }: { games: Game[] }) {
  if (!games.length) return <div className="empty">Nenhum jogo encontrado.</div>;
  return (
    <div className="grid">
      {games.map((g) => (
        <GameCard key={g.slug} game={g} />
      ))}
    </div>
  );
}
