import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const REPO = path.resolve(import.meta.dirname, "..");
const VAULT = process.env.VAULT_PATH;
const SECTIONS = ["blog", "portfolio", "experiences", "silk"];
const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg)$/i;

// Every file in the vault (skipping hidden files and the Templates folder).
async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "Templates") continue;
    const full = path.join(dir, e.name);
    out.push(...(e.isDirectory() ? await walk(full) : [full]));
  }
  return out;
}
const files = await walk(VAULT);
const findFile = (name) => files.find((f) => path.basename(f) === path.basename(name));

const text = (v) =>
  v instanceof Date ? v.toISOString().slice(0, 10) : v == null ? "" : Array.isArray(v) ? v.join(", ") : String(v);

// Clear old output.
for (const site of SECTIONS) {
  await fs.rm(path.join(REPO, "content", site), { recursive: true, force: true });
  await fs.rm(path.join(REPO, "public", site), { recursive: true, force: true });
}

let count = 0;
for (const file of files.filter((f) => f.endsWith(".md"))) {
  const { data, content } = matter(await fs.readFile(file, "utf8"));
  if (!data.site || data.draft) continue;

  const site = text(data.site);
  const slug = text(data.slug) || path.basename(file, ".md").toLowerCase().replace(/\W+/g, "-");

  // Images stay where they are in the note (wiki embeds become ![caption](file));
  // each one is collected so its file gets copied. Group images in a
  // `> [!carousel]` callout to show them as a carousel.
  // Size: `![[img.png|full|Caption]]` or `![Caption](img.png "full")` → full width
  // (default is half width with text wrapping).
  const images = [];
  let body = content
    .replace(
      /!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]|!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,
      (m, wikiSrc, wikiRest, mdCaption, mdSrc, mdTitle) => {
        const src = wikiSrc ?? decodeURIComponent(mdSrc);
        if (!IMAGE.test(src) || src.includes("://")) return m;
        let caption = (wikiSrc ? wikiRest : mdCaption) ?? "";
        let full = mdTitle?.trim().toLowerCase() === "full";
        const parts = caption.split("|");
        if (parts[0].trim().toLowerCase() === "full") {
          full = true;
          caption = parts.slice(1).join("|").trim();
        }
        images.push({ src, caption });
        return `![${caption}](${encodeURI(path.basename(src))}${full ? ' "full"' : ""})`;
      },
    )
    .replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, target, alias) => alias ?? target) // plain [[links]]
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Only these fields go to the site.
  const optional = Object.fromEntries(
    ["tagline", "tools", "demo"].filter((k) => data[k]).map((k) => [k, text(data[k])]),
  );
  const frontmatter = {
    title: text(data.title),
    date: text(data.date),
    description: text(data.description),
    ...(data.index != null && data.index !== "" && { index: Number(data.index) }),
    ...optional,
  };

  const contentDir = path.join(REPO, "content", site, slug);
  await fs.mkdir(contentDir, { recursive: true });
  await fs.writeFile(path.join(contentDir, "writeup.md"), matter.stringify(body + "\n", frontmatter));

  const publicDir = path.join(REPO, "public", site, slug);
  for (const img of images) {
    const source = findFile(img.src);
    if (!source) {
      console.warn(`  missing image in ${path.basename(file)}: ${img.src}`);
      continue;
    }
    await fs.mkdir(publicDir, { recursive: true });
    await fs.copyFile(source, path.join(publicDir, path.basename(source)));
  }

  console.log(`${site}/${slug}`);
  count++;
}
console.log(`\nWrote ${count} entries.`);
