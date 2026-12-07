"use client";
// Lupa do menu: ao clicar, desce uma barra com a busca e as categorias do site.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const CATEGORIAS = [
  { href: "/jogos", nome: "Jogos" },
  { href: "/roda", nome: "Roda no meu PC?" },
  { href: "/platina", nome: "Platina" },
  { href: "/noticias", nome: "Notícias" },
];

const PLATAFORMAS = [
  { chave: "ps5", nome: "PS5" },
  { chave: "ps4", nome: "PS4" },
  { chave: "xsx", nome: "Xbox Series" },
  { chave: "pc", nome: "PC" },
  { chave: "switch", nome: "Nintendo Switch" },
];

const Lupa = ({ tamanho = 22 }: { tamanho?: number }) => (
  <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" fill="none" />
    <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export default function HeaderSearch() {
  const [aberto, setAberto] = useState(false);
  const [menuPlat, setMenuPlat] = useState(false);
  const barra = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const path = usePathname();

  // Fecha ao mudar de página
  useEffect(() => {
    setAberto(false);
    setMenuPlat(false);
  }, [path]);

  // Foca o campo ao abrir; fecha com Esc ou clicando fora
  useEffect(() => {
    if (!aberto) {
      setMenuPlat(false);
      return;
    }
    const t = setTimeout(() => campo.current?.focus(), 150);
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    const clique = (e: MouseEvent) => {
      const alvo = e.target as Element;
      if (!barra.current?.contains(alvo) && !alvo.closest(".sbtn")) setAberto(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("mousedown", clique);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("mousedown", clique);
    };
  }, [aberto]);

  const tab = aberto ? 0 : -1;

  return (
    <>
      <button
        type="button"
        className="sbtn"
        aria-label="Abrir busca"
        aria-expanded={aberto}
        aria-controls="barra-busca"
        onClick={() => setAberto((a) => !a)}
      >
        <Lupa />
      </button>

      <div id="barra-busca" ref={barra} className={`sbar${aberto ? " open" : ""}`} aria-hidden={!aberto}>
        <div className="sbar-in">
          <form className="sbar-form" action="/jogos" role="search" onSubmit={() => setAberto(false)}>
            <button type="submit" className="sbar-icon" aria-label="Buscar" tabIndex={tab}>
              <Lupa tamanho={20} />
            </button>
            <input
              ref={campo}
              name="busca"
              type="search"
              placeholder="Procurar no Save Point"
              aria-label="Procurar no Save Point"
              tabIndex={tab}
            />
          </form>

          <nav className="pills" aria-label="Categorias do site">
            {CATEGORIAS.map((c) => (
              <Link key={c.href} href={c.href} className={`pill${path.startsWith(c.href) ? " on" : ""}`} tabIndex={tab}>
                {c.nome}
              </Link>
            ))}
            <div className="pill-drop">
              <button
                type="button"
                className={`pill${menuPlat ? " on" : ""}`}
                aria-expanded={menuPlat}
                onClick={() => setMenuPlat((m) => !m)}
                tabIndex={tab}
              >
                Plataformas
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                </svg>
              </button>
              {menuPlat && (
                <ul className="drop">
                  {PLATAFORMAS.map((p) => (
                    <li key={p.chave}>
                      <Link href={`/jogos?plataforma=${p.chave}`}>{p.nome}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>

          <button type="button" className="sbar-close" aria-label="Fechar busca" onClick={() => setAberto(false)} tabIndex={tab}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
