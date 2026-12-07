// Proxy do Next.js 16 (antigo "middleware"): roda antes de cada página
// e renova a sessão do Supabase guardada nos cookies.
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const URL_SB = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY_SB = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export async function proxy(request: NextRequest) {
  if (!URL_SB || !KEY_SB) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(URL_SB, KEY_SB, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(lista) {
        lista.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        lista.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Não remova: é esta chamada que renova o token quando ele está para expirar.
  await supabase.auth.getUser();
  return response;
}

export const config = {
  // Não roda para arquivos estáticos e imagens
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
