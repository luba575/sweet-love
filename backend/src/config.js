const path = require('path');

const dataStore =
  process.env.NODE_ENV === 'production'
    ? 'postgres'
    : process.env.DATA_STORE || 'json';

module.exports = {
  port: Number(process.env.PORT || 3001),
  dataStore,
  jsonPath:
    process.env.JSON_DB_PATH || path.join(process.cwd(), 'data', 'users.json'),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:4200'
};
