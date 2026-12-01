// One-off: optimise client photos (downloaded to a temp folder passed as argv[2]) into public/img + manifest for index.astro.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
const out = "public/img";
const manifest = {};

const jobs = [
  { key: "lamp", file: "operation-lamp-2.png", widths: [240, 400, 566], trim: true },
  { key: "headlight", file: "head-light2.png", widths: [240, 480], trim: true },
  { key: "uretero", file: "uretero.png", widths: [240, 480], trim: true },
  { key: "videoset", file: "tuyou-videoset.png", widths: [240, 480], trim: true },
  { key: "ent", file: "ent-weseemed.png", widths: [240, 480], trim: true },
  { key: "fizio", file: "kabinet-fizioterapiyi-obladnannya.jpg", widths: [600, 900, 1200] },
  { key: "biopsy", file: "garyacha-biopsiya.jpg", widths: [600, 900, 1200] },
];

for (const j of jobs) {
  let base = sharp(path.join(src, j.file));
  if (j.trim) base = sharp(await base.trim().png().toBuffer());
  const meta = await base.metadata();
  const entry = { width: meta.width, height: meta.height, sources: {} };
  for (const fmt of ["avif", "webp"]) {
    entry.sources[fmt] = [];
    for (const w of j.widths) {
      const width = Math.min(w, meta.width);
      const name = `${j.key}-${width}.${fmt}`;
      const pipe = sharp(await base.png().toBuffer()).resize({ width });
      if (fmt === "avif") await pipe.avif({ quality: 58 }).toFile(path.join(out, name));
      else await pipe.webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(out, name));
      entry.sources[fmt].push({ src: `img/${name}`, w: width });
    }
  }
  manifest[j.key] = entry;
}

// Logos: keep pixels as provided (client PNG), add webp copies.
for (const [key, file] of [["logo", "Maestro-medical-logo-2026.png"], ["logoWhite", "maestro-logo_2023_W_v_transb.png"]]) {
  const m = await sharp(path.join(src, file)).metadata();
  await sharp(path.join(src, file)).png({ compressionLevel: 9 }).toFile(path.join(out, `${key}.png`));
  manifest[key] = { width: m.width, height: m.height, src: `img/${key}.png` };
}

fs.writeFileSync("src/data/images.json", JSON.stringify(manifest, null, 2));
console.log(JSON.stringify(Object.fromEntries(Object.entries(manifest).map(([k, v]) => [k, [v.width, v.height]]))));
