import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { describe, expect, it } from "vitest";
const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const routes = ["privacy", "terms", "google-data-use", "about", "ai-transparency", "data-management", "delete-account", "security", "support"];
describe("public verification disclosures", () => {
  for (const route of routes) {
    it(`completes and indexes /${route}`, () => {
      const source = read(`./routes/${route}.tsx`);
      expect(source).toContain("DocPage final");
      expect(source).toContain(`https://briefsight.app/${route}`);
      expect(source).toContain("<h2");
      expect(read("../public/sitemap.xml")).toContain(`https://briefsight.app/${route}</loc>`);
    });
  }
  it("links disclosures from the homepage", () => {
    const home = read("./routes/index.tsx");
    for (const route of ["privacy", "terms", "google-data-use", "support"]) expect(home).toContain(`to="/${route}"`);
    expect(home).toContain("Limited Use requirements");
    expect(home).not.toContain("Cloud AI processing is under your control");
  });
  it("explains Google data, retention and deletion", () => {
    const privacy = read("./routes/privacy.tsx");
    for (const phrase of ["SQLCipher", "Limited Use requirements", "Google Account connections", "historical pilot", "Supabase", "not used to train"]) expect(privacy).toContain(phrase);
    expect(read("./routes/google-data-use.tsx")).toContain("gmail.readonly");
  });
});
