// Bundle once, render verification PNG stills for the given frames.
// Usage: node scripts/stills.mjs 40,130,222 [scale]
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frames = (process.argv[2] ?? "0").split(",").map((n) => Number(n.trim()));
const scale = Number(process.argv[3] ?? "0.5");

const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });
const chromiumOptions = { gl: "angle" };
const composition = await selectComposition({ serveUrl, id: "CodeToMotionPromoLandscape", chromiumOptions });
for (const frame of frames) {
  const output = path.join(root, "out/stills", `f${String(frame).padStart(4, "0")}.png`);
  await renderStill({ serveUrl, composition, frame, output, scale, chromiumOptions, overwrite: true });
  console.log("still", frame, output);
}
