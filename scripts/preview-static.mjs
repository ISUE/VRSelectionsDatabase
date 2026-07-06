import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { resolve, relative } from "node:path";
import { spawn } from "node:child_process";

const projectBase = "icerc/isuelab/research/vr_selections";
const root = process.cwd();
const publicDir = resolve(root, ".output/public");
const previewRoot = resolve(root, ".output/local-preview");
const previewAppDir = resolve(previewRoot, projectBase);

function assertInsideRoot(path) {
  const rel = relative(root, path);
  if (rel.startsWith("..") || resolve(root, rel) !== path) {
    throw new Error(`Refusing to write outside project root: ${path}`);
  }
}

if (!existsSync(publicDir)) {
  throw new Error("Missing .output/public. Run `yarn generate` first.");
}

assertInsideRoot(previewRoot);
rmSync(previewRoot, { recursive: true, force: true });
mkdirSync(previewAppDir, { recursive: true });
cpSync(publicDir, previewAppDir, { recursive: true });

console.log(`Prepared local static preview at ${previewAppDir}`);
console.log("Open http://localhost:3000/icerc/isuelab/research/vr_selections/");

if (process.argv.includes("--prepare-only")) {
  process.exit(0);
}

const child = spawn("npx", ["serve", previewRoot, "-l", "3000"], {
  stdio: "inherit",
  shell: true,
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  }
  process.exit(code ?? 0);
});
