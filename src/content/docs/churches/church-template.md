---
title: Church template
description: Start a church website with kgp-site init, add reviewed sermons and the optional StudyTheWord.app embed.
kind: how-to
---

The `church` template is a church website: home, plan a visit, giving and a sermon archive. Each sermon page shows
the video, the scripture, a short summary and the small-group discussion guide, and only sermons a person has
reviewed appear. The output is static files, so it deploys to SitePage or any static host.

## Start the site

```sh
kgp-site init my-church --template church --json
```

Then follow the `next` steps from the result: go to the folder, run `npm install`, and `npm run dev` to see the site
at `http://localhost:4321`. The template needs Node 22 or later (Astro 7 asks for 22.23.4 or later). More on `init`
in [Templates and init](/templates-and-init/).

## What the folder holds

- `site.config.json`: the church details (below).
- `src/content/sermons/`: one folder per sermon, the archive.
- `/give/`: links to your giving provider. The site never handles payments.
- `/connect/`: the optional StudyTheWord.app embed.
- `kgp.toml`: SitePage settings (build command `npm run build`, publish folder `dist`).
- `public/_headers`: response headers, including a strict Content-Security-Policy.
- `AGENTS.md`: the rules for AI tools, with the church content rules, plus the small pointer files that load it.

## Church details

Edit `site.config.json`. Every value in it is an example, such as the church name "Example Community Church";
replace them all before you go live.

- `church_name`: shown in the header, the footer and the page titles.
- `service_times`: one line per service, for example `"Sunday 10:30"`.
- `address`: where people find you.
- `give_url`: the page of your giving provider.
- `studytheword_slug`: your church's StudyTheWord.app name. Leave it `null` to hide the Connect page.

## The StudyTheWord.app embed

Set `studytheword_slug` to show your church's StudyTheWord.app page on `/connect/`, embedded from
`https://studytheword.app/embed/SLUG`, with a "Connect" link in the menu. Leave it `null` and there is no embed and
no Connect page. Member data stays in StudyTheWord.app; the website reads nothing from it.

## Add a sermon

Copy a reviewed sermon package folder into `src/content/sermons/`, named by date and a short name, for example
`2026-02-01-the-good-shepherd/`. The folder format, and how to make a package with your AI assistant each week,
are on the church hub: [churchai.sitepage.app/start/](https://churchai.sitepage.app/start/).

- Only packages with `status: reviewed` or `status: published` and an empty `generated` list appear on the site.
  The build prints a `[sermons] skipped` line for each other one.
- The template ships with one invented example sermon. Delete its folder when you add your first.
- An AI never changes `status`, `reviewed_by` or `generated`, and never writes or rewrites sermon content.

## Keep member data off the site

No prayer requests, congregant names, phone numbers, email addresses or photos of people go into this site, and no
photos of children. Examples use invented churches only.

## Deploy

```sh
kgp-site link --site NAME --json   # once per folder
kgp-site deploy --json             # a draft; the live site does not change
```

[Link and deploy](/link-and-deploy/) has the details. Publish the draft only when your human asks.

To use another static host instead, run `npm run build` and publish the `dist/` folder there.

## Next step for your human

Choose the church's StudyTheWord slug, or leave it empty, and review the sample sermon before you replace it.

## Next command

```sh
kgp-site deploy --json
```
