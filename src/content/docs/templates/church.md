---
title: Church template
description: Start a church website with kgp-site init, then edit its settings, add to the sermon archive and deploy.
kind: how-to
---

The `church` template is a static church website: home, plan a visit, giving and a sermon archive. The output is
static files, so it deploys to SitePage or any static host. This page covers the template itself. Why a church
would use it, and the content rules for church sites, are on the church hub:
[Put it on a SitePage church site](https://churchai.sitepage.app/how-to/sitepage-church-site/).

## Start the site

```sh
kgp-site init my-church --template church --json
```

Then follow the `next` steps from the result: go to the folder, run `npm install`, and `npm run dev` to see the site
at `http://localhost:4321`. The template needs Node 22 or later (Astro 7 asks for 22.23.4 or later). More on `init`
in [Templates and init](/templates-and-init/).

## What the folder holds

- `site.config.json`: the site settings (below).
- `src/content/sermons/`: one folder per sermon, the archive.
- `/give/`: links to the giving provider. The site never handles payments.
- `/connect/`: the optional [Study The Word](https://studytheword.app) embed.
- `kgp.toml`: SitePage settings (build command `npm run build`, publish folder `dist`).
- `public/_headers`: response headers, including a strict Content-Security-Policy.
- `AGENTS.md`: the rules for AI tools, plus the small pointer files that load it.

## Settings

Edit `site.config.json`. Every value in it is an example, such as the name "Example Community Church"; replace them
all before you go live.

- `church_name`: shown in the header, the footer and the page titles.
- `service_times`: one line per service, for example `"Sunday 10:30"`.
- `address`: shown on the plan-a-visit page.
- `give_url`: the page of the giving provider.
- `studytheword_slug`: the church's Study The Word name. `null` hides the Connect page.

## The Connect page

With `studytheword_slug` set, `/connect/` embeds `https://studytheword.app/embed/SLUG` and the menu gains a
"Connect" link. With `null` there is no embed and no Connect page. The website reads no data from Study The Word.

## The sermon archive

Each folder in `src/content/sermons/` is a sermon package, named by date and a short name, for example
`2026-02-01-the-good-shepherd/`. Each sermon page shows the video, the scripture, a short summary and the
discussion guide. The package format is defined on the church hub.

- The build shows only packages with `status: reviewed` or `status: published` and an empty `generated` list, and
  prints a `[sermons] skipped` line for each other one.
- The template ships with one invented example. Delete its folder when you add the first real one.

## Deploy

```sh
kgp-site link --site NAME --json   # once per folder
kgp-site deploy --json             # a draft; the live site does not change
```

[Link and deploy](/link-and-deploy/) has the details. Publish the draft only when the user asks.

To use another static host instead, run `npm run build` and publish the `dist/` folder there.

## Next step for you

Fill in `site.config.json`, and choose the Study The Word name or leave it `null`.

## Next command

```sh
kgp-site deploy --json
```
