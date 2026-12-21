import assert from "node:assert/strict";

// Read-only smoke test: works before the database or admin secrets are configured.
const base = new URL(process.argv[2] ?? "http://127.0.0.1:8787");
const get = (path) => fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(15000) });

async function getHtml(path) {
  const response = await get(path);
  assert.equal(response.status, 200, `GET ${path} returned ${response.status}`);
  return response.text();
}

const html = await getHtml("/");
assert.match(html, /Ankobra Blue Corridor/, "Expected the Blue Corridor homepage");
const cssPath = html.match(/href="(\/_next\/static\/[^"]+\.css(?:\?[^"]*)?)"/)?.[1];
assert.ok(cssPath, "No Next.js stylesheet found in the homepage");
const css = await get(cssPath);
assert.equal(css.status, 200, `GET ${cssPath} returned ${css.status}`);
assert.match(css.headers.get("content-type") ?? "", /^text\/css/);

// Together these static pages use all five illustrations. Test the image URLs the
// browser receives, as well as the public files behind Next's image handler.
const imagePaths = new Set();
for (const page of ["/", "/model", "/research"]) {
  const markup = page === "/" ? html : await getHtml(page);
  const images = [...markup.matchAll(/<img\b[^>]*?\ssrc="(\/(?:_next\/image\?|images\/)[^"]+)"/g)];
  assert.ok(images.length, `No local illustrations found on ${page}`);
  for (const [, src] of images) {
    const path = src.replaceAll("&amp;", "&");
    imagePaths.add(path);
    const original = new URL(path, base).searchParams.get("url");
    if (original?.startsWith("/images/")) imagePaths.add(original);
  }
}
const links = html.match(/<link\b[^>]*>/g) ?? [];
const icons = [
  ["icon", "/favicon.ico"],
  ["icon", "/favicon.svg"],
  ["apple-touch-icon", "/apple-touch-icon.png"],
];
for (const [rel, path] of icons) {
  assert.ok(
    links.some((link) => link.includes(`rel="${rel}"`) && link.includes(`href="${path}"`)),
    `Missing ${rel} link to ${path}`,
  );
  imagePaths.add(path);
}

for (const path of imagePaths) {
  const response = await get(path);
  assert.equal(response.status, 200, `GET ${path} returned ${response.status}`);
  assert.match(response.headers.get("content-type") ?? "", /^image\//, `Expected image content at ${path}`);
  assert.ok((await response.arrayBuffer()).byteLength, `Empty image at ${path}`);
}

// A server-rendered route distinguishes a working Worker from a static HTML upload.
const admin = await get("/admin");
assert.equal(admin.status, 307, "An anonymous GET /admin should redirect to sign-in");
assert.equal(new URL(admin.headers.get("location") ?? "/", base).pathname, "/admin/login");
console.log(`OK: homepage, stylesheet, ${imagePaths.size} image URLs and admin redirect on ${base.origin}`);
