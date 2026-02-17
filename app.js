import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = 3000;

const server = http.createServer((req, res) => {
    let filePath = '';
    if (req.url === '/' || req.url === '/home') {
        filePath = path.join(process.cwd(), 'pages', 'home.html');
    } else if (req.url === '/contact') {
        filePath = path.join(process.cwd(), 'pages', 'contact.html');
    }

    if (filePath) {
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Server Error');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - Сторінку не знайдено</h1>');
    }
});

server.listen(PORT, () => {
    console.log('Сервер працює: http://localhost:3000');
});
