import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  private: boolean;
  language: string | null;
  updated_at: string;
  stargazers_count: number;
}

export async function GET() {
  try {
    const supabase = await createClient();

    // Verifica l'identità dell'utente
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Utente non autenticato" }, { status: 401 });
    }

    // Recupera il token GitHub dalla sessione
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.provider_token) {
      return NextResponse.json(
        { error: "GitHub provider_token non disponibile. Effettua nuovamente il login." },
        { status: 401 },
      );
    }

    const githubToken = session.provider_token;

    const repositories: GitHubRepository[] = [];
    let page = 1;

    // Recupera tutti i repository, gestendo la paginazione
    while (true) {
      const response = await fetch(
        `https://api.github.com/user/repos?visibility=all&affiliation=owner,collaborator,organization_member&sort=updated&per_page=100&page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${githubToken}`,
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
          },
          cache: "no-store",
        },
      );

      if (!response.ok) {
        console.error("Errore GitHub API:", response.status);

        return NextResponse.json(
          { error: "Impossibile recuperare i repository GitHub" },
          { status: response.status === 401 ? 401 : 502 },
        );
      }

      const data: GitHubRepository[] = await response.json();

      repositories.push(...data);

      if (data.length < 100) {
        break;
      }

      page++;
    }

    return NextResponse.json(
      { repositories },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  } catch (error) {
    console.error("Errore recupero repository:", error);

    return NextResponse.json({ error: "Errore interno del server" }, { status: 500 });
  }
}
