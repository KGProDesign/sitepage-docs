// docs.sitepage.app: the SitePage hosting and developer hub (PRP-LAUNCH-03 D1-D6, D16). Build with Node 24
// (`.nvmrc`). The sidebar and llms.txt both come from src/nav.mjs.
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";
import starlightLlmsTxt from "starlight-llms-txt";
import rehypeNextSteps from "./plugins/rehype-next-steps.mjs";
import remarkRoutes from "./plugins/remark-routes.mjs";
import { sidebar } from "./src/nav.mjs";
import { SITE, SITE_TITLE } from "./src/site.mjs";

export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  markdown: { remarkPlugins: [remarkRoutes], rehypePlugins: [rehypeNextSteps] },
  integrations: [
    starlight({
      title: SITE_TITLE,
      description:
        "SitePage is static hosting at NAME.sitepage.app that your AI assistant can run from your own folder with one CLI, kgp-site.",
      favicon: "/favicon.svg",
      head: [
        { tag: "link", attrs: { rel: "icon", href: "/favicon.ico", sizes: "32x32" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#8C2828" } },
      ],
      // Long shell lines wrap instead of scrolling, so a phone shows the whole command and its comment.
      expressiveCode: { defaultProps: { wrap: true, preserveIndent: true } },
      lastUpdated: false,
      pagination: false,
      customCss: ["./src/styles/fonts.css", "./src/styles/theme.css"],
      components: {
        Head: "./src/components/Head.astro",
        PageTitle: "./src/components/PageTitle.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        Footer: "./src/components/Footer.astro",
      },
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/KGProDesign" }],
      sidebar,
      plugins: [
        starlightLlmsTxt({ projectName: "SitePage", rawContent: false, demote: ["showcase", "legal"] }),
        // The excluded files are written by scripts/postbuild.mjs; scripts/check-dist.mjs checks they exist.
        starlightLinksValidator({
          sameSitePolicy: "validate",
          exclude: [
            "/llms.txt",
            "/llms-full.txt",
            "/llms-small.txt",
            "/**/*.md",
            "https://docs.sitepage.app/llms*.txt",
            "https://docs.sitepage.app/**/*.md",
          ],
        }),
      ],
    }),
  ],
});
