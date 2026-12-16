const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Helper function to read and serve HTML via fs
const serveHTML = (res, fileName) => {
    const filePath = path.join(__dirname, fileName);
    fs.readFile(filePath, 'utf8', (err, content) => {
        if (err) {
            res.status(500).send('Error loading page');
            return;
        }
        res.setHeader('Content-Type', 'text/html');
        res.send(content);
    });
};

app.get('/', (req, res) => serveHTML(res, 'index.html'));
app.get('/about', (req, res) => serveHTML(res, 'about.html'));
app.get('/contact', (req, res) => serveHTML(res, 'contact.html'));

app.listen(3000, () => {
    console.log('Express server running at http://localhost:3000');
});