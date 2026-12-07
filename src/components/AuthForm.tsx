"use client";
// Formulário de login e cadastro, com abas.
import { useActionState, useState } from "react";
import { cadastrar, entrar, type EstadoAuth } from "@/app/entrar/actions";

export default function AuthForm({ volta, modoInicial }: { volta: string; modoInicial: "entrar" | "criar" }) {
  const [modo, setModo] = useState(modoInicial);
  const [estadoEntrar, acaoEntrar, entrando] = useActionState<EstadoAuth, FormData>(entrar, {});
  const [estadoCriar, acaoCriar, criando] = useActionState<EstadoAuth, FormData>(cadastrar, {});
  const estado = modo === "entrar" ? estadoEntrar : estadoCriar;
  const ocupado = entrando || criando;

  return (
    <div className="auth">
      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={modo === "entrar"} className={`pill${modo === "entrar" ? " on" : ""}`} onClick={() => setModo("entrar")}>
          Entrar
        </button>
        <button type="button" role="tab" aria-selected={modo === "criar"} className={`pill${modo === "criar" ? " on" : ""}`} onClick={() => setModo("criar")}>
          Criar conta
        </button>
      </div>

      {estado.erro && <div className="msg erro" role="alert">{estado.erro}</div>}
      {estado.ok && <div className="msg ok" role="status">{estado.ok}</div>}

      <form className="box authform" action={modo === "entrar" ? acaoEntrar : acaoCriar} key={modo}>
        <input type="hidden" name="volta" value={volta} />
        {modo === "criar" && (
          <div className="fld">
            <label htmlFor="nome">Como quer ser chamado?</label>
            <input id="nome" name="nome" type="text" required maxLength={60} autoComplete="nickname" />
          </div>
        )}
        <div className="fld">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="fld">
          <label htmlFor="senha">Senha</label>
          <input id="senha" name="senha" type="password" required minLength={6} autoComplete={modo === "criar" ? "new-password" : "current-password"} />
        </div>
        {modo === "criar" && (
          <div className="fld">
            <label htmlFor="senha2">Repita a senha</label>
            <input id="senha2" name="senha2" type="password" required minLength={6} autoComplete="new-password" />
          </div>
        )}
        <button className="btn" type="submit" disabled={ocupado}>
          {ocupado ? "Aguarde..." : modo === "entrar" ? "Entrar" : "Criar conta"}
        </button>
      </form>
    </div>
  );
}
