const http = require('http');

const fs = require('fs');

const path = require('path');

const server = http.createServer((req, res) => {
  
//if (req.url === '/') {
  //  res.writeHead(200, { 'Content-Type': 'application/json' });
  //  res.end(JSON.stringify({ message: 'bonjour!' }));
  //} else if (req.url === '/etudiant') {
  //  res.writeHead(200, { 'Content-Type': 'application/json' });
  //  res.end(JSON.stringify({ message: 'page etudiant' }));
  //} else { res.writeHead(404, { 'Content-Type': 'application/json' });
  //  res.end(JSON.stringify({ message: 'Page not found' }));
  //}
//});
    if (req.url === '/') {
        const chemin = path.join(__dirname, 'public','codelearn.html');
        fs.readFile(chemin, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>Page not found</h1>');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            } 
        });
    }else if (req.url === '/formulaire') {
        const pathformulaire= path.join(__dirname, 'public','formulaire.html');
        fs.readFile(pathformulaire, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>Page not found</h1>');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }else if (req.url === '/catalogue') {
        const pathcatalogue = path.join(__dirname, 'public','catalogue.html');
        fs.readFile(pathcatalogue, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>Page not found</h1>');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }else if (req.url === '/style/style.css') {

        const pathCSS = path.join(__dirname, 'public', 'style', 'style.css');

        fs.readFile(pathCSS, 'utf8', (err, data) => {

            if (err) {
                res.writeHead(500, {
                'Content-Type': 'text/plain'});
                res.end('Erreur de chargement du CSS');
            } else {
                res.writeHead(200, {
                'Content-Type': 'text/css'});
                res.end(data);
            }

        });

    }else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>Page not found</h1>');
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

