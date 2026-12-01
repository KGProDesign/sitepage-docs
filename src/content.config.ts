// The docs collection. Every page says which of the four kinds it is (charter C11, D16): a page without `kind`
// fails the build here, and scripts/check-source.mjs also checks it against the page's nav group.
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        kind: z.enum(["start", "how-to", "reference", "explanation"]),
      }),
    }),
  }),
};
