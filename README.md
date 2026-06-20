# MakerHub Backend

NestJS backend for MakerHub. The API uses TypeScript, TypeORM, PostgreSQL, Redis, MinIO, Mailpit, JWT auth, role-based authorization, queues, storage, payments, migrations, and seed data.

## Repository

- Backend: [https://github.com/abyalax/BE-MakerHub-Platform](https://github.com/abyalax/BE-MakerHub-Platform)
- Frontend: [https://github.com/abyalax/FE-MakerHub-Platform](https://github.com/abyalax/FE-MakerHub-Platform)

## Features

- Authentication with JWT and HTTP-only cookies
- Role-based authorization
- TypeORM migrations and seeders
- PostgreSQL database
- Redis cache and queue support
- MinIO object storage
- Mailpit local email testing
- Request validation, transformation, guards, and middleware
- Error handling and structured logging
- Rate limiting
- Graceful shutdown

## Requirements

Install these before running the project locally.

1. Node.js

   Download and install Node.js from https://nodejs.org. Use Node.js 22 LTS or newer for this project.

   Check the installation:

   ```bash
   node --version
   npm --version
   ```

2. pnpm

   This project uses pnpm. The expected package manager version is declared in `package.json`.

   Recommended installation with Corepack:

   ```bash
   corepack enable
   corepack prepare pnpm@10.14.0 --activate
   pnpm --version
   ```

   Alternative installation with npm:

   ```bash
   npm install -g pnpm@10.14.0
   pnpm --version
   ```

3. Docker Desktop

   Download and install Docker Desktop from https://www.docker.com/products/docker-desktop/.

   After Docker Desktop is running, check Docker Compose:

   ```bash
   docker --version
   docker compose version
   ```

## Local Setup

Run all commands from the backend directory:

```bash
cd be
```

### 1. Install dependencies

```bash
pnpm install
```

### 2. Create the environment file

Copy the example environment file:

PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS or Linux:

```bash
cp .env.example .env
```

The default values are configured for local Docker services:

- API: `http://localhost:4000`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6380`
- MinIO API: `http://localhost:9000`
- MinIO Console: `http://localhost:9001`
- Mailpit UI: `http://localhost:8025`

Before starting the API, make sure these required local values exist in `.env`:

```env
PORT=4000
NODE_ENV=development
URL_API=http://localhost:4000
DATABASE_URL=postgresql://root:postgress_pass@localhost:5432/db_makerhub
DATABASE_TYPE=postgres
REDIS_HOST=localhost
REDIS_PORT=6380
REDIS_PASSWORD=redis_password
PAYMENT_PROVIDER=mock
```

Keep development secrets local. Do not commit `.env`.

### 3. Start Docker services

Start PostgreSQL, Redis, MinIO, and Mailpit:

```bash
docker compose up -d
```

Check that the containers are running:

```bash
docker compose ps
```

Optional logs:

```bash
docker compose logs -f
```

### 4. Run database migrations

Apply the TypeORM migrations to the local PostgreSQL database:

```bash
pnpm migrate:run
```

To inspect migration status:

```bash
pnpm migrate:show
```

### 5. Run seeders

Insert local seed data:

```bash
pnpm seed:run
```

Seed files are loaded from `src/infrastructure/database/seeds/*.seed.ts`. They are prefixed with numbers so related data is inserted in order.

### 6. Start the backend

Development watch mode:

```bash
pnpm dev
```

The API should be available at:

```text
http://localhost:4000
```

The application logs should include:

```text
Nest Application running on http://localhost:4000
```

## Daily Development Commands

Start infrastructure:

```bash
docker compose up -d
```

Start the API in watch mode:

```bash
pnpm dev
```

Stop infrastructure:

```bash
docker compose down
```

Stop infrastructure and remove local volumes:

```bash
docker compose down -v
```

Use `docker compose down -v` only when you want to delete local PostgreSQL, Redis, MinIO, and Mailpit data.

## Build and Production Commands

Build the backend:

```bash
pnpm build
```

Run the compiled app:

```bash
pnpm start:prod
```

Run Nest without watch mode:

```bash
pnpm start
```

## Database Commands

Run TypeORM CLI:

```bash
pnpm orm
```

Create an empty migration:

```bash
pnpm migrate:create
```

Generate a migration from entity changes:

```bash
pnpm migrate:generate
```

Run migrations:

```bash
pnpm migrate:run
```

Show migration status:

```bash
pnpm migrate:show
```

Revert the latest migration:

```bash
pnpm migrate:revert
```

Drop the schema:

```bash
pnpm schema:drop
```

Create a new seeder file:

```bash
pnpm seed:create
```

Run seeders:

```bash
pnpm seed:run
```

## Tests and Quality Checks

Run unit and integration tests:

```bash
pnpm test
```

Run tests in watch mode:

```bash
pnpm test:watch
```

Run end-to-end tests:

```bash
pnpm test:e2e
```

Run test coverage:

```bash
pnpm test:cov
```

Run lint with auto-fix:

```bash
pnpm lint
```

Format files:

```bash
pnpm format
```

## Local Service URLs

- API: `http://localhost:4000`
- MinIO Console: `http://localhost:9001`
- Mailpit: `http://localhost:8025`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6380`

Default local credentials:

- PostgreSQL user: `root`
- PostgreSQL password: `postgress_pass`
- PostgreSQL database: `db_makerhub`
- Redis password: `redis_password`
- MinIO access key: `minioadmin`
- MinIO secret key: `minioadmin`

## Troubleshooting

If `pnpm` is not found, enable Corepack and activate the expected pnpm version:

```bash
corepack enable
corepack prepare pnpm@10.14.0 --activate
```

If the app fails with environment validation errors, compare `.env` with `.env.example` and make sure required keys such as `URL_API`, `DATABASE_URL`, `JWT_SECRET`, `XENDIT_SECRET_KEY`, `XENDIT_CALLBACK_TOKEN`, and `QR_SECRET` are present.

If migrations fail to connect to PostgreSQL, make sure Docker is running and the database container is healthy:

```bash
docker compose ps
docker compose logs postgres
```

If ports are already used, stop the conflicting local service or change the port mapping in `docker-compose.yaml` and the matching value in `.env`.

If seeders fail while uploading media, make sure MinIO is running and reachable at `http://localhost:9000`.

## Project Structure

```text
be/
  src/modules/                  Feature modules
  src/infrastructure/           Database, cache, queue, storage, email, config
  src/infrastructure/database/  Mocks, seeders, database utilities
  migrations/                   TypeORM migrations
  test/                         E2E and shared test setup
  docker-compose.yaml           Local PostgreSQL, Redis, MinIO, Mailpit
  typeorm.config.ts             Migration data source
  typeorm.seed.ts               Seeder data source
```

## Nest CLI

Generate a Nest resource:

```bash
nest g res entity
```

This creates files similar to:

```text
user/
  dto/
    create-user.dto.ts
    update-user.dto.ts
  user.controller.spec.ts
  user.controller.ts
  user.entity.ts
  user.module.ts
  user.service.spec.ts
  user.service.ts
```

## Contact

- Author: [Abya Lacks](https://profile-abya.vercel.app/)
- LinkedIn: [abyalax](https://www.linkedin.com/in/abyalax/)
- Instagram: [abya.xc](https://www.instagram.com/abya.xc)
