# Funput Landing

Official marketing site for [Funput](https://funput.app) — an open-source Vietnamese input method for **iOS**, **Android**, **macOS**, **Windows**, and **Linux**.

**Live site:** [funput.app](https://funput.app)

Built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/) 4. Static output is served via nginx in Docker.

## Prerequisites

- [Node.js](https://nodejs.org/) **22.12+** (Node 26 recommended for Docker)
- [pnpm](https://pnpm.dev/) **11.5+** (see `packageManager` in `package.json`)

## Getting started

```bash
pnpm install
pnpm dev --background
```

Open [http://localhost:4321](http://localhost:4321).

### Preview Tết 2027

On the dev server, open [New Year's Eve](http://localhost:4321/?tet=2027-02-05T23:59:52) to cross midnight in eight seconds or [mùng 1](http://localhost:4321/?tet=2027-02-06) to see the fireworks immediately. The animation loops while the hero is visible. The selector lets you explore all four chapters and the 17 daily envelopes in Vietnam time (UTC+7). Remove `?tet=…` to return to the real clock. The production build ignores this parameter.

Run `node --experimental-strip-types --test scripts/tet-calendar.test.mjs` to check date boundaries and bilingual wishes.

## Scripts

| Command             | Description                       |
| ------------------- | --------------------------------- |
| `pnpm dev`          | Dev server                        |
| `pnpm build`        | Production static build (`dist/`) |
| `pnpm preview`      | Preview the production build      |
| `pnpm check`        | Astro + TypeScript checks         |
| `pnpm format`       | Format with Prettier              |
| `pnpm format:check` | Check Prettier formatting         |

## Project layout

```
website/
├── public/              # Static assets (icons, robots, OG image, llms.txt)
├── src/
│   ├── components/      # Home experience, shared header/footer, SEO
│   ├── content/
│   │   ├── blog/        # Blog Markdown/MDX (Content Collections)
│   │   └── privacy.md   # Privacy policy (Markdown)
│   ├── content.config.ts
│   ├── layouts/         # Shared page layouts
│   ├── lib/             # Constants, platforms, SEO helpers
│   ├── pages/           # File-based routes
│   └── styles/          # Global CSS (Tailwind + design tokens)
├── .github/workflows/   # CI (format, check, build)
├── astro.config.mjs
├── Dockerfile
├── nginx.conf
└── package.json
```

## Docker

Multi-stage image: Node 26 (build) + nginx alpine (serve `dist/`).

```bash
docker build -t funput-landing .
docker run --rm -p 8080:80 funput-landing
```

Then open [http://localhost:8080](http://localhost:8080).

## Links

- **Main repository:** [github.com/Funput/Funput](https://github.com/Funput/Funput)
- **Docs:** [docs.funput.app](https://docs.funput.app)
- **Windows (Microsoft Store):** [Funput on Microsoft Store](https://apps.microsoft.com/store/detail/9NR3WL5PD4ZS)
- **Releases:** [github.com/Funput/Funput/releases](https://github.com/Funput/Funput/releases)

## Contributing

1. Fork the repository and create a feature branch.
2. Install dependencies with `pnpm install`.
3. Make your changes; keep structure and copy consistent with the existing site.
4. Before opening a pull request, run `pnpm format:check`, `pnpm check`, and `pnpm build`.
5. Open a PR with a clear description of the change.

## License

See [LICENSE](LICENSE) and [NOTICE](NOTICE).

## Design system

The site uses a paper, orange, and sage palette with Vietnamese typography. Shared tokens, layout utilities, and article typography live in `src/styles/global.css`. `BaseLayout.astro` supplies the same header and footer to every page.

- `HomeExperience.astro`: landing page and interactive tone marks.
- `ReadingLayout.astro`: blog articles and the privacy policy, with a heading-based table of contents.
- `src/components/blog/BlogIndex.astro`: journal listing and empty state. Draft posts stay unpublished.

Manage the background preview with `pnpm astro dev status`, `pnpm astro dev logs`, and `pnpm astro dev stop`.

## Publishing bilingual blog posts

Run `pnpm blog:new` for prompts, or supply a stable key, Vietnamese slug, English slug and format in that order.

```sh
pnpm blog:new typing-guide huong-dan-go typing-guide mdx
```

This creates two drafts under `src/content/blog/{vi,en}/`. Use lowercase ASCII letters, digits and single hyphens. Choose `md` for prose or `mdx` for components. Keep the same `translationKey` and UTC publication date in both files. Filenames determine the public URL and feed ID, so keep them stable after publication.

1. Write each title, description, body and tags in the target language. Localize image descriptions, internal links and optional SEO titles. Use relative imports such as `../../../components/blog/WindowsShot.astro` in MDX.
2. Drafts can be edited independently. When both articles are ready, set both draft flags to false and add both absolute URLs to `public/llms.txt`.
3. Run `pnpm blog:check`, `pnpm blog:test`, `pnpm check`, `pnpm build` and `pnpm seo:check`. Check language switching and pagination in the preview. The test builds use a temporary copy, including scenarios with zero, one and eleven English articles.

For an existing Vietnamese article, create only its English counterpart using the original key and publication date. Keep the key in `src/content/blog-legacy.json` until the translation is published, then remove it in the same PR. Never add exceptions. PR checks compare this list with the target commit. The original draft `welcome` requires a translation before publication.

The first published English article activates `/en/blog/` and `/en/blog/feed.json`. Until then the English navigation links to the Vietnamese blog. The existing `/blog/feed.json` stays Vietnamese for app compatibility.
