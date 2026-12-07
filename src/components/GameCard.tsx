import Link from "next/link";
import Cover from "./Cover";
import { PLATFORMS, type Game } from "@/lib/types";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link className="slot" href={`/jogos/${game.slug}`}>
      <Cover game={game} />
      <div className="meta">
        <span className="title">{game.name}</span>
        <div className="tags">
          {game.genres.slice(0, 2).map((g) => (
            <span className="tag" key={g}>{g}</span>
          ))}
        </div>
        {game.summary && <p className="desc">{game.summary}</p>}
        <span className="note">{game.platforms.map((p) => PLATFORMS[p].label).join(" · ")}</span>
      </div>
    </Link>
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
