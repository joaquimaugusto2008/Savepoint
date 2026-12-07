import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { caminhoSeguro, supabaseConfigurado, usuarioAtual } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Entrar ou criar conta" };

type Props = { searchParams: Promise<{ volta?: string; modo?: string; erro?: string }> };

export default async function Entrar({ searchParams }: Props) {
  const { volta, modo, erro } = await searchParams;
  const destino = caminhoSeguro(volta);
  if (await usuarioAtual()) redirect(destino);

  return (
    <section className="band">
      <div className="wrap authwrap">
        <div>
          <h1>Sua conta no Save Point</h1>
          <p>Crie sua conta para montar sua lista de desejos e receber avisos quando os jogos entrarem em promoção nas lojas que você escolher.</p>
          <ul className="perks">
            <li>Lista de desejos com os jogos que você quer</li>
            <li>Escolha das lojas e plataformas que você usa</li>
            <li>Em breve: alertas de promoção por e-mail</li>
          </ul>
        </div>
        <div>
          {!supabaseConfigurado() && (
            <div className="msg erro">O login ainda não foi configurado. Veja a seção do Supabase no README.</div>
          )}
          {erro === "link" && (
            <div className="msg erro">O link de confirmação é inválido ou expirou. Tente entrar ou crie a conta de novo.</div>
          )}
          <AuthForm volta={destino} modoInicial={modo === "criar" ? "criar" : "entrar"} />
        </div>
      </div>
    </section>
  );
}
