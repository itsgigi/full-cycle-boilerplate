import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        console.error("Errore recupero sessione:", sessionError.message);
        return NextResponse.redirect(`${origin}/login`);
      }

      if (!session?.provider_token) {
        console.error("GitHub provider_token non disponibile");
        return NextResponse.redirect(`${origin}/login?error=github_token`);
      }

      // Non stampare il token nei log.
      console.log("GitHub OAuth completato correttamente");

      return NextResponse.redirect(`${origin}/`);
    }

    console.error("Errore autenticazione:", error.message);
  }

  return NextResponse.redirect(`${origin}/login`);
}
