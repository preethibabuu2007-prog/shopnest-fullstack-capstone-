import { build } from "esbuild";
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, statSync, rmSync, existsSync } from "node:fs";
import { minify as minifyHtml } from "html-minifier-terser";

const DIST = "dist";
if (existsSync(DIST)) rmSync(DIST, { recursive: true });
mkdirSync(`${DIST}/js`, { recursive: true });
mkdirSync(`${DIST}/css`, { recursive: true });

function kb(bytes) {
  return (bytes / 1024).toFixed(1) + " KB";
}

// 1. Bundle + minify JS (tree-shaken, single file, no source maps in prod)
const jsResult = await build({
  entryPoints: ["src/js/app.js"],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  outfile: `${DIST}/js/app.js`,
  metafile: true,
});
const jsIn = Object.values(jsResult.metafile.inputs).reduce((s, f) => s + f.bytes, 0);
const jsOut = statSync(`${DIST}/js/app.js`).size;

// 2. Minify CSS
execSync(`npx cleancss -o ${DIST}/css/styles.css src/css/styles.css`, { stdio: "pipe" });
const cssIn = statSync("src/css/styles.css").size;
const cssOut = statSync(`${DIST}/css/styles.css`).size;

// 3. Minify HTML (and point it at the bundled asset paths)
const htmlSrc = readFileSync("src/index.html", "utf8");
const htmlMin = await minifyHtml(htmlSrc, {
  collapseWhitespace: true,
  removeComments: true,
  minifyCSS: true,
  minifyJS: true,
});
writeFileSync(`${DIST}/index.html`, htmlMin);
const htmlIn = Buffer.byteLength(htmlSrc);
const htmlOut = Buffer.byteLength(htmlMin);

// 4. Copy deploy config so platform auto-detection works from /dist too
for (const f of ["vercel.json", "netlify.toml", "_redirects"]) {
  if (existsSync(f)) writeFileSync(`${DIST}/${f}`, readFileSync(f));
}

const rows = [
  ["HTML", htmlIn, htmlOut],
  ["CSS", cssIn, cssOut],
  ["JS (bundled)", jsIn, jsOut],
];
const totalIn = rows.reduce((s, r) => s + r[1], 0);
const totalOut = rows.reduce((s, r) => s + r[2], 0);

console.log("\nBuild complete → dist/\n");
console.log("Asset          Source      Minified    Saved");
for (const [name, a, b] of rows) {
  const saved = (100 - (b / a) * 100).toFixed(0) + "%";
  console.log(`${name.padEnd(15)} ${kb(a).padEnd(11)} ${kb(b).padEnd(11)} ${saved}`);
}
console.log(`${"TOTAL".padEnd(15)} ${kb(totalIn).padEnd(11)} ${kb(totalOut).padEnd(11)} ${(100 - (totalOut / totalIn) * 100).toFixed(0)}%\n`);
