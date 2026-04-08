import { createServer } from 'node:http';
import { sumar, restar, multiplicar, dividir } from './calculos.js';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  
  // Definimos los datos del TP
  const s = sumar(5, 3);
  const r = restar(8, 6);
  const m = multiplicar(3, 11);
  const d = dividir(30, 5);

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>TP Node.js - Ejercicio 5</title>
        <style>
          body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; background-color: #f4f4f9; }
          table { border-collapse: collapse; width: 300px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); background: white; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: center; }
          th { background-color: #007bff; color: white; }
          tr:nth-child(even) { background-color: #f2f2f2; }
          h1 { color: #333; }
        </style>
      </head>
      <body>
        <h1>Resultados del TP</h1>
        <table>
          <tr><th>Operación</th><th>Resultado</th></tr>
          <tr><td>Suma (5+3)</td><td><b>${s}</b></td></tr>
          <tr><td>Resta (8-6)</td><td><b>${r}</b></td></tr>
          <tr><td>Multiplicación (3*11)</td><td><b>${m}</b></td></tr>
          <tr><td>División (30/5)</td><td><b>${d}</b></td></tr>
        </table>
      </body>
    </html>
  `;
  res.end(html);
});

server.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
  console.log('Presiona Ctrl + C para detenerlo');
});