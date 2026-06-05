

Proyecto simple con landing, registro y login usando Angular y Node.

## Stack

- Frontend: Angular
- Backend: Node + Express
- Datos: JSON local (pruebas) y Postgres (produccion)

## Ejecutar backend (JSON)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

El backend corre en `http://localhost:3001`.

## Ejecutar frontend

```bash
cd frontend
npm install
npm start
```

El frontend corre en `http://localhost:4200`.

## Usar Postgres

1. Crea la base y aplica el esquema:

```bash
psql -d tu_base -f backend/db/schema.sql
```

2. Ajusta `.env` con:

```
DATA_STORE=postgres
DATABASE_URL=postgresql://user:password@localhost:5432/tu_base
```

Si `NODE_ENV=production`, el backend usa Postgres automaticamente.
