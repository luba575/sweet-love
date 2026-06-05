const { Pool } = require('pg');

const poolOptions = {};

if (process.env.DATABASE_URL) {
  poolOptions.connectionString = process.env.DATABASE_URL;
}

if (process.env.PG_SSL === 'true') {
  poolOptions.ssl = { rejectUnauthorized: false };
}

const pool = new Pool(poolOptions);

module.exports = { pool };
