"use server";
// Server Actions da conta: preferências e lista de desejos.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { criaSupabase } from "@/lib/supabase/server";
import { PLATFORM_KEYS } from "@/lib/types";
import { LOJAS } from "@/data/lojas";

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
  await sb.from("perfis").upsert({ id: user.id, nome, lojas, plataformas });
  // Mantém o nome do menu atualizado
  if (nome && nome !== user.user_metadata?.nome) await sb.auth.updateUser({ data: { nome } });
  revalidatePath("/conta");
  redirect("/conta?salvo=1");
}

export async function alternarDesejo(slug: string, nome: string) {
  const { sb, user } = await exigeUsuario(`/jogos/${slug}`);
  const { data } = await sb.from("lista_desejos").select("slug").eq("user_id", user.id).eq("slug", slug).maybeSingle();
  if (data) await sb.from("lista_desejos").delete().eq("user_id", user.id).eq("slug", slug);
  else await sb.from("lista_desejos").insert({ user_id: user.id, slug, nome: nome.slice(0, 120) });
  revalidatePath(`/jogos/${slug}`);
  revalidatePath("/conta");
}

export async function removerDesejo(slug: string) {
  const { sb, user } = await exigeUsuario("/conta");
  await sb.from("lista_desejos").delete().eq("user_id", user.id).eq("slug", slug);
  revalidatePath("/conta");
}
