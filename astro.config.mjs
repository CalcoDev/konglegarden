import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const repositoryOwner = process.env.GITHUB_REPOSITORY?.split("/")[0];

export default defineConfig({
  site:
    process.env.SITE_URL ||
    (repositoryOwner
      ? `https://${repositoryOwner}.github.io`
      : "http://localhost:4321"),
  base: process.env.SITE_BASE || (repositoryName ? `/${repositoryName}` : "/"),
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
