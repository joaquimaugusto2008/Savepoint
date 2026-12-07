"use client";
// Atualiza a variável CSS --scroll (0 no topo, 1 no fim da página).
// O fundo .bgfx em globals.css usa esse valor para trocar de tom.
import { useEffect } from "react";

export default function ScrollFx() {
  useEffect(() => {
    let pedido = 0;
    const atualiza = () => {
      pedido = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty("--scroll", p.toFixed(3));
    };
    const onScroll = () => {
      if (!pedido) pedido = requestAnimationFrame(atualiza);
    };
    atualiza();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(pedido);
    };
  }, []);
  return <div className="bgfx" aria-hidden="true" />;
}
