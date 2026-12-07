import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="empty">
          <h1>Game over: página não encontrada</h1>
          <p>O endereço pode estar errado ou o jogo ainda não está no catálogo.</p>
          <Link className="btn" href="/">Voltar ao início</Link>
        </div>
      </div>
    </section>
  );
}
