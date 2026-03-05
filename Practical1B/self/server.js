const http = require('http');
const fs = require('fs');

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Set the response header
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // Read the file using fs module
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.end('Error reading file.');
    } else {
      res.end(data);
    }
  });
});

// Start server on port 3000
server.listen(4000, () => {
  console.log('Server is running on http://localhost:3000');
});