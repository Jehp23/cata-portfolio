import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const PORTFOLIO = "https://cfierr20b4c8.myportfolio.com";
const OUT = path.join(process.cwd(), "public/images/projects");

const PROJECTS = [
  ["tukuy", "tukuy"],
  ["amapola", "amapola"],
  ["concept-and-visual-development", "whos-intan"],
  ["larimar", "larimar"],
  ["amble", "amble"],
  ["amigos-imaginarios", "amigos-imaginarios"],
  ["best-pieces", "personal-works"],
];

async function fetchPreviewUrls(pagePath) {
  const res = await fetch(`${PORTFOLIO}/${pagePath}`);
  const html = await res.text();
  const matches = [
    ...html.matchAll(
      /https:\/\/cdn\.myportfolio\.com\/[^" ]+_rw_1200\.jpg[^" ]*/g
    ),
  ].map((m) => m[0].split(" ")[0]);
  return [...new Set(matches)].slice(0, 3);
}

for (const [pagePath, slug] of PROJECTS) {
  const dir = path.join(OUT, slug);
  await mkdir(dir, { recursive: true });
  const urls = await fetchPreviewUrls(pagePath);
  for (let i = 0; i < urls.length; i++) {
    const res = await fetch(urls[i]);
    const buf = Buffer.from(await res.arrayBuffer());
    const file = path.join(dir, `preview-${i + 1}.jpg`);
    await writeFile(file, buf);
    console.log(`saved ${slug}/preview-${i + 1}.jpg (${buf.length} bytes)`);
  }
}
