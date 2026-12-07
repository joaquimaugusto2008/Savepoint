import type { Metadata } from "next";
import Checker from "@/components/Checker";
import { jogosLocais } from "@/lib/games";
import { REQUISITOS } from "@/data/requisitos";

export const metadata: Metadata = {
  title: "Roda no meu PC? Teste os requisitos do jogo",
  description: "Informe processador, placa de vídeo e memória e veja na hora se o jogo roda no seu PC.",
};

type Props = { searchParams: Promise<{ jogo?: string }> };

export default async function Roda({ searchParams }: Props) {
  const { jogo } = await searchParams;
  const jogos = jogosLocais()
    .filter((j) => REQUISITOS[j.slug])
    .map((j) => ({ slug: j.slug, name: j.name, req: REQUISITOS[j.slug] }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section className="band">
      <div className="wrap">
        <h1>Roda no meu PC?</h1>
        <p>Escolha o jogo, informe as peças do seu computador e veja o resultado na hora.</p>
        <Checker jogos={jogos} inicial={jogo} />
        <p className="note">A comparação usa uma tabela de desempenho aproximada (src/data/hardware.ts).</p>
      </div>
    </section>
  );
}
