// Zero-dependency local development HTTP server for DSA Placement Preparation web app
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf'
};

const BACKEND_URL = process.env.BACKEND_URL || '';
const BACKEND_HOST = process.env.BACKEND_HOST || '127.0.0.1';
const BACKEND_PORT = parseInt(process.env.BACKEND_PORT || '8080', 10);

function resolveProxyTarget(reqUrl) {
  if (BACKEND_URL) {
    const target = new URL(reqUrl, BACKEND_URL);
    return {
      client: target.protocol === 'https:' ? https : http,
      options: {
        hostname: target.hostname,
        port: target.port || (target.protocol === 'https:' ? 443 : 80),
        path: target.pathname + target.search,
      },
      hostHeader: target.host
    };
  }
  return {
    client: http,
    options: { hostname: BACKEND_HOST, port: BACKEND_PORT, path: reqUrl },
    hostHeader: `${BACKEND_HOST}:${BACKEND_PORT}`
  };
}

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];

  if (reqPath.startsWith('/api/') || reqPath.startsWith('/oauth2/') || reqPath.startsWith('/login/oauth2/')) {
    const target = resolveProxyTarget(req.url);
    const headers = Object.assign({}, req.headers, { host: target.hostHeader });
    const proxyReq = target.client.request(Object.assign({}, target.options, {
      method: req.method,
      headers
    }), (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
      proxyRes.pipe(res);
    });
    proxyReq.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Backend API service is currently unavailable.' }));
      }
    });
    req.pipe(proxyReq);
    return;
  }

  if (reqPath === '/') reqPath = '/index.html';

  const filePath = path.join(PUBLIC_DIR, reqPath);
  const ext = path.extname(filePath).toLowerCase();

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`DSA Placement Preparation Web App is running at: http://localhost:${PORT}`);
});
