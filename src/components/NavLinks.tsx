"use client";
// "use client" = este componente roda no navegador (precisa saber a página atual).
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/jogos", label: "Jogos" },
  { href: "/roda", label: "Roda no meu PC?" },
  { href: "/platina", label: "Platina" },
  { href: "/noticias", label: "Notícias" },
];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Principal">
      {LINKS.map((l) => {
        const ativo = l.href === "/" ? path === "/" : path.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} className={ativo ? "on" : undefined}>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
