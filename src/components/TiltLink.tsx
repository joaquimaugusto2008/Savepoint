"use client";
// Link que inclina em 3D na direção do mouse, com um brilho que segue o cursor.
// Só reage ao mouse: no celular (toque) o card fica parado.
import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

const INCLINACAO = 22; // graus máximos de inclinação

export default function TiltLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0 = esquerda, 1 = direita
    const y = (e.clientY - r.top) / r.height; // 0 = topo, 1 = base
    el.style.setProperty("--rx", `${((0.5 - y) * INCLINACAO).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * INCLINACAO).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const sai = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    for (const v of ["--rx", "--ry", "--gx", "--gy"]) el.style.removeProperty(v);
  };
  return (
    <Link href={href} className={className} onPointerMove={move} onPointerLeave={sai}>
      {children}
    </Link>
  );
}
