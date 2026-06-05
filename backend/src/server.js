require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const config = require('./config');
const { createAuthRouter } = require('./routes/auth');
const { createJsonStore } = require('./stores/jsonStore');
const { createPgStore } = require('./stores/pgStore');
const { pool } = require('./db/pg');

const app = express();

if (config.dataStore !== 'postgres') {
  app.use(cors({ origin: config.corsOrigin }));
}

app.use(express.json());

const store =
  config.dataStore === 'postgres'
    ? createPgStore(pool)
    : createJsonStore(config.jsonPath);

app.get('/api/health', (req, res) => {
  res.json({ ok: true, store: config.dataStore });
});

app.use('/api/auth', createAuthRouter(store));

if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../../frontend/dist/frontend/browser');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Error inesperado' });
});

app.listen(config.port, () => {
  console.log(`Backend listo en http://localhost:${config.port}`);
});
