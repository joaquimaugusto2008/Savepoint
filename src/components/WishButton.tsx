"use client";
// Botão "Avisar quando entrar em promoção" da página do jogo.
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { alternarDesejo } from "@/app/conta/actions";

function Botao({ seguindo }: { seguindo: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={`btn${seguindo ? " seguindo" : ""}`} type="submit" disabled={pending}>
      {pending ? "Salvando..." : seguindo ? "Na sua lista de desejos ✓" : "Avisar quando entrar em promoção"}
    </button>
  );
}

export default function WishButton({ slug, nome, logado, seguindo }: { slug: string; nome: string; logado: boolean; seguindo: boolean }) {
  if (!logado) {
    return (
      <Link className="btn" href={`/entrar?volta=${encodeURIComponent(`/jogos/${slug}`)}`}>
        Avisar quando entrar em promoção
      </Link>
    );
  }
  return (
    <form action={alternarDesejo.bind(null, slug, nome)}>
      <Botao seguindo={seguindo} />
    </form>
  );
}
