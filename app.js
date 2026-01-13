const http = require('http');
const fs = require('fs');
const PORT = 8080;

const server = http.createServer((req, res) => {
    // Read the index.html file
    fs.readFile(__dirname + '/index.html', (err, html) => {
        if (err) {
            // Handle file read error
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }

        // Send the HTML content as the response
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
