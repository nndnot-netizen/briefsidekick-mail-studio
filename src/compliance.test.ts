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

describe("independent hosting", () => {
  it("uses a local brand icon without store badges or launch captions", () => {
    const home = read("./routes/index.tsx");
    expect(read("./components/site/Chrome.tsx")).toContain('src="/brand/briefsight-logo-v2.png"');
    expect(read("./components/site/Chrome.tsx")).toContain("<Logo footer />");
    const logo = readFileSync(new URL("../public/brand/briefsight-logo-v2.png", import.meta.url));
    expect(logo.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect(logo.readUInt32BE(16)).toBe(240);
    expect(logo.readUInt32BE(20)).toBe(240);
    expect(readFileSync(new URL("../public/favicon.png", import.meta.url)).equals(logo)).toBe(true);
    const root = read("./routes/__root.tsx");
    for (const marker of ['rel: "icon"', 'rel: "apple-touch-icon"', 'property: "og:image"', 'name: "twitter:image"']) expect(root).toContain(marker);
    expect(root).toContain("https://briefsight.app/brand/briefsight-logo-v2.png");
    expect(read("./components/site/Chrome.tsx")).not.toContain(".asset.json");
    expect(home).not.toContain("StoreBadges");
    expect(home).not.toContain("Coming soon");
    expect(home).not.toContain("/badges/");
  });
  it("discloses the development restricted scope without claiming it has shipped", () => {
    for (const route of ["privacy", "google-data-use"]) {
      const source = read(`./routes/${route}.tsx`);
      expect(source).toContain("https://www.googleapis.com/auth/gmail.modify");
      expect(source).toContain("UNREAD");
      expect(source).toContain("read-only");
    }
    expect(read("./routes/google-data-use.tsx")).toContain("not yet released to the public");
    expect(read("./routes/ai-transparency.tsx")).toContain("not a production email-generation engine");
    expect(read("./routes/index.tsx")).toContain("All and Unread filters");
    expect(read("./routes/index.tsx")).not.toContain("what you're waiting on");
    expect(read("./routes/security.tsx")).toContain("rather than a second database encryption layer");
  });
  it("keeps the public waitlist independent of browser authentication", () => {
    expect(read("./start.ts")).not.toContain("attachSupabaseAuth");
    expect(read("./start.ts")).toContain("csrfMiddleware");
    expect(read("./lib/waitlist.functions.ts")).toContain("client.server");
    expect(read("./lib/waitlist.functions.ts")).not.toContain("error.message");
    expect(read("./components/site/Waitlist.tsx")).toContain("onError");
  });
  it("sets basic security headers for dynamic responses", () => {
    expect(read("./server.ts")).toContain("X-Content-Type-Options");
    expect(read("./server.ts")).toContain("Referrer-Policy");
    expect(read("./server.ts")).toContain("X-Frame-Options");
  });
});
