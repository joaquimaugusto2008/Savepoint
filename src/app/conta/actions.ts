"use server";
// Server Actions da conta: preferências e lista de desejos.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { criaSupabase } from "@/lib/supabase/server";
import { PLATFORM_KEYS } from "@/lib/types";
import { LOJAS } from "@/data/lojas";

export type EstadoDesejo = { erro?: string };

/** Transforma erros do banco em mensagens que dizem o que fazer. */
function explicaErro(e: { code?: string; message: string }) {
  console.error("[Supabase]", e);
  if (e.code === "42P01" || e.code === "PGRST205" || /does not exist|could not find the table/i.test(e.message)) {
    return "As tabelas do banco ainda não existem. No Supabase, abra o SQL Editor, cole o arquivo supabase/schema.sql e clique em Run.";
  }
  if (e.code === "42501" || /row-level security|permission denied/i.test(e.message)) {
    return `O banco recusou o acesso (${e.message}). Rode de novo o arquivo supabase/schema.sql no SQL Editor do Supabase.`;
  }
  return `Erro do banco: ${e.message}`;
}

async function exigeUsuario(volta: string) {
  const sb = await criaSupabase();
  if (!sb) redirect("/entrar");
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect(`/entrar?volta=${encodeURIComponent(volta)}`);
  return { sb, user };
}

export async function salvarPreferencias(form: FormData) {
  const { sb, user } = await exigeUsuario("/conta");
  // Só aceita valores conhecidos
  const lojas = form.getAll("loja").map(String).filter((l) => LOJAS.includes(l));
  const plataformas = form.getAll("plataforma").map(String).filter((p) => (PLATFORM_KEYS as string[]).includes(p));
  const nome = String(form.get("nome") ?? "").trim().slice(0, 60);
  const { error } = await sb.from("perfis").upsert({ id: user.id, nome, lojas, plataformas });
  if (error) redirect(`/conta?erro=${encodeURIComponent(explicaErro(error))}`);
  // Mantém o nome do menu atualizado
  if (nome && nome !== user.user_metadata?.nome) await sb.auth.updateUser({ data: { nome } });
  revalidatePath("/conta");
  redirect("/conta?salvo=1");
}

export async function alternarDesejo(slug: string, nome: string, _estado: EstadoDesejo, _form: FormData): Promise<EstadoDesejo> {
  const { sb, user } = await exigeUsuario(`/jogos/${slug}`);
  const atual = await sb.from("lista_desejos").select("slug").eq("user_id", user.id).eq("slug", slug).maybeSingle();
  if (atual.error) return { erro: explicaErro(atual.error) };
  const { error } = atual.data
    ? await sb.from("lista_desejos").delete().eq("user_id", user.id).eq("slug", slug)
    : await sb.from("lista_desejos").insert({ user_id: user.id, slug, nome: nome.slice(0, 120) });
  if (error) return { erro: explicaErro(error) };
  revalidatePath(`/jogos/${slug}`);
  revalidatePath("/conta");
  return {};
}

export async function removerDesejo(slug: string) {
  const { sb, user } = await exigeUsuario("/conta");
  const { error } = await sb.from("lista_desejos").delete().eq("user_id", user.id).eq("slug", slug);
  if (error) redirect(`/conta?erro=${encodeURIComponent(explicaErro(error))}`);
  revalidatePath("/conta");
}
