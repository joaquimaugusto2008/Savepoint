import Link from "next/link";

export const metadata = { title: "Notícias" };

export default function Noticias() {
  return (
    <section className="band">
      <div className="wrap">
        <h1>Notícias</h1>
        <div className="empty">
          <h3>Chega numa próxima fase</h3>
          <p>Aqui vão ficar as notícias de lançamentos, consoles e atualizações, com resumos próprios e link para a fonte.</p>
          <Link className="btn" href="/roda">Enquanto isso, teste seu PC</Link>
        </div>
      </div>
    </section>
  );
}
