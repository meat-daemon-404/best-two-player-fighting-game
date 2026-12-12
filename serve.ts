// CLASH ARENA — tiny dev server (local playtesting only, not the entry).
// Serves app/ on http://localhost:8091 so a desktop browser can play the
// game and capture screenshots. Run:  node serve.ts   (or PORT=8091 node serve.ts)
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "app");
const port = Number(process.env.PORT ?? 8091);
const types: Record<string, string> = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json",
};
const server = createServer((req, res) => {
  const raw = (req.url ?? "/").split("?")[0];
  const path = raw === "/" ? "/index.html" : raw;
  const file = resolve(join(root, path));
  if (!file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404); res.end("not found"); return;
  }
  res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
server.listen(port, () => console.log(`CLASH ARENA at http://localhost:${port}`));
