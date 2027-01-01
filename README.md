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

### Prepare the pair

1. Edit drafts independently. Publish both in the same PR by setting both `draft` flags to `false`. Keep `src/content/blog-legacy.json` empty. The example draft `welcome` needs an English partner before publication.
2. Write each title, description, body, tags and optional SEO title in the target language. Link to articles and documentation in that language. Check section anchors separately because translated headings can have different IDs.
3. In MDX, share components using relative imports such as `../../../components/blog/WindowsShot.astro`. Add UI strings to both languages in `src/lib/blog-copy.ts` and select them with `blogCopy(Astro.currentLocale)`. Pass localized feedback to browser code via data attributes. Preserve practice text, answers and commands.
4. Translate alt text, captions and controls. Reuse existing screenshots until the apps have English interfaces.
5. Add each absolute article URL once under its language heading in `public/llms.txt`. Follow the existing `- [Title](URL): Summary` format. Use an English description of the Vietnamese resource under **Blog in Vietnamese**. Under **Blog in English**, copy the English frontmatter title and description exactly.

### Check before opening a PR

```sh
pnpm format:check
pnpm blog:check
pnpm blog:test
pnpm check
pnpm build
node --experimental-strip-types --test scripts/blog-demos.test.mjs
pnpm seo:check
```

The zero, one and eleven English article builds use disposable migration fixtures. The demo and SEO checks after the production build cover the actual articles. Vietnamese remains the default. The apps use `/blog/feed.json` for Vietnamese and the English edition has its own feed at `/en/blog/feed.json`.

Run `pnpm preview` locally. Check both language directions on mobile and desktop in light and dark mode. Open each new article from the list and verify that the switcher opens its translation. On the list, switch languages on page 2, reload and try Back and Forward. Page 1 should have no page parameter. Check keyboard focus, demo feedback and the list with JavaScript disabled.
