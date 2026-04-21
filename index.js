const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

app.post('/log', (req, res) => {
  const data = req.body;

  console.log('--- Nuevo request recibido ---');
  console.log(JSON.stringify(data, null, 2));
  console.log('------------------------------');

  res.status(200).json({ message: 'Data recibida correctamente', received: data });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log('Esperando requests en POST /log ...');
});
