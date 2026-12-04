# Changelog

All notable changes to the SitePage docs (https://docs.sitepage.app) are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). Page slugs are stable: the CLI links to them.

## [Unreleased] - 2026-12-04

### Changed

- Pages speak to the person: "Next step for you"; no "your human" (checked at build).

## [1.0.0] - 2026-11-30

### Added

- The docs site on Astro Starlight, in the SitePage by KG ProDesign brand, grouped into four kinds of page:
  Start here, How-to guides, Reference and Explanations.
- `llms.txt` with every page's Markdown copy grouped by kind and task, plus `llms-full.txt` and `llms-small.txt`.
- A Markdown twin of every page at `/PATH.md`, announced with `<link rel="alternate" type="text/markdown">`.
- "Next step for your human" and "Next command" at the end of every page, checked at build time.
- CLI reference, AI rules and exit-code table generated from the CLI's README and AGENT-USAGE, with a drift test.
- Migration guides for Netlify, Vercel, GitHub Pages and cPanel hosts.
- A Churches section that routes to the church hub, Study The Word and the church template.
- Glossary and "Works with your AI" pages.
- Build checks: static files only, twins, links, no `noindex`, and an AI followability eval kit in `eval/`.
