# Kongle website

A static Astro site with TypeScript, Tailwind CSS, and Markdown/MDX content.

## Local development

```sh
pnpm install
pnpm dev
```

Run `pnpm build` for the production build, `pnpm format` to format files, and `pnpm format:check` to check formatting.

The homepage intro runs on every homepage load. Its timing constants are at the top of `src/scripts/home-intro.ts`.

## Writing updates

Add a `.md` or `.mdx` file in `src/content/newsletter/`. Each file needs `title`, `description`, and `date` frontmatter. An optional `icon` can point to an image under `public`, for example `icon: /assets/post-icon.png`. The filename becomes its URL at `/newsletter/<filename>/`. The archive and home page list update automatically. Edit `src/content/about.mdx` for the About page; it can import Astro components, as shown by `InfoBox`.

## GitHub Pages

Push this project to a GitHub repository with a `main` branch. In **Settings → Pages**, select **GitHub Actions** as the source. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

The build uses `GITHUB_REPOSITORY` to set the correct project path for `https://<owner>.github.io/<repository>/`. When you later add a custom domain, set repository Actions variables `SITE_URL` to your full domain URL and `SITE_BASE` to `/`. Add the domain in GitHub Pages settings and configure its DNS there. The sign-up button currently shows a coming-soon message until a mailing list exists.
