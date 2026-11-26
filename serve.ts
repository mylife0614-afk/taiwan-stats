// TaiwanStats dev server: serves app/ on localhost so the site can be
// opened in a desktop browser and screenshotted. Standard library only.
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { join, normalize, resolve } from "node:path";

const root = resolve(process.argv[2] ?? join(process.cwd(), "app"));
const port = Number(process.argv[3] ?? 8080);
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const server = createServer((req, res) => {
  const path = normalize("/" + (req.url ?? "/").split("?")[0]);
  const file = join(root, path === "/" ? "index.html" : path);
  if (!file.startsWith(root) || !existsSync(file)) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found\n");
    return;
  }
  const ext = file.slice(file.lastIndexOf("."));
  res.writeHead(200, { "content-type": types[ext] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});

server.listen(port, () => console.log(`TaiwanStats: serving ${root} at http://localhost:${port}`));
