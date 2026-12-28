# Agenda de citas

App para publicar tu disponibilidad y que otras personas reserven citas contigo, conectada a Google Calendar.

## Funciones

- Creación y edición de tipos de evento
- Horario de disponibilidad semanal
- Página pública de reservas

## Tecnologías

Next.js 16, TypeScript, Clerk (usuarios), Drizzle ORM con Neon (PostgreSQL) y Google Calendar.

## Configuración

Crea `.env` con estas variables:

- `DATABASE_URL`: conexión a PostgreSQL en Neon
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` y `CLERK_SECRET_KEY`: llaves de Clerk
- `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET` y `GOOGLE_OAUTH_REDIRECT_URL`: credenciales de Google OAuth

Después crea las tablas con `npm run db:migrate`.

## Uso

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Para producción: `npm run build` y `npm start`.
