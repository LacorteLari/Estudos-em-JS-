const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. rota http tradicional
app.get('/historico', (req, res) => {

    console.log("Recebida requisição HTTP GET para histórico.");

    res.json({
        status: "ok",
        dados: [
            { hora: "10:00", nivel: 1.2 },
            { hora: "10:01", nivel: 1.3 },
            { hora: "10:02", nivel: 1.4 },
        ]
    });
});

// criando servidor
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// 2. websocket
wss.on('connection', (ws) => {
    console.log("Dashboard conectado via WebSocket");

    const intervalo = setInterval(() => {

        
        const nivelsimulado = parseFloat((Math.random() * 5).toFixed(2));

        console.log("Nível:", nivelsimulado);

       
        if (nivelsimulado > 4.0) {

            ws.send(JSON.stringify({
                tipo: "ALERTA", 
                valor: nivelsimulado,
                timestamp: new Date().toLocaleTimeString('pt-BR')
            }));

            console.log(" ALERTA ENVIADO!");
        }

    }, 3000);

    ws.on('close', () => clearInterval(intervalo));
});

server.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
    console.log("WebSocket rodando em ws://localhost:3000");
});