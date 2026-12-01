<!--
  Questo README è il biglietto da visita del progetto: è la prima cosa che legge un recruiter.
  Si completa sprint dopo sprint. Le sezioni con [DA COMPLETARE] le scrivi tu man mano.
-->

# Case Study Builder

> Trasforma i progetti a cui hai contribuito in casi studio pronti per il tuo portfolio.

**Sito live:** [DA COMPLETARE dopo il primo deploy] · ![CI](https://github.com/OWNER/case-study-builder/actions/workflows/ci.yml/badge.svg)

<!-- Nome provvisorio: il nome definitivo si sceglie al kickoff. -->

## Il problema

Chi lavora su progetti di gruppo (all'ITS, in un bootcamp, in tirocinio) ha difficoltà a mostrare il proprio contributo. Un recruiter che apre GitHub vede repository caricati da altri e non capisce cosa ha fatto la singola persona. Design, flussi e scelte di interfaccia spesso non lasciano traccia nei commit.

## Come funziona

1. Accedi con il tuo account GitHub.
2. Scegli un repository a cui hai lavorato.
3. Racconti il tuo contributo: ruolo, aree, link a pull request, file o progetti Figma.
4. L'app legge il repository e unisce queste informazioni con quello che hai scritto.
5. L'AI prepara la bozza del caso studio: problema, ruolo, cosa hai costruito, scelte, cosa hai imparato.
6. Correggi la bozza e la pubblichi come pagina del tuo portfolio.

## Stack

- [Next.js](https://nextjs.org) (App Router), React e TypeScript
- Tailwind CSS
- Supabase: database Postgres e login con GitHub
- API di un modello AI per le bozze
- Vitest e Testing Library per i test unitari, Playwright per i test end-to-end
- GitHub Actions per la CI, Vercel per il deploy

## Architettura

[DA COMPLETARE] Come è organizzato il codice e perché. Un diagramma semplice aiuta molto.

```
src/
  app/          pagine e layout (App Router)
  components/   componenti riutilizzabili
  lib/          dati, tipi e funzioni di supporto
e2e/            test end-to-end
docs/adr/       decisioni tecniche
```

## Row Level Security (RLS)

Per garantire la sicurezza e la protezione dei dati, è stata implementata la Row Level Security (RLS) sulle tabelle case_studies e repositories.
Le policy consentono agli utenti autenticati di eseguire operazioni CRUD (Create, Read, Update, Delete) sui record di propria competenza.

Tabella case_studies

Sono state definite le seguenti policy:

Policy Operazione Ruolo
case_studies_select_own SELECT authenticated
case_studies_insert_own INSERT authenticated
case_studies_update_own UPDATE authenticated
case_studies_delete_own DELETE authenticated
Tabella repositories

Sono state definite le seguenti policy:

Policy Operazione Ruolo
repositories_select_own SELECT authenticated
repositories_insert_own INSERT authenticated
repositories_update_own UPDATE authenticated
repositories_delete_own DELETE authenticated
Funzionamento delle policy

Le policy sono organizzate per gestire le quattro principali operazioni sul database:

SELECT: consente all'utente di visualizzare i propri record.
INSERT: consente all'utente di inserire nuovi record associati al proprio account.
UPDATE: consente all'utente di modificare esclusivamente i propri record.
DELETE: consente all'utente di eliminare esclusivamente i propri record.

Tutte le policy sono applicate al ruolo authenticated, riservando queste operazioni agli utenti autenticati.

## Obiettivo della sicurezza

L'utilizzo della Row Level Security permette di gestire l'accesso ai dati direttamente a livello di database, contribuendo a isolare i dati dei diversi utenti e impedendo accessi o modifiche non autorizzati.

Questa configurazione aggiunge un ulteriore livello di sicurezza all'applicazione, centralizzando il controllo degli accessi all'interno del database.

## Decisioni tecniche

Le scelte importanti sono documentate in [`docs/adr`](docs/adr): cosa si è deciso, quali alternative c'erano e perché.

## Avvio in locale

Serve Node.js 22 (vedi `.nvmrc`).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Il sito è su [http://localhost:3000](http://localhost:3000).

## Script

| Comando            | Cosa fa                                            |
| ------------------ | -------------------------------------------------- |
| `npm run dev`      | Server di sviluppo                                 |
| `npm run build`    | Build di produzione                                |
| `npm run check`    | Lint, tipi, formattazione e test, prima di ogni PR |
| `npm test`         | Test unitari                                       |
| `npm run test:e2e` | Test end-to-end (prima: `npx playwright install`)  |
| `npm run format`   | Formatta il codice con Prettier                    |

## Come lavoro

Ogni modifica passa da un ticket, un branch e una pull request con code review. Il flusso è descritto in [CONTRIBUTING.md](CONTRIBUTING.md).

## Dove sbaglia e perché

[DA COMPLETARE] Esempi di bozze sbagliate dell'AI e la loro causa.

## Cosa ho imparato

[DA COMPLETARE] 3–5 punti concreti. È la sezione da cui partono le domande nei colloqui.

---

Progetto realizzato nel percorso [Full Cycle](https://full-cycle-beta.vercel.app), con code review di un mentor.
