// Formulário simples: envia para /jogos?busca=... (funciona até sem JavaScript).
export default function SearchBox({ inicial = "" }: { inicial?: string }) {
  return (
    <form className="hsearch" action="/jogos" role="search">
      <input name="busca" type="search" defaultValue={inicial} placeholder="Pesquisar jogo: GTA, Elden Ring, Minecraft..." aria-label="Pesquisar jogo" />
      <button className="btn plum" type="submit">Buscar</button>
    </form>
  );
}
