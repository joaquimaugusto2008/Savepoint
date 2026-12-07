import Link from "next/link";
import { usuarioAtual } from "@/lib/supabase/server";

// Mostra "Entrar" ou o nome do usuário logado no menu
export default async function UserMenu() {
  const user = await usuarioAtual();
  if (!user) return <Link className="ubtn" href="/entrar">Entrar</Link>;
  const nome = (user.user_metadata?.nome as string | undefined)?.split(" ")[0] || "Minha conta";
  return (
    <Link className="ubtn on" href="/conta" title="Minha conta">
      <span className="avatar" aria-hidden="true">{nome[0]?.toUpperCase()}</span>
      {nome}
    </Link>
  );
}
