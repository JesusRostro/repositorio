const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080; // Puerto diferente

// Tipos de contenido MIME
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    // Decodificar la URL solicitada
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './correcciones.html'; // Usar el archivo corregido por defecto
    }

    // Obtener la extensión del archivo
    const extname = String(path.extname(filePath)).toLowerCase();
    const mimeType = mimeTypes[extname] || 'application/octet-stream';

    // Leer el archivo solicitado
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // Archivo no encontrado
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Archivo no encontrado</h1>', 'utf-8');
            } else {
                // Otro error
                res.writeHead(500);
                res.end('Error del servidor: ' + error.code + ' ..\n');
            }
        } else {
            // Archivo encontrado - enviarlo con el tipo de contenido correcto
            res.writeHead(200, { 
                'Content-Type': mimeType,
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization'
            });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Servidor web iniciado en http://localhost:${PORT}`);
    console.log(`📁 Sirviendo archivos desde: ${__dirname}`);
    console.log('');
    console.log('📝 Archivos disponibles:');
    console.log(`   - http://localhost:${PORT}/ (correcciones.html por defecto)`);
    console.log(`   - http://localhost:${PORT}/index.html`);
    console.log(`   - http://localhost:${PORT}/commands-data.js`);
    console.log('');
    console.log('✅ La página debería funcionar correctamente ahora');
    console.log('✅ Presiona Ctrl+C para detener el servidor');
});

// Manejo de errores
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ El puerto ${PORT} ya está en uso.`);
        process.exit(1);
    } else {
        console.error('❌ Error del servidor:', err);
        process.exit(1);
    }
});