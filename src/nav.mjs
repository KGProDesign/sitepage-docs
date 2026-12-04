// The one source for the Starlight sidebar (astro.config.mjs) and the page sections of llms.txt
// (scripts/postbuild.mjs), grouped by kind (D6, D16, charter C11). A page is added here in the same change that
// creates it: the build and the source check both fail on a slug without a file, or a file without a slug.

export const kinds = [
  { id: "start", label: "Start here" },
  { id: "how-to", label: "How-to guides" },
  { id: "reference", label: "Reference" },
  { id: "explanation", label: "Explanations" },
];

export const groups = [
  { kind: "start", label: "Start here", items: ["index", "start-here"] },
  {
    kind: "how-to",
    label: "Set up",
    items: ["guides/sign-up", "sign-in", "templates-and-init", "templates/church"],
  },
  {
    kind: "how-to",
    label: "Deploy and release",
    items: ["link-and-deploy", "releases-and-rollback", "guides/previews"],
  },
  {
    kind: "how-to",
    label: "Configure",
    items: ["redirects-and-headers", "env-vars", "logs", "guides/ci"],
  },
  { kind: "how-to", label: "Domains", items: ["custom-domains"] },
  { kind: "how-to", label: "When something fails", items: ["troubleshooting"] },
  {
    kind: "how-to",
    label: "Move from another host",
    items: ["migrate/netlify", "migrate/vercel", "migrate/github-pages", "migrate/cpanel"],
  },
  {
    kind: "reference",
    label: "Reference",
    items: ["reference/cli", "reference/ai-rules", "limits", "glossary", "works-with-your-ai", "legal"],
  },
  { kind: "how-to", label: "Use with AI", items: ["ai/plugins", "ai/any-ai"] },
  { kind: "explanation", label: "Explanations", items: ["faq", "showcase"] },
];

// Church topics (start, prompts, sermon package format, sermon pipeline, church site guidance) live on
// churchai.sitepage.app (charter C11, PRP-CHURCH-06). Docs links the church hub from the home page, the church
// template page and llms.txt "Related hubs" only; never add church hub pages here.

/** Pages listed under "## Optional" in llms.txt instead of their group. */
export const optional = ["faq", "showcase", "legal"];

/** Short sidebar labels where the page title is long. */
export const labels = {};

/** Starlight sidebar: one top-level group per kind; How-to guides nests its task groups. */
export const sidebar = kinds
  .map((k) => {
    const gs = groups.filter((g) => g.kind === k.id);
    const item = (slug) => (labels[slug] ? { slug, label: labels[slug] } : { slug });
    const entries =
      gs.length === 1
        ? gs[0].items.filter((i) => i !== "index").map(item)
        : gs.map((g) => ({ label: g.label, items: g.items.filter((i) => i !== "index").map(item) }));
    return { label: k.label, items: entries };
  })
  .filter((s) => s.items.length);
