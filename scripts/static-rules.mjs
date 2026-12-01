// The path rules `kgp-site deploy` applies before it uploads (its "Static files only" list, D8): a functions/
// folder, .ht* names, server script extensions anywhere in a name segment, .user.ini and php.ini, names that end
// in a space or a dot, and names over 255 bytes. kgp-site stays the final authority; the monorepo parity test
// keeps this regex equal to the host's rule.
import { readdirSync } from "node:fs";
import { join } from "node:path";

export const STRICT_EXT_RE = /\.(php\d*|pht|phtml|phar|phps|inc|shtml?|cgi|pl|py|sh|asp|aspx|jsp)(\.|$)/i;
const PHP_CONFIG = /^(\.user\.ini|php\.ini)$/i;
const utf8 = new TextEncoder();

/** Why one path segment is refused, or null. */
export function segmentProblem(seg) {
  if (seg.toLowerCase().startsWith(".ht")) return ".htaccess and .ht* files are not allowed";
  if (STRICT_EXT_RE.test(seg)) return "server-side script files are not allowed in static deploys";
  if (seg.endsWith(" ") || seg.endsWith(".")) return "names may not end in a space or a dot";
  if (utf8.encode(seg).length > 255) return "a name is longer than 255 bytes";
  if (PHP_CONFIG.test(seg)) return "PHP configuration files are not allowed";
  return null;
}

/** "path: problem" for every refused path under dir (folders end in "/" and are not entered). */
export function problems(dir) {
  const out = [];
  const walk = (abs, rel) => {
    for (const e of readdirSync(abs, { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory() && !rel && e.name === "functions") {
        out.push("functions/: a functions folder is not allowed");
        continue;
      }
      const p = segmentProblem(e.name);
      if (p) {
        out.push(`${r}${e.isDirectory() ? "/" : ""}: ${p}`);
        continue;
      }
      if (e.isDirectory()) walk(join(abs, e.name), r);
    }
  };
  walk(dir, "");
  return out;
}
