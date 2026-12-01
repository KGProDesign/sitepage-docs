# docs.sitepage.app design

The SitePage docs use the KG ProDesign 2026 brand (Urban Gray Pearl with the maroon accent) on Astro Starlight.
Tokens come from `sites/sitepage.app/README.md` and `sites/parked/README.md` (both copied from `brand/2026/README.md`). No new colours are invented here.
The church hub (`sites/churchai/`) uses the same mapping, so the two hubs look like one system (charter C11).

## Tokens mapped onto Starlight

Dark is Starlight's default (`:root`); light is `:root[data-theme='light']`.

| Starlight var | Dark (`:root`) | Light (`:root[data-theme='light']`) |
|---|---|---|
| `--sl-color-black` | `--kgp-bg-base` #09090B | #FFFFFF |
| `--sl-color-gray-6` | `--kgp-bg-surface` #18181B | #FAFAFA |
| `--sl-color-white` | `--kgp-text-primary` #FAFAFA | #18181B |
| `--sl-color-gray-2` | `--kgp-text-secondary` #D4D4D8 | #52525B |
| `--sl-color-gray-3` | `--kgp-text-muted` #A1A1AA | #71717A |
| `--sl-color-hairline` | `--kgp-border-light` #27272A | #E5E7EB |
| `--sl-color-accent` | `--kgp-accent` #E07070 | #8C2828 |
| `--sl-color-accent-high` | `--kgp-accent-dark` #F09A9A | #6E1F1F |
| `--sl-color-accent-low` | `--kgp-accent-light` #3A1616 | #F7E8E8 |
| `--sl-font` | Sora, system-ui, sans-serif | same |

Muted text uses the contrast-safe pair: #A1A1AA on #09090B is 7.76:1 and #71717A on #FFFFFF is 4.83:1
(#A1A1AA on white would be 2.56:1). Accent: #8C2828 on #FFFFFF is 8.57:1, #E07070 on #09090B is 6.37:1, and
#6E1F1F on #FFFFFF is 11.2:1 (`node scripts/brand-contrast.mjs`). Text on an accent fill is #FFFFFF in light and
#09090B in dark (`--kgp-text-on-accent`).

## Font and logo

- Sora 300 to 700, latin, self-hosted from `src/assets/fonts/sora-latin.woff2` so Vite hashes it under `/_astro/`.
  `font-display: swap`. The licence ships as `/OFL.txt`. No font or script from another origin.
- Header: the KGP shield (`src/assets/kgp-mark-color.svg`, from `brand/2026/mark/`) and "SitePage" as live text in
  Sora 600, with "docs" muted. No SitePage wordmark exists yet. Under 560 px only the shield shows, and the words
  stay for screen readers (the shield alone in tight spaces).
- Favicon: `favicon.ico` and `favicon.svg` from `brand/2026/favicon/`. Social card: `kgp-og-image-1200x630.png`.
- Footer: "SitePage by KG ProDesign" linking https://kgprodesign.com. Never the retired red-slash logo, never the
  old blue accent.

## Components

| Component | Spec |
|---|---|
| NextSteps | `<section class="next-steps">` around the last two H2 sections ("Next step for your human", "Next command"), added by `plugins/rehype-next-steps.mjs`. Surface background, 1 px hairline border, 4 px accent rule on the left, headings at h3 size. The command block keeps Expressive Code and its copy button. Same in light and dark. |
| GiveThisToYourAI | Home page only. A fenced `text` block with the Expressive Code title "Give this to your AI". Accent border and a soft accent title bar; the copy button is built in. The prompt is set in the body font, wrapped, so a person can read it. |
| ExitCodeTable | The generated table in `troubleshooting.md`. Code column in the mono font, zebra rows on the surface colour, scrolls inside its own box on phones. |

Every page also shows its kind (Start here, How-to guide, Reference, Explanation) as a small label above the title
(charter C11).

## Motion

None beyond Starlight's defaults. Anything added respects `prefers-reduced-motion`.

## Design skill

`frontend-design` was used for the NextSteps and GiveThisToYourAI blocks only, inside the tokens above.
