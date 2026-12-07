// Para onde o link de confirmação do e-mail leva. Troca o código pela sessão e entra no site.
import { NextResponse, type NextRequest } from "next/server";
import { caminhoSeguro, criaSupabase } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const volta = caminhoSeguro(url.searchParams.get("volta"));
  const sb = await criaSupabase();
  if (code && sb) {
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(volta, url.origin));
  }
  return NextResponse.redirect(new URL("/entrar?erro=link", url.origin));
}
