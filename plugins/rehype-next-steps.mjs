// The NextSteps wrapper (D4) from the vendored recipe, with this site's headings (PRP-CHURCH-07 D16: speak to the
// person): "Next step for you" and "Next command".
import { rehypeNextSteps } from "../vendor/starlight-llms-recipe/src/next-steps.mjs";

export const NEXT_HEADINGS = ["Next step for you", "Next command"];

export default function rehypeDocsNextSteps(options = {}) {
  return rehypeNextSteps({ headings: NEXT_HEADINGS, ...options });
}
