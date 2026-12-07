import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJogo } from "@/lib/games";
import { REQUISITOS } from "@/data/requisitos";
import { GUIAS } from "@/data/platina";
import WishButton from "@/components/WishButton";
import { criaSupabase } from "@/lib/supabase/server";
import { PLATFORMS, type Game, type PlatformKey } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

// Título e descrição da aba e do Google para cada jogo
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const jogo = await getJogo((await params).slug);
  if (!jogo) return { title: "Jogo não encontrado" };
  return { title: `${jogo.name}: onde comprar, requisitos e personagens`, description: jogo.summary.slice(0, 160) };
}

export default async function PaginaJogo({ params }: Props) {
  const { slug } = await params;
  const jogo = await getJogo(slug);
  if (!jogo) notFound();
  const req = REQUISITOS[slug];
  const guia = GUIAS[slug];

  // Usuário logado e se o jogo já está na lista de desejos dele
  const sb = await criaSupabase();
  const user = sb ? (await sb.auth.getUser()).data.user : null;
  const seguindo =
    !!user && !!sb && !!(await sb.from("lista_desejos").select("slug").eq("user_id", user.id).eq("slug", slug).maybeSingle()).data;
  const busca = encodeURIComponent(jogo.name);

  return (
    <>
      <section className="dhead band">
        {jogo.heroImage && (
          <div className="bg"><Image src={jogo.heroImage} alt="" fill priority sizes="100vw" /></div>
        )}
        <div className="shade" />
        <div className="wrap">
          <Link className="back" href="/jogos">← Voltar para jogos</Link>
          <h1>{jogo.name}</h1>
          <div className="tags" style={{ marginBottom: 12 }}>
            {jogo.genres.map((g) => (
              <span key={g} className="tag" style={{ background: "rgba(255,255,255,.2)" }}>{g}</span>
            ))}
            {jogo.free && <span className="tag" style={{ background: "var(--beige)", color: "var(--main-dark)" }}>Gratuito</span>}
          </div>
          <p>{jogo.summary}</p>
          <div className="acts">
            {!jogo.free && <WishButton slug={slug} nome={jogo.name} logado={!!user} seguindo={seguindo} />}
            {guia && <Link className="btn" href={`/platina/${slug}`}>Guia de platina</Link>}
            {req && <Link className="btn ghost" href={`/roda?jogo=${slug}`}>Roda no meu PC?</Link>}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap cols">
          <div>
            {jogo.style && (
              <div className="box"><h3>Estilo de jogo</h3><p style={{ margin: 0 }}>{jogo.style}</p></div>
            )}
            {jogo.characters.length > 0 && (
              <div className="box">
                <h3>{jogo.charactersTitle ?? "Personagens"}</h3>
                <div className="chars">
                  {jogo.characters.map((c) => (
                    <div className="char" key={c.name}>
                      <b>{c.name}</b>
                      {c.description && <span className="note">{c.description}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <Requisitos jogo={jogo} />
            {jogo.screenshots.length > 0 && (
              <div className="box">
                <h3>Imagens</h3>
                <div className="shots">
                  {jogo.screenshots.map((s) => (
                    <Image key={s} src={s} alt={`Imagem de ${jogo.name}`} width={569} height={320} />
                  ))}
                </div>
              </div>
            )}
            <div className="box">
              <h3>Lives e vídeos</h3>
              <p>Em breve: lives ao vivo da Twitch e vídeos mais vistos do YouTube direto aqui.</p>
              <div className="acts" style={{ marginTop: 8 }}>
                <a className="btn" href={`https://www.twitch.tv/search?term=${busca}`} target="_blank" rel="noopener noreferrer">Lives na Twitch</a>
                <a className="btn ghost" href={`https://www.youtube.com/results?search_query=${busca}+gameplay`} target="_blank" rel="noopener noreferrer">Vídeos no YouTube</a>
              </div>
            </div>
          </div>
          <div>
            <div className="box">
              <h3>Ficha</h3>
              <dl className="facts">
                {jogo.year && (<><dt>Lançamento</dt><dd>{jogo.year}</dd></>)}
                {jogo.developer && (<><dt>Desenvolvedora</dt><dd>{jogo.developer}</dd></>)}
                {jogo.publisher && (<><dt>Publicadora</dt><dd>{jogo.publisher}</dd></>)}
                <dt>Plataformas</dt>
                <dd>{jogo.platforms.map((p) => PLATFORMS[p].label).join(", ")}</dd>
                {jogo.officialSite && (<><dt>Site oficial</dt><dd><a href={jogo.officialSite} target="_blank" rel="noopener noreferrer">Abrir</a></dd></>)}
              </dl>
            </div>
            <div className="box">
              <h3>Onde comprar</h3>
              <ul className="stores">
                {jogo.platforms.map((p) => (
                  <li key={p}>
                    <b>{PLATFORMS[p].label}</b>
                    <span>
                      {lojas(p, jogo.slug).map(([nome, url], i) => (
                        <span key={nome}>{i > 0 && " · "}<a href={url} target="_blank" rel="noopener noreferrer">{nome}</a></span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="note" style={{ margin: "10px 0 0" }}>Em breve: preço em reais em cada loja e alerta de promoção.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Requisitos({ jogo }: { jogo: Game }) {
  const req = REQUISITOS[jogo.slug];
  if (!jogo.platforms.includes("pc")) {
    return <div className="box"><h3>Requisitos para PC</h3><p style={{ margin: 0 }}>Este jogo ainda não está disponível para PC.</p></div>;
  }
  if (!req) {
    const t = jogo.pcRequirementsText;
    return (
      <div className="box">
        <h3>Requisitos para PC</h3>
        {t ? (
          <>
            {t.minimum && <p className="reqtxt">{t.minimum}</p>}
            {t.recommended && <p className="reqtxt" style={{ marginTop: 12 }}>{t.recommended}</p>}
            <p className="note" style={{ margin: "10px 0 0" }}>Fonte: RAWG (em inglês).</p>
          </>
        ) : (
          <p style={{ margin: 0 }}>Requisitos ainda não cadastrados para este jogo.</p>
        )}
      </div>
    );
  }
  return (
    <div className="box">
      <h3>Requisitos para PC</h3>
      <table className="req">
        <thead><tr><th></th><th>Mínimo</th><th>Recomendado</th></tr></thead>
        <tbody>
          <tr><th>CPU</th><td>{req.min.cpu}</td><td>{req.rec.cpu}</td></tr>
          <tr><th>GPU</th><td>{req.min.gpu}</td><td>{req.rec.gpu}</td></tr>
          <tr><th>RAM</th><td>{req.min.ram} GB</td><td>{req.rec.ram} GB</td></tr>
          <tr><th>Espaço</th><td colSpan={2}>{req.diskGB} GB</td></tr>
        </tbody>
      </table>
    </div>
  );
}

// TODO (fase 3): trocar por links diretos de cada loja com preço e link de afiliado.
function lojas(p: PlatformKey, slug: string): [string, string][] {
  if (p === "pc") {
    if (slug === "minecraft") return [["minecraft.net", "https://www.minecraft.net"]];
    if (slug === "fortnite") return [["Epic Games Store", "https://store.epicgames.com"]];
    return [["Steam", "https://store.steampowered.com"], ["Nuuvem", "https://www.nuuvem.com"]];
  }
  if (p === "ps5" || p === "ps4") return [["PlayStation Store", "https://store.playstation.com/pt-br"]];
  if (p === "switch") return [["Nintendo eShop", "https://www.nintendo.com"]];
  return [["Microsoft Store", "https://www.xbox.com/pt-BR"]];
}
