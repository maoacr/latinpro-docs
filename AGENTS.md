# LatinPro docs — agent rules

This repository is the formal record of LatinPro technical decisions (Astro Starlight).

## Sync rule

Engram memory, this site, and the `pwa` repository must always agree.

- Every accepted decision gets an ADR in `src/content/docs/decisions/` (see the index for conventions)
  and an Engram entry whose topic key the ADR names.
- Every owner requirement or correction is appended verbatim to `src/content/docs/log/index.md`.
- When an open topic is decided, remove it from `src/content/docs/project/open-topics.md` and link the ADR.
- Never create Git remotes; the owner creates them. After every docs commit, push `main` to `origin` (owner standing approval, docs repo only).
- Bilingual (ADR-0004): every page exists in English (`src/content/docs/<path>`) and Spanish
  (`src/content/docs/es/<path>`). Update both in the same commit.

## Development

- Package manager: pnpm.
- Dev server in background: `pnpm astro dev --background`; manage with `astro dev stop|status|logs`.
- Verify before committing: `pnpm build`.
- Astro docs: https://docs.astro.build — Starlight docs: https://starlight.astro.build
