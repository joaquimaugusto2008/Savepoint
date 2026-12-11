import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { criaSupabase } from "@/lib/supabase/server";
import { PLATFORMS, PLATFORM_KEYS } from "@/lib/types";
import { LOJAS } from "@/data/lojas";
import { removerDesejo, salvarPreferencias } from "./actions";
import { sair } from "@/app/entrar/actions";

export const metadata: Metadata = { title: "Minha conta" };

type Props = { searchParams: Promise<{ salvo?: string; erro?: string }> };

export default async function Conta({ searchParams }: Props) {
  const { salvo, erro } = await searchParams;
  const sb = await criaSupabase();
  if (!sb) redirect("/entrar");
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/entrar?volta=/conta");

  const [{ data: perfil, error: erroPerfil }, { data: desejos, error: erroDesejos }] = await Promise.all([
    sb.from("perfis").select("nome, lojas, plataformas").eq("id", user.id).maybeSingle(),
    sb.from("lista_desejos").select("slug, nome, adicionado_em").eq("user_id", user.id).order("adicionado_em", { ascending: false }),
  ]);
  const nome = perfil?.nome || (user.user_metadata?.nome as string | undefined) || "jogador";
  const lojas: string[] = perfil?.lojas ?? [];
  const plataformas: string[] = perfil?.plataformas ?? [];
  const lista: { slug: string; nome: string }[] = desejos ?? [];

  return (
    <section className="band">
      <div className="wrap">
        <div className="row">
          <h1>Olá, {nome.split(" ")[0]}</h1>
          <form action={sair}>
            <button className="btn ghost" type="submit">Sair</button>
          </form>
        </div>
        <p className="note">Conectado como {user.email}</p>
        {salvo && !erro && <div className="msg ok" role="status">Preferências salvas.</div>}
        {erro && <div className="msg erro" role="alert">{erro}</div>}
        {!erro && (erroPerfil || erroDesejos) && (
          <div className="msg erro" role="alert">
            Não foi possível ler seus dados no banco: {(erroPerfil ?? erroDesejos)?.message}. Confira se o arquivo supabase/schema.sql foi rodado no SQL Editor do Supabase.
          </div>
        )}

        <div className="cols">
          <form action={salvarPreferencias}>
            <div className="box">
              <h3>Seu nome</h3>
              <div className="fld" style={{ margin: 0 }}>
                <input name="nome" type="text" defaultValue={perfil?.nome ?? ""} maxLength={60} aria-label="Seu nome" />
              </div>
            </div>
            <div className="box">
              <h3>Lojas que você acompanha</h3>
              <div className="checks">
                {LOJAS.map((l) => (
                  <label key={l}>
                    <input type="checkbox" name="loja" value={l} defaultChecked={lojas.includes(l)} />
                    {l}
                  </label>
                ))}
              </div>
            </div>
            <div className="box">
              <h3>Suas plataformas</h3>
              <div className="checks">
                {PLATFORM_KEYS.map((p) => (
                  <label key={p}>
                    <input type="checkbox" name="plataforma" value={p} defaultChecked={plataformas.includes(p)} />
                    {PLATFORMS[p].label}
                  </label>
                ))}
              </div>
            </div>
            <button className="btn" type="submit">Salvar preferências</button>
          </form>

          <div className="box">
            <h3>Lista de desejos ({lista.length})</h3>
            {lista.length ? (
              <ul className="wish">
                {lista.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/jogos/${d.slug}`}><b>{d.nome}</b></Link>
                    <form action={removerDesejo.bind(null, d.slug)}>
                      <button className="linkbtn" type="submit">Remover</button>
                    </form>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="note" style={{ margin: 0 }}>
                Nenhum jogo ainda. Abra a página de um jogo e clique em &quot;Avisar quando entrar em promoção&quot;.
              </p>
            )}
            <p className="note" style={{ margin: "14px 0 0" }}>Os alertas de promoção chegam na próxima fase do site.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
