# LatinPro Docs

Technical decisions and architecture for the LatinPro artistic gymnastics and cheerleading academy platform,
built with [Astro Starlight](https://starlight.astro.build).

## Structure

```
src/content/docs/
├── index.mdx          # Home
├── project/           # Overview, open topics
├── architecture/      # Accepted architecture
├── decisions/         # ADRs (NNNN-title.md)
└── log/               # Owner requirements, verbatim
```

## Commands

| Command        | Action                                  |
| :------------- | :-------------------------------------- |
| `pnpm install` | Install dependencies                    |
| `pnpm dev`     | Dev server at `localhost:4321`          |
| `pnpm build`   | Build to `./dist/`                      |
| `pnpm preview` | Preview the build                       |

Agent rules: see [AGENTS.md](./AGENTS.md).
