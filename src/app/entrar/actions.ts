"use server";
// Server Actions de login, cadastro e saída. Rodam só no servidor.
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { caminhoSeguro, criaSupabase } from "@/lib/supabase/server";

export type EstadoAuth = { erro?: string; ok?: string };

const NAO_CONFIGURADO = "O login ainda não foi configurado. Veja a seção do Supabase no README.";

function traduzErro(e: { code?: string; message: string }) {
  switch (e.code) {
    case "invalid_credentials":
      return "E-mail ou senha incorretos.";
    case "email_not_confirmed":
      return "Confirme seu e-mail antes de entrar. Procure a mensagem do Save Point na sua caixa de entrada (e no spam).";
    case "user_already_exists":
    case "email_exists":
      return "Já existe uma conta com esse e-mail. Tente entrar.";
    case "weak_password":
      return "A senha precisa ter pelo menos 6 caracteres.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Muitas tentativas em pouco tempo. Espere alguns minutos e tente de novo.";
    case "email_address_invalid":
      return "Esse e-mail não parece válido.";
    default:
      return `Não foi possível concluir: ${e.message}`;
  }
}

export async function entrar(_: EstadoAuth, form: FormData): Promise<EstadoAuth> {
  const sb = await criaSupabase();
  if (!sb) return { erro: NAO_CONFIGURADO };
  const { error } = await sb.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("senha") ?? ""),
  });
  if (error) return { erro: traduzErro(error) };
  redirect(caminhoSeguro(form.get("volta")));
}

export async function cadastrar(_: EstadoAuth, form: FormData): Promise<EstadoAuth> {
  const sb = await criaSupabase();
  if (!sb) return { erro: NAO_CONFIGURADO };
  const nome = String(form.get("nome") ?? "").trim().slice(0, 60);
  const senha = String(form.get("senha") ?? "");
  if (senha !== String(form.get("senha2") ?? "")) return { erro: "As duas senhas não são iguais." };

  const h = await headers();
  const origem = h.get("origin") ?? `http://${h.get("host") ?? "localhost:3000"}`;
  const volta = caminhoSeguro(form.get("volta"));

  const { data, error } = await sb.auth.signUp({
    email: String(form.get("email") ?? "").trim(),
    password: senha,
    options: {
      data: { nome },
      emailRedirectTo: `${origem}/auth/callback?volta=${encodeURIComponent(volta)}`,
    },
  });
  if (error) return { erro: traduzErro(error) };
  // O Supabase não avisa diretamente que o e-mail já existe (por segurança); este é o sinal.
  if (data.user && data.user.identities?.length === 0) return { erro: "Já existe uma conta com esse e-mail. Tente entrar." };
  // Confirmação de e-mail desligada no Supabase: já entra direto
  if (data.session) redirect(volta);
  return { ok: "Conta criada! Enviamos um link de confirmação para o seu e-mail. Clique nele para ativar a conta." };
}

export async function sair() {
  const sb = await criaSupabase();
  await sb?.auth.signOut();
  redirect("/");
}
