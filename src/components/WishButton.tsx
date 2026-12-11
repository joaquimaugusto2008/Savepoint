"use client";
// Botão "Avisar quando entrar em promoção" da página do jogo.
import Link from "next/link";
import { useActionState } from "react";
import { alternarDesejo, type EstadoDesejo } from "@/app/conta/actions";

export default function WishButton({ slug, nome, logado, seguindo }: { slug: string; nome: string; logado: boolean; seguindo: boolean }) {
  const [estado, acao, salvando] = useActionState<EstadoDesejo, FormData>(alternarDesejo.bind(null, slug, nome), {});

  if (!logado) {
    return (
      <Link className="btn" href={`/entrar?volta=${encodeURIComponent(`/jogos/${slug}`)}`}>
        Avisar quando entrar em promoção
      </Link>
    );
  }
  return (
    <form action={acao} className="wishform">
      <button className={`btn${seguindo ? " seguindo" : ""}`} type="submit" disabled={salvando}>
        {salvando ? "Salvando..." : seguindo ? "Na sua lista de desejos ✓" : "Avisar quando entrar em promoção"}
      </button>
      {estado.erro && <div className="msg erro wisherro" role="alert">{estado.erro}</div>}
    </form>
  );
}
