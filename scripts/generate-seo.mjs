import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { SitemapStream, streamToPromise } from "sitemap";
import { absoluteUrl, buildJsonLd, siteConfig, siteRoutes } from "../seo.config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");

const esc = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const ensureDistExists = async () => {
  try {
    const stat = await fs.stat(distDir);
    if (!stat.isDirectory()) throw new Error("dist exists but is not a directory");
  } catch {
    throw new Error("Run the Vite build before generating SEO files.");
  }
};

/** Everything a crawler needs in <head>, as static HTML. data-rh lets react-helmet-async take over cleanly at runtime. */
const buildHead = (route) => {
  const url = absoluteUrl(route.path);
  const image = absoluteUrl(siteConfig.image);
  const robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const lines = [
    `<title>${esc(route.title)}</title>`,
    `<meta data-rh="true" name="description" content="${esc(route.description)}" />`,
    `<meta data-rh="true" name="robots" content="${robots}" />`,
    `<meta data-rh="true" name="googlebot" content="${robots}" />`,
    `<meta data-rh="true" name="keywords" content="${esc(siteConfig.keywords.join(", "))}" />`,
    `<meta data-rh="true" name="author" content="${esc(siteConfig.author)}" />`,
    `<link data-rh="true" rel="canonical" href="${url}" />`,
    `<meta data-rh="true" property="og:type" content="${siteConfig.type}" />`,
    `<meta data-rh="true" property="og:site_name" content="${esc(siteConfig.siteName)}" />`,
    `<meta data-rh="true" property="og:locale" content="${siteConfig.locale}" />`,
    `<meta data-rh="true" property="og:title" content="${esc(route.title)}" />`,
    `<meta data-rh="true" property="og:description" content="${esc(route.description)}" />`,
    `<meta data-rh="true" property="og:url" content="${url}" />`,
    `<meta data-rh="true" property="og:image" content="${image}" />`,
    `<meta data-rh="true" property="og:image:width" content="1200" />`,
    `<meta data-rh="true" property="og:image:height" content="630" />`,
    `<meta data-rh="true" property="og:image:alt" content="${esc(siteConfig.imageAlt)}" />`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" name="twitter:site" content="${siteConfig.twitterHandle}" />`,
    `<meta data-rh="true" name="twitter:creator" content="${siteConfig.twitterHandle}" />`,
    `<meta data-rh="true" name="twitter:title" content="${esc(route.title)}" />`,
    `<meta data-rh="true" name="twitter:description" content="${esc(route.description)}" />`,
    `<meta data-rh="true" name="twitter:image" content="${image}" />`,
    `<meta data-rh="true" name="twitter:image:alt" content="${esc(siteConfig.imageAlt)}" />`,
    `<script data-rh="true" type="application/ld+json">${JSON.stringify(buildJsonLd(route))}</script>`
  ];
  if (siteConfig.verification.google) {
    lines.push(`<meta name="google-site-verification" content="${esc(siteConfig.verification.google)}" />`);
  }
  if (siteConfig.verification.bing) {
    lines.push(`<meta name="msvalidate.01" content="${esc(siteConfig.verification.bing)}" />`);
  }
  return lines.join("\n    ");
};

// React replaces this readable preview on mount. Keep links usable without JavaScript.
const buildPreview = (route) => {
  const nav = siteRoutes
    .map(({ path, name }) => `<a href="${path}">${esc(name)}</a>`)
    .join(" · ");
  return `<main class="section-padding">
      <h1 class="t-heading">${esc(route.heading)}</h1>
      <p class="t-sub mt-2">${esc(route.summary)}</p>
      <nav class="mt-5" aria-label="Main">${nav}</nav>
      <p class="mt-4"><a href="${siteConfig.social.github}">Anurag Dubey on GitHub</a> · <a href="${siteConfig.social.linkedin}">LinkedIn</a></p>
    </main>`;
};

const renderRoutes = async () => {
  const template = await fs.readFile(path.join(distDir, "index.html"), "utf8");
  const headRe = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
  if (!headRe.test(template) || !template.includes("<!-- seo:body -->")) {
    throw new Error("index.html is missing the seo:start/seo:end/seo:body markers.");
  }

  const missing = template
    .replace(headRe, '<title>Page not found | Anurag Dubey</title><meta data-rh="true" name="robots" content="noindex" />')
    .replace("<!-- seo:body -->", '<a href="/">Return to Anurag Dubey’s portfolio</a>');
  await fs.writeFile(path.join(distDir, "404.html"), missing, "utf8");

  for (const route of siteRoutes) {
    const html = template
      .replace(headRe, buildHead(route))
      .replace("<!-- seo:body -->", buildPreview(route));
    const target =
      route.path === "/" ? path.join(distDir, "index.html") : path.join(distDir, route.path.slice(1), "index.html");
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, html, "utf8");
  }
};

const createSitemap = async () => {
  const links = siteRoutes.map((route) => ({
    url: route.path,
    changefreq: route.changefreq,
    priority: route.priority,
    ...(route.path === "/"
      ? { img: [{ url: absoluteUrl(siteConfig.image), title: siteConfig.imageAlt }] }
      : {})
  }));

  const stream = new SitemapStream({ hostname: siteConfig.siteUrl });
  const sitemap = await streamToPromise(Readable.from(links).pipe(stream));
  await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemap.toString(), "utf8");
};

const aiBots = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckDuckBot",
  "CCBot",
  "cohere-ai",
  "MistralAI-User"
];

const createRobots = async () => {
  const robotsTxt = [
    "# Anurag Dubey | open to search engines and AI assistants",
    "User-agent: *",
    "Allow: /",
    "",
    ...aiBots.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${siteConfig.siteUrl}/sitemap.xml`,
    ""
  ].join("\n");
  await fs.writeFile(path.join(distDir, "robots.txt"), robotsTxt, "utf8");
};

const run = async () => {
  await ensureDistExists();
  await renderRoutes();
  await createSitemap();
  await createRobots();
  console.log(`SEO: prerendered ${siteRoutes.length} routes, sitemap.xml and robots.txt written.`);
};

run().catch((error) => {
  console.error("SEO generation failed.");
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
