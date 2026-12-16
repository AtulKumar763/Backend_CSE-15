const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is GET method');
    }

    else if (req.method === 'POST') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is POST method');
    }

});

server.listen(9000, () => {
    console.log('Server is running on port http://localhost:9000');
});

//summary : This code creates an HTTP server using Node.js that listens on port 9000. It handles GET and POST requests by responding with a plain text message indicating the type of request received.