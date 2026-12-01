import { siteConfig } from "@/lib/site";
import RepoList from "@/components/RepoList";
import { Suspense } from "react";
import GitHubRepositories from "@/components/GitRepositories";

// Sprint 1, ticket «Home del portfolio»: sostituisci questo contenuto con la tua home.
export default function HomePage() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-24">
      {/* <Suspense fallback={<p>Caricamento delle repository...</p>}>
        <RepoList />
      </Suspense> */}
      <GitHubRepositories />
    </main>
  );
}
