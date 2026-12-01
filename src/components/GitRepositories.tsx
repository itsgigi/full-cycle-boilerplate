"use client";

import { useState } from "react";
import { Star, Lock, Globe, ExternalLink, RefreshCw, Code2, GitFork, BookOpen } from "lucide-react";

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

export default function GitHubRepositories() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRepositories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/github/repositories");
      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("Risposta non valida dal server.");
      }

      if (!response.ok) {
        throw new Error(data.error || "Errore durante il recupero dei repository.");
      }

      if (!Array.isArray(data.repositories)) {
        throw new Error("Formato dei repository non valido.");
      }

      setRepositories(data.repositories);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Errore imprevisto durante il recupero dei repository.",
      );
      setRepositories([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-tight">I tuoi repository</h2>
              <p className="text-sm text-gray-400">Gestisci i tuoi progetti GitHub</p>
            </div>
          </div>
        </div>

        <button
          onClick={fetchRepositories}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition-all hover:bg-gray-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          {loading ? "Importazione..." : "Importa repository"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
        >
          {error}
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && repositories.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
          <div className="mb-4 rounded-2xl bg-white/5 p-4">
            <BookOpen size={30} className="text-gray-400" />
          </div>

          <h3 className="font-semibold">Nessun repository importato</h3>

          <p className="mt-2 max-w-sm text-sm text-gray-400">
            Collega i tuoi progetti GitHub e visualizzali comodamente da qui.
          </p>
        </div>
      )}

      {/* Repository list */}
      <div className="grid gap-4 md:grid-cols-2">
        {repositories.map((repo) => (
          <div
            key={repo.id}
            className="group rounded-2xl border border-white/10 bg-[#111113] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-white/25 hover:bg-[#171719]"
          >
            {/* Card header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-xl bg-white/5 p-2.5 text-gray-300">
                  <Code2 size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-white">{repo.name}</h3>
                  <p className="truncate text-xs text-gray-500">{repo.full_name}</p>
                </div>
              </div>

              <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                {repo.private ? (
                  <span className="flex items-center gap-1">
                    <Lock size={11} /> Privato
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Globe size={11} /> Pubblico
                  </span>
                )}
              </span>
            </div>

            {/* Description */}
            <p className="mt-5 min-h-[40px] text-sm leading-relaxed text-gray-400">
              {repo.description || "Nessuna descrizione disponibile."}
            </p>

            {/* Metadata */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                {repo.language || "Altro"}
              </span>

              <span className="flex items-center gap-1.5">
                <Star size={14} className="text-yellow-400" />
                {repo.stargazers_count}
              </span>
            </div>

            {/* Footer */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm font-medium text-gray-300 transition-colors hover:text-white"
              >
                Apri su GitHub
                <ExternalLink
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
