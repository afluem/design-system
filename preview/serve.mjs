import { spawn } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const PORT = Number(process.env.PORT ?? 4321);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".md": "text/plain; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { "content-type": "text/plain" }).end("bad request");
    return;
  }
  if (path === "/") {
    res.writeHead(302, { location: "/preview/" });
    res.end();
    return;
  }
  if (path.endsWith("/")) path += "index.html";
  const file = normalize(join(ROOT, path));
  const parts = file.slice(ROOT.length + 1).split(sep);
  if (
    !file.startsWith(ROOT + sep) ||
    parts.some((part) => part.startsWith(".") || part === "node_modules")
  ) {
    res.writeHead(403).end();
    return;
  }
  try {
    if (!(await stat(file)).isFile()) throw new Error("not a file");
    const body = await readFile(file);
    res.writeHead(200, {
      "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      "cache-control": "no-store",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" }).end("not found");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  const url = `http://127.0.0.1:${PORT}/preview/`;
  console.log(`preview: ${url} (Ctrl-C stops it)`);
  if (process.platform === "darwin" && !process.env.NO_OPEN) {
    spawn("open", [url], { stdio: "ignore", detached: true }).unref();
  }
});
