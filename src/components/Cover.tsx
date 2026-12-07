"use client";
// Roda no navegador para poder reagir quando uma imagem não carrega.
import { useState } from "react";
import Image from "next/image";
import type { Game } from "@/lib/types";

/** Imagem oficial da RAWG ou, se não houver (ou falhar), uma arte com as cores do jogo. */
export default function Cover({ game, priority = false }: { game: Game; priority?: boolean }) {
  const [falhou, setFalhou] = useState(false);
  const [a, b] = game.hue ?? [hashHue(game.slug), hashHue(game.slug + "x")];
  const mostraImagem = game.cover && !falhou;
  return (
    <div className="cover" style={{ background: `linear-gradient(135deg, hsl(${a} 70% 45%), hsl(${b} 80% 22%))` }}>
      {game.isNew && <span className="new">NOVO</span>}
      {mostraImagem ? (
        <Image
          src={game.cover!}
          alt={`Imagem de ${game.name}`}
          fill
          sizes="(max-width: 600px) 100vw, 300px"
          priority={priority}
          onError={() => setFalhou(true)}
        />
      ) : (
        <span className="name">{game.name}</span>
      )}
    </div>
  );
}

function hashHue(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}
