import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import assert from "node:assert/strict";

const redirect = JSON.parse(readFileSync(".wrangler/deploy/config.json", "utf8"));
assert.equal(typeof redirect.configPath, "string", "Missing generated Wrangler config");
const configPath = resolve(".wrangler/deploy", redirect.configPath);
const config = JSON.parse(readFileSync(configPath, "utf8"));
assert.equal(typeof config.main, "string", "Missing Worker entry");
assert.ok(existsSync(resolve(dirname(configPath), config.main)), "Missing Worker bundle");
assert.equal(typeof config.assets?.directory, "string", "Missing static asset binding");
const assets = resolve(dirname(configPath), config.assets.directory);
for (const name of ["favicon.png", "robots.txt", "sitemap.xml", "badges/app-store.svg", "badges/google-play.svg"]) {
  assert.ok(existsSync(resolve(assets, name)), `Missing asset: ${name}`);
}
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(resolve(dir, e.name)) : [resolve(dir, e.name)]);
}
for (const file of walk(resolve(assets)).filter(f => /\.(js|mjs|html)$/.test(f))) {
  const data = readFileSync(file, "utf8");
  assert.ok(!data.includes("/__l5e/assets-v1/"), `Lovable asset dependency: ${file}`);
}
console.log("Cloudflare Worker entry, static assets and independent brand assets verified.");
