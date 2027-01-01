const path = require('path');
const http = require('http');
const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');

const plcService = require('./services/plcService');
const plcRoutes = require('./routes/plcRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(cors());
app.use(express.json());

// Serve o frontend estático (pasta "fronted")
app.use(express.static(path.join(__dirname, '../fronted')));

// Rotas da API REST
app.use('/api/plc', plcRoutes);

// Inicia a comunicação com o S7-1200 e envia os dados via WebSocket
plcService.initPlc((values) => {
  io.emit('plc-data', {
    connected: true,
    data: values
  });
});

// Comandos em tempo real via WebSocket
io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id);
  socket.emit('plc-data', plcService.getStatus());

  socket.on('comando-motor', async ({ tag, value }) => {
    try {
      await plcService.writeTag(tag, value);
    } catch (err) {
      socket.emit('plc-error', err.message);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor a correr em http://0.0.0.0:${PORT}`);
});
