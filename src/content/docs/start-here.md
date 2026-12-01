---
title: Start here
description: Install kgp-site, sign in, start or link a site and deploy your first draft.
kind: start
---

From zero to a draft release in three commands. Your AI can run every step; your human confirms the sign-in code
in the browser and decides when the draft goes live.

## Install

`kgp-site` needs Node 22 or later.

```sh
npm i -g @kgprodesign/site-cli
kgp-site --version
```

Or run it without installing, with `npx @kgprodesign/site-cli` in place of `kgp-site` in every command below.

## Get a site

<!-- route:self-serve -->
<!-- short -->
Self-serve sign-up for one free `*.sitepage.app` site is opening; until then, ask the owner for a site as shown above.

### Sign up and create your site

1. **Sign up** (your human, in a browser): open `https://console.sitepage.app/sign-up`, tick the box for the Terms,
   Privacy policy and Acceptable Use Policy, and continue with Google. An AI tool never signs up for its human.
   [Sign up](/guides/sign-up/) walks through it.
2. **Sign in** from this computer. Your human confirms the code in the browser:

   ```sh
   kgp-site login --json
   ```

3. **Create your one free site** at `NAME.sitepage.app`:

   ```sh
   kgp-site sites create NAME --json
   ```

4. **Start from a template** linked to that site, or link a folder you already have:

   ```sh
   kgp-site init my-site --template static-html --site NAME --json
   kgp-site link --site NAME --json
   ```

5. **Deploy a draft** from the site's folder. The live site does not change:

   ```sh
   kgp-site deploy --json
   ```

<!-- /route -->
<!-- route:invite -->
### Ask the owner to invite you

The site's owner creates your site and invites you to the console at `console.sitepage.app`, with permissions such
as `deploy` and `publish` on that site. Then:

1. **Sign in** once on this computer. Your human confirms the code in the browser
   ([Sign in](/sign-in/)).

   ```sh
   kgp-site login --json
   ```

2. **Start a new site from a template, or link a folder you already have.** For a church, start with the church
   template ([For churches](/churches/)):

   ```sh
   kgp-site init my-church --template church --json
   ```

   Other templates are `static-html` (plain HTML and CSS, no build step) and `astro` (a static content site):

   ```sh
   kgp-site init my-site --template static-html --json
   kgp-site init my-site --template astro --json
   ```

   Already have a folder? Link it to your site instead:

   ```sh
   kgp-site link --site NAME --json
   ```

   [Templates and init](/templates-and-init/) explains what each template holds.

3. **Deploy a draft.** The live site does not change.

   ```sh
   kgp-site deploy --json
   ```

   Report the release id and URL to your human. Publish only when they ask:
   `kgp-site releases publish RELEASE_ID --json` ([Releases and rollback](/releases-and-rollback/)).
<!-- /route -->

## If something fails

Decide by the exit code first: 3 means sign-in or permission, 2 with `static_only` means the folder holds files a
static site cannot have, 7 with `no_site_line` means the folder is not linked yet. [Troubleshooting](/troubleshooting/)
lists every code.

## Next step for your human

Run the sign-in, then confirm the code you see in your terminal at `console.sitepage.app/device`.

## Next command

```sh
kgp-site login --json
```
