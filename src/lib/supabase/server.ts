// Cliente do Supabase para o servidor (Server Components, Server Actions e rotas).
// A sessão do usuário fica em cookies, lidos e gravados por aqui.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigurado = () => SUPABASE_URL !== "" && SUPABASE_KEY !== "";

/** Cria o cliente do Supabase ligado aos cookies da requisição. Retorna null se não estiver configurado. */
export async function criaSupabase() {
  if (!supabaseConfigurado()) return null;
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return store.getAll();
      },
      setAll(lista) {
        try {
          lista.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Em Server Components não dá para gravar cookies; o proxy.ts renova a sessão.
        }
      },
    },
  });
}

/** Usuário logado (ou null). */
export async function usuarioAtual() {
  const sb = await criaSupabase();
  if (!sb) return null;
  const {
    data: { user },
  } = await sb.auth.getUser();
  return user;
}

/** Só aceita caminhos internos do site (evita redirecionar para outro site). */
export function caminhoSeguro(volta: unknown, padrao = "/conta") {
  return typeof volta === "string" && volta.startsWith("/") && !volta.startsWith("//") ? volta : padrao;
}
