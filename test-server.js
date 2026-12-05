const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head><title>Test Server</title></head>
    <body>
      <h1>✅ Server is Working!</h1>
      <p>If you see this, the server is running correctly.</p>
      <p>Now try the main app at: <a href="http://localhost:3000">http://localhost:3000</a></p>
    </body>
    </html>
  `);
});

server.listen(8080, '127.0.0.1', () => {
  console.log('Test server running at http://127.0.0.1:8080');
  console.log('Open this URL in your browser!');
});
