const http = require('http');
const fs = require('fs');
const url = require('url');

const PORT = 3000;

// Store form submissions in memory (or you can save to a file)
const submissions = [];

const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Serve the HTML form
    if (req.url === '/' && req.method === 'GET') {
        const filePath = './formulario.html';
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Archivo no encontrado</h1>');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
        });
        return;
    }

    // Serve CSS
    if (req.url === '/diseño.css' && req.method === 'GET') {
        const filePath = './diseño.css';
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('CSS no encontrado');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(data);
        });
        return;
    }

    // Handle form submission
    if (req.url === '/submit' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const formData = JSON.parse(body);
                
                // Validate form data
                if (!formData.nombre || !formData.id || !formData.email) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Todos los campos son requeridos' }));
                    return;
                }

                // Store submission
                const submission = {
                    id: submissions.length + 1,
                    nombre: formData.nombre,
                    id: formData.id,
                    email: formData.email,
                    fecha: new Date().toLocaleString('es-CO')
                };
                
                submissions.push(submission);
                
                // Log to console
                console.log('✓ Nuevo registro recibido:');
                console.log(`  Nombre: ${submission.nombre}`);
                console.log(`  ID: ${submission.id}`);
                console.log(`  Email: ${submission.email}`);
                console.log(`  Fecha: ${submission.fecha}`);
                console.log(`  Total de registros: ${submissions.length}\n`);

                // Send success response
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ 
                    mensaje: '✓ Datos guardados exitosamente',
                    datos: submission
                }));

            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Error al procesar los datos' }));
            }
        });
        return;
    }

    // Get all submissions
    if (req.url === '/registros' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ 
            total: submissions.length,
            registros: submissions
        }));
        return;
    }

    // 404 for other routes
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>404 - Página no encontrada</h1>');
});

server.listen(PORT, () => {
    console.log(`\n🚀 Servidor iniciado en http://localhost:${PORT}`);
    console.log('✓ Abra http://localhost:3000 en su navegador\n');
});

// Handle server errors
process.on('uncaughtException', (error) => {
    console.error('Error no capturado:', error);
});
