const server = Bun.serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname === '/' ? '/index.html' : url.pathname;
    const file = Bun.file('./' + path);
    return new Response(file);
  },
});
console.log(`Server running at http://localhost:${server.port}`);
