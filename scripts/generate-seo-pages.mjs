import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_URL,
  seoPages,
} from "../src/data/seo.js";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = join(projectRoot, "dist");
const baseHtml = await readFile(join(distRoot, "index.html"), "utf8");

const escapeAttribute = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;");

function meta(attribute, key, value) {
  return `<meta ${attribute}="${escapeAttribute(key)}" content="${escapeAttribute(value)}" />`;
}

function metadataMarkup(page, pathname) {
  const canonical = `${SITE_URL}${page.path || pathname}`;
  const socialDescription = page.socialDescription || page.description;
  const robots = page.noIndex ? "noindex, nofollow" : "index, follow";
  const tags = [
    `<title>${page.title}</title>`,
    meta("name", "description", page.description),
    meta("name", "author", "Vatsal Saxena"),
    meta("name", "robots", robots),
    meta("name", "googlebot", robots),
    ...(!page.noIndex ? [`<link rel="canonical" href="${canonical}" />`] : []),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", "VS Projects"),
    meta("property", "og:locale", "en_US"),
    meta("property", "og:title", page.title),
    meta("property", "og:description", socialDescription),
    ...(!page.noIndex ? [meta("property", "og:url", canonical)] : []),
    meta("property", "og:image", OG_IMAGE),
    meta("property", "og:image:secure_url", OG_IMAGE),
    meta("property", "og:image:type", "image/png"),
    meta("property", "og:image:width", OG_IMAGE_WIDTH),
    meta("property", "og:image:height", OG_IMAGE_HEIGHT),
    meta("property", "og:image:alt", "VS Projects by Vatsal Saxena"),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", socialDescription),
    meta("name", "twitter:image", OG_IMAGE),
    meta("name", "twitter:image:alt", "VS Projects by Vatsal Saxena"),
  ];

  if (page.structuredData) {
    const json = JSON.stringify(page.structuredData).replace(/</g, "\\u003c");
    tags.push(`<script id="route-structured-data" type="application/ld+json">${json}</script>`);
  }

  return tags.join("\n    ");
}

function withPageMetadata(html, page, pathname) {
  const cleanHtml = html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b[^>]*(?:name|property)="(?:description|author|robots|googlebot|twitter:[^"]*|og:[^"]*)"[^>]*\/?\s*>/gi, "")
    .replace(/<link\b[^>]*rel="canonical"[^>]*\/?\s*>/gi, "")
    .replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "");

  return cleanHtml.replace(
    "</head>",
    `    ${metadataMarkup(page, pathname)}\n  </head>`
  );
}

function withIndexableContent(html, page) {
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${page.fallbackHtml}</div>`
  );
}

await writeFile(
  join(distRoot, "index.html"),
  withIndexableContent(withPageMetadata(baseHtml, seoPages.home, "/"), seoPages.home),
  "utf8"
);

for (const page of Object.values(seoPages)) {
  if (!page.path || page.path === "/") continue;
  const routeDirectory = join(distRoot, page.path.slice(1));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(
    join(routeDirectory, "index.html"),
    withIndexableContent(withPageMetadata(baseHtml, page, page.path), page),
    "utf8"
  );
}

await writeFile(
  join(distRoot, "404.html"),
  withIndexableContent(
    withPageMetadata(baseHtml, seoPages.notFound, "/404.html"),
    seoPages.notFound
  ),
  "utf8"
);

console.log("Generated SEO entry pages and a noindex 404 page.");
