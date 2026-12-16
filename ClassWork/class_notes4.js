//Using Node.js's built-in http module, create an HTTP server that runs on port 3000 and returns a JSON response for every request containing id: 1 and name: "laptop"


const http = require("http");

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    res.end(JSON.stringify({
        id: 1,
        name: "laptop"
    }));
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

//summary : 
// This code creates an HTTP server using Node.js's built-in http module. The server listens on port 3000 and responds to every incoming request with a JSON object containing an id of 1 and a name of "laptop". The response is sent with the appropriate Content-Type header set to "application/json".