const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000; // Changing port to 5000 just for fun

const server = http.createServer((req, res) => {
    console.log(`Incoming request for: ${req.url}`);

    // Route 1: Home Page (HTML)
    if (req.url === '/' || req.url === '/index.html') {
        const filePath = path.join(__dirname, 'index.html');
        
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('500 - Internal Server Error');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(content, 'utf-8');
            }
        });
    } 
    
    // Route 2: API Endpoint (JSON data)
    else if (req.url === '/api/status') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        
        const serverStatus = {
            status: "Healthy",
            uptime: `${process.uptime().toFixed(2)} seconds`,
            memoryUsage: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`,
            timestamp: new Date().toLocaleString() // 👈 Make sure this is updated and saved!
        };
        
        res.end(JSON.stringify(serverStatus));
    } 
    
    // Route 3: 404 Not Found
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - Page Not Found');
    }
});

server.listen(PORT, () => {
    console.log("\n=============================================");
    console.log(`⚡ Advance Server running at http://localhost:${PORT}/`);
    console.log("=============================================");
});