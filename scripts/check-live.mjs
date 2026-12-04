// Read-only deployment smoke check. No waitlist submissions or credentials.
const origin = new URL(process.argv[2] || "https://briefsight.app");
if (origin.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(origin.hostname)) {
  throw new Error("Use HTTPS for public verification.");
}
const routes = {
  "/": ["Briefsight", "/privacy", "/google-data-use", "/terms", "/brand/briefsight-logo-v2.png"],
  "/privacy": ["Privacy Policy", "Limited Use requirements", "SQLCipher", "gmail.modify"],
  "/google-data-use": ["Google Data Use", "gmail.readonly", "gmail.modify", "UNREAD"],
  "/terms": ["Terms of Service"],
  "/about": ["About Briefsight"],
  "/ai-transparency": ["AI Transparency"],
  "/security": ["Security"],
  "/data-management": ["Data Management"],
  "/delete-account": ["Delete your account"],
  "/support": ["Support", "support@briefsight.app"],
  "/robots.txt": ["Sitemap:"],
  "/sitemap.xml": ["https://briefsight.app/privacy"],
  "/favicon.png": [],
  "/brand/briefsight-logo-v2.png": [],
};
let failures = 0;
for (const [path, markers] of Object.entries(routes)) {
  try {
    const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(15000) });
    const final = new URL(response.url);
    if (response.status !== 200 || final.origin !== origin.origin) throw new Error(`HTTP ${response.status}; final ${final.href}`);
    if (path.endsWith(".png")) {
      if (!response.headers.get("content-type")?.includes("image/png")) throw new Error("Wrong icon MIME type");
      if ((await response.arrayBuffer()).byteLength === 0) throw new Error("Empty icon");
    } else {
      const body = await response.text();
      if (!markers.every(marker => body.includes(marker))) throw new Error("Missing expected page content");
      if (/full text of this page is being finalised|\/__l5e\/assets-v1\//i.test(body)) throw new Error("Placeholder or missing hosting dependency");
      if (path === "/" && /\/badges\/(app-store|google-play)\.svg/.test(body)) throw new Error("Store badges still visible");
      if (!path.includes(".") && !response.headers.get("content-type")?.includes("text/html")) throw new Error("Expected HTML");
    }
    console.log("PASS", path);
  } catch (error) {
    failures++;
    console.error("FAIL", path, error.message);
  }
}
console.log(`${Object.keys(routes).length - failures}/${Object.keys(routes).length} public endpoints passed`);
if (failures) process.exitCode = 1;
