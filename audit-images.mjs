const BASE = "https://mairatechindustry.in";
const SITEMAP = `${BASE}/sitemap-0.xml`;
const CONCURRENCY = 8;

const headers = {
  "user-agent": "MairaTech-Image-Audit/1.0"
};

async function get(url) {
  return fetch(url, { headers, redirect: "follow" });
}

function decode(s) {
  return s.replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
}

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(
    /([:\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g
  )) {
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return out;
}

function add(set, value, page) {
  if (!value || value.startsWith("data:") ||
      value.startsWith("blob:")) return;
  try {
    const url = new URL(value, page);
    if (url.protocol === "http:" || url.protocol === "https:") {
      set.add(url.href);
    }
  } catch {}
}

function srcset(set, value, page) {
  for (const part of value.split(",")) {
    const url = part.trim().split(/\s+/)[0];
    if (url) add(set, url, page);
  }
}

async function mapLimit(items, limit, fn) {
  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: limit }, async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  }));
  return results;
}

const sitemapResponse = await get(SITEMAP);
if (!sitemapResponse.ok) {
  throw new Error(`Sitemap HTTP ${sitemapResponse.status}`);
}

const xml = await sitemapResponse.text();
const pages = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(m => decode(m[1].trim()));

console.log(`Found ${pages.length} sitemap pages.`);

const images = new Set();
const oldImages = new Set();
const cssFiles = new Set();
const pageErrors = [];

function collect(value, page) {
  if (/\.(png|jpe?g)(?:[?#]|$)/i.test(value))
    add(oldImages, value, page);
  if (/\.(webp)(?:[?#]|$)/i.test(value))
    add(images, value, page);
}

await mapLimit(pages, CONCURRENCY, async page => {
  try {
    const response = await get(page);
    if (!response.ok) {
      pageErrors.push(`${response.status} ${page}`);
      return;
    }

    const html = await response.text();

    for (const tag of html.match(/<(?:img|source)\b[^>]*>/gi) || []) {
      const a = attrs(tag);
      for (const key of [
        "src", "data-src", "data-lazy-src",
        "data-original", "data-srcset", "srcset"
      ]) {
        if (!a[key]) continue;
        if (key.includes("srcset"))
          srcset(images, a[key], page);
        else
          collect(a[key], page);
      }
    }

    for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
      const a = attrs(tag);
      if (a.rel?.includes("stylesheet") && a.href)
        add(cssFiles, a.href, page);
      if (a.as === "image" && a.href)
        collect(a.href, page);
    }

    for (const tag of html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) || []) {
      for (const m of tag.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi))
        collect(m[1], page);
    }

    for (const tag of html.match(/<[^>]+\bstyle\s*=\s*(?:"[^"]*"|'[^']*')[^>]*>/gi) || []) {
      for (const m of tag.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi))
        collect(m[1], page);
    }

    console.log(`PAGE OK: ${page}`);
  } catch (e) {
    pageErrors.push(`${page}: ${e.message}`);
  }
});

// Inspect external stylesheets for background images.
await mapLimit([...cssFiles], CONCURRENCY, async css => {
  try {
    const r = await get(css);
    if (!r.ok) {
      pageErrors.push(`CSS ${r.status}: ${css}`);
      return;
    }
    const body = await r.text();
    for (const m of body.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi))
      collect(m[1], css);
  } catch (e) {
    pageErrors.push(`CSS ${css}: ${e.message}`);
  }
});

const allImages = [...new Set([...images, ...oldImages])];
console.log(`\nFound ${images.size} WebP references.`);
console.log(`Found ${oldImages.size} old PNG/JPG references.`);
console.log(`Checking ${allImages.length} unique images...\n`);

const results = await mapLimit(allImages, CONCURRENCY, async url => {
  try {
    const r = await get(url);
    const type = r.headers.get("content-type") || "";
    const data = new Uint8Array(await r.arrayBuffer());

    const isWebp = data.length >= 12 &&
      String.fromCharCode(...data.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...data.slice(8, 12)) === "WEBP";

    return {
      url, status: r.status, type,
      bytes: data.length,
      validWebp: isWebp,
      ok: r.ok && type.toLowerCase().startsWith("image/") &&
        (!/\.webp(?:[?#]|$)/i.test(url) || isWebp)
    };
  } catch (e) {
    return { url, status: "ERROR", type: e.message,
      bytes: 0, validWebp: false, ok: false };
  }
});

const good = results.filter(x => x.ok);
const bad = results.filter(x => !x.ok);
const webpResults = results.filter(x => /\.webp(?:[?#]|$)/i.test(x.url));
const oldResults = results.filter(x => /\.(png|jpe?g)(?:[?#]|$)/i.test(x.url));

console.log("\n========== AUDIT SUMMARY ==========");
console.log(`Pages in sitemap:       ${pages.length}`);
console.log(`WebP references:        ${images.size}`);
console.log(`WebP checked:           ${webpResults.length}`);
console.log(`Valid WebP files:       ${webpResults.filter(x => x.validWebp && x.ok).length}`);
console.log(`Old PNG/JPG references: ${oldImages.size}`);
console.log(`All images checked:     ${results.length}`);
console.log(`Working images:         ${good.length}`);
console.log(`Failed images:          ${bad.length}`);
console.log(`Page/CSS errors:        ${pageErrors.length}`);

if (bad.length) {
  console.log("\n========== FAILED IMAGES ==========");
  for (const x of bad)
    console.log(`${x.status} | ${x.type} | ${x.url}`);
}

if (oldResults.length) {
  console.log("\n========== OLD IMAGE REFERENCES ==========");
  for (const x of oldResults)
    console.log(`${x.status} | ${x.url}`);
}

if (pageErrors.length) {
  console.log("\n========== PAGE/CSS ERRORS ==========");
  pageErrors.forEach(x => console.log(x));
}

const csv = [
  "status,content_type,bytes,valid_webp,url",
  ...results.map(x =>
    [x.status, x.type, x.bytes, x.validWebp, x.url]
      .map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")
  )
].join("\n");

await import("node:fs/promises").then(fs =>
  fs.writeFile("image-audit.csv", csv)
);

console.log("\nFull report saved to image-audit.csv");
