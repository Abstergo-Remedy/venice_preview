import { build } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync } from "node:fs";

const result = await build({
  configFile: false,
  publicDir: false,
  plugins: [react()],
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    write: false,
    lib: { entry: "offline/entry.tsx", formats: ["iife"], name: "Forge" },
  },
});

const outputs = Array.isArray(result) ? result : [result];
const chunk = outputs[0].output.find((item) => item.type === "chunk" && item.isEntry);
if (!chunk || chunk.type !== "chunk") {
  throw new Error("Offline build did not emit an entry chunk.");
}

for (const file of ["favicon.svg", "og.jpg", "badges.jpg"]) {
  writeFileSync(`offline/${file}`, readFileSync(`public/${file}`));
}

const css = readFileSync("src/forge.css", "utf8");
const code = chunk.code.replaceAll("</script", "<\\/script");

writeFileSync(
  "offline/index.html",
  `<!doctype html><html lang="en" data-offline="1"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' file:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'"><title>Venice Forge | Offline demo</title><link rel="icon" href="./favicon.svg"><style>${css}</style><div id="root"></div><script>${code}</script></html>`,
);
