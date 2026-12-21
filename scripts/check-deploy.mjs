import assert from "node:assert/strict";

// Read-only smoke test: works before the database or admin secrets are configured.
const base = new URL(process.argv[2] ?? "http://127.0.0.1:8787");
const get = (path) => fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(15000) });

const home = await get("/");
assert.equal(home.status, 200, `GET / returned ${home.status}`);
const html = await home.text();
assert.match(html, /Ankobra Blue Corridor/, "Expected the Blue Corridor homepage");
const cssPath = html.match(/href="(\/_next\/static\/[^"]+\.css(?:\?[^"]*)?)"/)?.[1];
assert.ok(cssPath, "No Next.js stylesheet found in the homepage");
const css = await get(cssPath);
assert.equal(css.status, 200, `GET ${cssPath} returned ${css.status}`);
assert.match(css.headers.get("content-type") ?? "", /^text\/css/);

// A server-rendered route distinguishes a working Worker from a static HTML upload.
const admin = await get("/admin");
assert.equal(admin.status, 307, "An anonymous GET /admin should redirect to sign-in");
assert.equal(new URL(admin.headers.get("location") ?? "/", base).pathname, "/admin/login");
console.log(`OK: homepage, stylesheet and admin redirect on ${base.origin}`);
