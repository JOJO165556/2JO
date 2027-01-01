import { readdir, mkdir, copyFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRANDING_DIR = path.join(ROOT, "assets-bruts", "branding");
const RAW_SCHEMAS_DIR = path.join(ROOT, "assets-bruts", "schemas");
const OUT_PROJECTS_DIR = path.join(ROOT, "public", "projects");

const SIZES = [800, 1600];
const MAX_CAPTURES = 3;
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

/** Maps raw branding subfolders/files to portfolio project IDs. */
const FOLDER_TO_PROJECT = {
  CIR: "cir",
  "Distrib+": "distrib-plus",
  ETP: "etp",
  "Marketflow back": "marketflow-backend",
  "OptiLomé": "tourneo",
  "job watcher": "job-watcher",
  seavault: "seavault",
  "tpr church": "church-platform",
  "track finance": "track-finance",
};

const SINGLE_FILES = [
  { file: "crypto_lab_architecture.jpeg", projectId: "cryptotracker-lab", index: 1 },
  { file: "cva.png", projectId: "cva", index: 1 },
  { file: "speedup-lab.png", projectId: "speedup-lab", index: 1 },
];

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function optimizeImage(inputPath, destDir, outputIndex) {
  await mkdir(destDir, { recursive: true });
  for (const width of SIZES) {
    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(destDir, `${outputIndex}-${width}.webp`));

    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 58 })
      .toFile(path.join(destDir, `${outputIndex}-${width}.avif`));
  }
}

async function processBranding() {
  if (!(await exists(BRANDING_DIR))) {
    console.log("No assets-bruts/branding directory found. Skipping.");
    return 0;
  }

  let count = 0;

  for (const [folderName, projectId] of Object.entries(FOLDER_TO_PROJECT)) {
    const srcDir = path.join(BRANDING_DIR, folderName);
    if (!(await exists(srcDir))) continue;

    const files = (await readdir(srcDir))
      .filter((name) => IMAGE_EXTS.has(path.extname(name).toLowerCase()))
      .sort()
      .slice(0, MAX_CAPTURES);

    const destDir = path.join(OUT_PROJECTS_DIR, projectId);
    for (let i = 0; i < files.length; i += 1) {
      await optimizeImage(path.join(srcDir, files[i]), destDir, i + 1);
      count += 1;
      console.log(`Optimized ${folderName}/${files[i]} -> ${projectId}/${i + 1}`);
    }
  }

  for (const entry of SINGLE_FILES) {
    const inputPath = path.join(BRANDING_DIR, entry.file);
    if (!(await exists(inputPath))) continue;
    await optimizeImage(inputPath, path.join(OUT_PROJECTS_DIR, entry.projectId), entry.index);
    count += 1;
    console.log(`Optimized ${entry.file} -> ${entry.projectId}/${entry.index}`);
  }

  const deedbookVideo = path.join(BRANDING_DIR, "deedbook.mp4");
  if (await exists(deedbookVideo)) {
    const destDir = path.join(OUT_PROJECTS_DIR, "deedbook");
    await mkdir(destDir, { recursive: true });
    await copyFile(deedbookVideo, path.join(destDir, "demo.mp4"));
    console.log("Copied deedbook.mp4 -> public/projects/deedbook/demo.mp4");
  }

  return count;
}

async function copySchemas() {
  if (!(await exists(RAW_SCHEMAS_DIR))) return 0;

  const files = (await readdir(RAW_SCHEMAS_DIR)).filter((name) =>
    name.toLowerCase().endsWith(".svg"),
  );
  let copied = 0;

  for (const file of files) {
    const projectId = path.basename(file, ".svg");
    const destDir = path.join(OUT_PROJECTS_DIR, projectId);
    await mkdir(destDir, { recursive: true });
    await copyFile(path.join(RAW_SCHEMAS_DIR, file), path.join(destDir, "architecture.svg"));
    copied += 1;
    console.log(`Copied schema ${file} -> public/projects/${projectId}/architecture.svg`);
  }

  return copied;
}

async function main() {
  const imageCount = await processBranding();
  const schemaCount = await copySchemas();
  console.log(`Done: ${imageCount} image(s) optimized, ${schemaCount} schema(s) copied.`);
}

main().catch((error) => {
  console.error("Image pipeline failed:", error);
  process.exit(1);
});
