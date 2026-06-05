# Backend

API simple para registro y login.

## Scripts

- `npm run dev`: modo desarrollo con nodemon.
- `npm start`: modo produccion.

## Endpoints

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`

## Datos

Por defecto usa JSON local en `data/users.json`.
Para usar Postgres, define `DATA_STORE=postgres` o `NODE_ENV=production` y configura `DATABASE_URL`.
