import { readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync("artifacts/studio.raw.css", "utf8");
const scoped = raw.replace(/([^{}]+)\{/g, (match, selector) => {
  const trimmed = selector.trim();
  if (!trimmed || trimmed.startsWith("@")) return match;
  const parts = trimmed.split(",").map((part) => {
    const item = part.trim();
    if (!item || item.startsWith(".vms") || item.startsWith("@")) return item;
    if (/^(from|to|\d+%)$/.test(item)) return item;
    if (item === ":root") return ".vms";
    return `.vms ${item}`;
  });
  return `${parts.join(", ")}{`;
});
const banner = `.vms{min-height:100vh;color-scheme:dark;background:#080808;color:#f2f0ea;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.vms a.ghost{display:inline-flex;align-items:center;text-decoration:none}\n`;
writeFileSync("src/studio.css", banner + scoped);
