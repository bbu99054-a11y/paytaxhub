#!/usr/bin/env node
/**
 * [ZERO-DEPENDENCY LOCAL SERVER]
 * Serves strictly from mvp/ (mirroring Vercel outputDirectory: "mvp") on http://localhost:3005.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3005;
const rootDir = process.cwd();
const baseDir = path.join(rootDir, "mvp");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  const reqPath = (req.url || "/").split("?")[0];
  const decodedPath = decodeURIComponent(reqPath);
  const safePath = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, "");

  let fullPath = path.resolve(baseDir, "." + (safePath.startsWith(path.sep) ? safePath : path.sep + safePath));
  if (!fullPath.startsWith(baseDir)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
    fullPath = path.join(fullPath, "index.html");
  }

  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    const custom404 = path.join(baseDir, "404.html");
    if (fs.existsSync(custom404)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(fs.readFileSync(custom404));
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(fullPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("500 Internal Server Error");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log("\x1b[32m%s\x1b[0m", `\n🚀 로컬 프리뷰 서버가 실행되었습니다! (mvp/ 전용)`);
  console.log(` 👉 브라우저 주소: \x1b[36mhttp://localhost:${PORT}\x1b[0m`);
  console.log(` 💡 종료하려면 터미널에서 Ctrl + C 를 누르세요.\n`);
});
