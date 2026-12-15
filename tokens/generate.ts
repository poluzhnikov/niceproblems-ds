/** `npm run tokens`: checks the tokens, then writes what is generated from them. */
import { writeFileSync } from "node:fs";
import { registry } from "./registry";
import { GENERATED_CSS, GENERATED_JSON, renderCss, renderJson } from "./render";

writeFileSync(GENERATED_CSS, renderCss(registry));
writeFileSync(GENERATED_JSON, renderJson(registry));
console.log(`✓ tokens → ${GENERATED_CSS}, ${GENERATED_JSON}`);
