const express = require("express");

const server = express();

server.get("/", (req, res) => {
    console.log("GET method called");
    res.json({ message: "Hello from GET" });
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
//summary : This is a simple Express.js server that listens on port 3000 and responds to a GET request at the root URL with a JSON message.