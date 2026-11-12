#!/usr/bin/env node
/**
 * [ZERO-DEPENDENCY LOCAL SERVER]
 * Serves the MVP web tool on http://localhost:3000 using Node.js built-in HTTP.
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
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split("?")[0];
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "");

  // 1. mvp 디렉토리 우선 탐색 (정적 라우팅)
  let fullPath = path.join(baseDir, safePath);
  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
    fullPath = path.join(fullPath, "index.html");
  }

  // 2. 루트 디렉토리 탐색 (src/core 등 모듈 임포트 지원)
  if (!fs.existsSync(fullPath)) {
    const rootCandidate = path.join(rootDir, safePath);
    if (fs.existsSync(rootCandidate)) {
      fullPath = rootCandidate;
      if (fs.statSync(fullPath).isDirectory()) {
        fullPath = path.join(fullPath, "index.html");
      }
    }
  }

  // 3. 존재하지 않는 경우 기본 메인 페이지로 폴백
  if (!fs.existsSync(fullPath)) {
    fullPath = path.join(baseDir, "index.html");
  }

  const ext = path.extname(fullPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log("\x1b[32m%s\x1b[0m", `\n🚀 로컬 프리뷰 서버가 실행되었습니다!`);
  console.log(` 👉 브라우저 주소: \x1b[36mhttp://localhost:${PORT}\x1b[0m`);
  console.log(` 💡 종료하려면 터미널에서 Ctrl + C 를 누르세요.\n`);
});
