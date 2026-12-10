// ha-* charter: no filled button. The sort control is an outline on a see-through face; the zoom button sits on the
// banner (frosted face, kept). No other button.
import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const { BASE_STYLE, BANNER_STYLE, FULL_STYLE, MINI_STYLE } = load("stock-card.js", ["BASE_STYLE", "BANNER_STYLE", "FULL_STYLE", "MINI_STYLE"]);
const css = [BASE_STYLE, BANNER_STYLE, FULL_STYLE, MINI_STYLE].join("\n");
const rule = (sel) => css.match(new RegExp(`(?:^|[}\\s])${sel.replace(/[.()]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button", () => {
  assert.match(rule(".sort"), /background: transparent/);
  assert.match(rule(".sort"), /border: 1px solid/);
  for (const sel of ["button", ".btn", ".primary", ".on"]) assert.equal(rule(sel), "", `no ${sel} rule`);
});
