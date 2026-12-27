import { build } from "esbuild";
import {
  readFileSync as read,
  mkdirSync,
  writeFileSync,
  readdirSync,
} from "node:fs";
import { dirname, join } from "node:path";
const bundle = await build({
  entryPoints: ["main.jsx", "style.css"],
  minify: true,
  jsx: "automatic",
  bundle: true,
  write: false,
  legalComments: "inline",
  outdir: "dist",
  metafile: true,
  loader: {
    ".md": "text",
    ".woff2": "dataurl",
    ".png": "dataurl",
    ".mp3": "dataurl",
  },
  define: { "process.env.NODE_ENV": '"production"' },
});
const notices = new Set([
  read("ui/LICENSE", "utf8"),
  read("../LICENSE", "utf8"),
]);
for (const file of Object.keys(bundle.metafile.inputs)) {
  if (!file.startsWith("node_modules/")) continue;
  let dir = dirname(file);
  while (dir !== "node_modules" && dir !== ".") {
    const license = readdirSync(dir).find((name) =>
      /^license(\.(md|txt))?$/i.test(name),
    );
    if (license) {
      notices.add(read(join(dir, license), "utf8"));
      break;
    }
    dir = dirname(dir);
  }
}
const file = (ext) => bundle.outputFiles.find((f) => f.path.endsWith(ext)).text;
mkdirSync("dist", { recursive: true });
const wallpaper = process.env.DESKTOP;
const dark = wallpaper && process.env.DESKTOP_TONE === "dark";
const background = wallpaper
  ? "body{background-image:url(data:image/webp;base64," +
    read(wallpaper).toString("base64") +
    ")}"
  : "";
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="description" content="Give an AI agent one onboarding brief. Try the two designs, with and without the skill, then copy the prompt to run your own comparison."><meta name="viewport" content="width=device-width,initial-scale=1"><title>One AI prompt, two onboarding flows · Kissa</title><style>${file("css")}${background}</style></head><body class="${dark ? "dark-wallpaper" : ""}"><div id="root"></div><script>${file("js").replaceAll("</script", "<\\/script")}</script><script type="text/plain" id="licenses">${[...notices].join("\n\n")}</script></body></html>`;
const base = wallpaper ? "dist/kissa-desktop" : "dist/kissa";
writeFileSync(base + ".html", html);
writeFileSync(
  base + "-zh.html",
  html.replace('<html lang="en">', '<html lang="zh-CN">'),
);
