"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CPUS, GPUS, RAM_OPCOES } from "@/data/hardware";
import type { Requirements } from "@/lib/types";

type Item = { slug: string; name: string; req: Requirements };
type Pc = { cpu: string; gpu: string; ram: number };

const PADRAO: Pc = { cpu: "Ryzen 5 3600", gpu: "GTX 1660 Super", ram: 16 };
const nivel = (v: number, min: number, rec: number) => (v >= rec ? 2 : v >= min ? 1 : 0);
const VEREDITOS = [
  ["bad", "Não deve rodar", "Pelo menos uma peça está abaixo do mínimo. O jogo pode nem abrir ou rodar travando."],
  ["mid", "Roda, ajustando os gráficos", "Seu PC atende o mínimo. Dá para jogar em qualidade baixa ou média, em 1080p."],
  ["ok", "Roda liso", "Seu PC atende ou supera o recomendado. Dá para jogar com qualidade alta em 1080p."],
] as const;
const CORES = ["var(--bad)", "var(--mid)", "var(--ok)"];
const STATUS = ["Abaixo do mínimo", "Atende o mínimo", "Atende o recomendado"];

export default function Checker({ jogos, inicial }: { jogos: Item[]; inicial?: string }) {
  const [slug, setSlug] = useState(jogos.some((j) => j.slug === inicial) ? inicial! : jogos[0]?.slug);
  const [pc, setPc] = useState<Pc>(PADRAO);

  // Lembra as peças do usuário neste navegador
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("sp-pc") ?? "null");
      if (s && CPUS[s.cpu] && GPUS[s.gpu]) setPc(s);
    } catch {}
  }, []);
  const muda = (p: Partial<Pc>) => {
    const novo = { ...pc, ...p };
    setPc(novo);
    try { localStorage.setItem("sp-pc", JSON.stringify(novo)); } catch {}
  };

  const jogo = jogos.find((j) => j.slug === slug);
  if (!jogo) return <div className="empty">Nenhum jogo com requisitos cadastrados.</div>;
  const r = jogo.req;
  const partes = [
    { nome: "Processador", valor: pc.cpu, nota: CPUS[pc.cpu], min: CPUS[r.min.cpu], rec: CPUS[r.rec.cpu], tmin: r.min.cpu, trec: r.rec.cpu },
    { nome: "Placa de vídeo", valor: pc.gpu, nota: GPUS[pc.gpu], min: GPUS[r.min.gpu], rec: GPUS[r.rec.gpu], tmin: r.min.gpu, trec: r.rec.gpu },
    { nome: "Memória RAM", valor: `${pc.ram} GB`, nota: pc.ram, min: r.min.ram, rec: r.rec.ram, tmin: `${r.min.ram} GB`, trec: `${r.rec.ram} GB` },
  ].map((p) => ({ ...p, n: nivel(p.nota, p.min, p.rec) }));
  const lv = Math.min(...partes.map((p) => p.n));
  const [cls, titulo, texto] = VEREDITOS[lv];
  const fracos = lv < 2 ? partes.filter((p) => p.n === lv).map((p) => p.nome.toLowerCase()) : [];

  return (
    <div className="checker">
      <div className="form box">
        <div>
          <label htmlFor="fJogo">Jogo</label>
          <select id="fJogo" className="field" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {jogos.map((j) => <option key={j.slug} value={j.slug}>{j.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="fCpu">Processador (CPU)</label>
          <select id="fCpu" className="field" value={pc.cpu} onChange={(e) => muda({ cpu: e.target.value })}>
            {Object.keys(CPUS).map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="fGpu">Placa de vídeo (GPU)</label>
          <select id="fGpu" className="field" value={pc.gpu} onChange={(e) => muda({ gpu: e.target.value })}>
            {Object.keys(GPUS).map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="fRam">Memória RAM</label>
          <select id="fRam" className="field" value={pc.ram} onChange={(e) => muda({ ram: Number(e.target.value) })}>
            {RAM_OPCOES.map((r) => <option key={r} value={r}>{r} GB</option>)}
          </select>
        </div>
        <p className="note" style={{ margin: 0 }}>Suas peças ficam salvas neste navegador.</p>
      </div>
      <div>
        <div className={`verdict ${cls}`} aria-live="polite">
          <div>{jogo.name}</div>
          <div className="big">{titulo}</div>
          <div>{texto}{fracos.length > 0 && ` Ponto fraco: ${fracos.join(" e ")}.`}</div>
        </div>
        <div className="box" style={{ marginTop: 16 }}>
          <div className="parts">
            {partes.map((p) => {
              const topo = p.rec * 1.5;
              return (
                <div className="part" key={p.nome}>
                  <div className="lbl">
                    <span>{p.nome}: {p.valor}</span>
                    <span style={{ color: CORES[p.n] }}>{STATUS[p.n]}</span>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${Math.min(100, (p.nota / topo) * 100)}%`, background: CORES[p.n] }} />
                    <b style={{ left: `${(p.min / topo) * 100}%` }} />
                    <b style={{ left: `${(p.rec / topo) * 100}%` }} />
                  </div>
                  <div className="note">Mínimo: {p.tmin} · Recomendado: {p.trec}</div>
                </div>
              );
            })}
          </div>
          <p className="note" style={{ margin: "14px 0 0" }}>Espaço em disco: {r.diskGB} GB. As marcas na barra mostram o mínimo e o recomendado.</p>
          <p style={{ margin: "10px 0 0" }}><Link href={`/jogos/${jogo.slug}`}>Ver página do jogo →</Link></p>
        </div>
      </div>
    </div>
  );
}
