# OVA — Objeto Virtual de Aprendizaje

Scaffold Stack A: Next.js 15 + Payload CMS 3.x + Prisma + PostgreSQL + Docker.

## Requisitos

- Docker y Docker Compose
- Tu usuario en el grupo `docker` (para no usar `sudo`):

```bash
sudo usermod -aG docker $USER
# Cierra sesión y vuelve a entrar, o ejecuta: newgrp docker
```

No se requiere Node.js ni npm en el host. Todo el toolchain corre en contenedores.

## Bases de datos (sin conflictos)

Un solo contenedor PostgreSQL, **dos bases separadas**:

| Base | Variable | Herramienta | Contenido |
|------|----------|-------------|-----------|
| `ova_app` | `DATABASE_URL` | Prisma + Auth.js | Usuarios, progreso, gamificación |
| `ova_cms` | `PAYLOAD_DATABASE_URL` | Payload CMS | Cursos, módulos, bloques (`/admin`) |

Prisma y Payload ya no comparten esquema → `db-setup` **no pide interacción**.

## Inicio rápido

```bash
cp .env.example .env
docker compose down -v   # solo la primera vez o si migras desde el esquema antiguo (BD única "ova")
docker compose up --build
```

- App: http://localhost:3000
- **Payload Admin** (solo esta cuenta): http://localhost:3000/admin

| Panel | Email | Contraseña |
|-------|-------|------------|
| Payload `/admin` | `admin@ova.test` | `password123` |

> `teacher@ova.test` y `student*.ova.test` son usuarios de la **app** (Prisma), no del panel Payload. El login de la app aún no está implementado.

## Flujo automático de `db-setup`

1. Crea `ova_app` y `ova_cms` si no existen
2. `prisma migrate deploy` en `ova_app`
3. Payload schema sync en `ova_cms`
4. Seed (usuarios Prisma + curso Payload)

## Scripts (solo vía Docker)

| Operación | Comando |
|-----------|---------|
| Stack completo | `docker compose up --build` |
| Solo schema + seed | `docker compose run --rm db-setup` |
| Logs de setup | `docker compose logs db-setup` |

### Si algo falla

Resetea el volumen (desarrollo):

```bash
docker compose down -v
docker compose up --build
```
