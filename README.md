# BeatHub Backend

Production-ready Express and MongoDB backend for BeatHub with JWT authentication, RBAC, protected routes, rate limiting, pagination, and Docker support.

## Deployed URL

- Production URL: `<add-your-deployed-backend-url>`

## Test Credentials

- Admin user: `<add-admin-email>` / `<add-admin-password>`
- Regular user: `<add-user-email>` / `<add-user-password>`

## Features

- JWT-based register/login flow
- Protected routes that return `401` for missing or invalid tokens
- Role-based access control with `403` for insufficient roles
- Rate limiting on auth and API routes with `429` responses
- Pagination support on list endpoints such as songs and books
- Password hashes excluded from API responses
- MongoDB Atlas connection via environment variables only
- Swagger docs at `/api-docs`
- Dockerfile and `docker-compose.yml` for containerized deployment

## Project Structure

The existing app already uses top-level folders plus `app.js` and `server.js`, so that structure was preserved to avoid breaking the current codebase.

```text
controllers/
middleware/
models/
routes/
scripts/
utils/
app.js
server.js
```

## Environment Variables

Copy `.env.example` to `.env` and fill in real values:

```bash
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/beathub?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

## Local Setup

```bash
npm install
npm run seed
npm start
```

## Docker Setup

Build and run with Docker:

```bash
docker build -t beathub-backend .
docker run --env-file .env -p 3000:3000 beathub-backend
```

Or use Docker Compose:

```bash
docker compose up --build
```

## Core Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/analytics/top-artists`
- `GET /api/analytics/most-active-users` (admin only)
- `GET /api/songs?page=1&limit=10`
- `GET /api/songs?cursor=<cursor>&limit=10`

## Notes

- `MONGODB_URI` is required at runtime.
- The seed script creates an admin user for local development data.
- Replace all placeholder values in `.env` and the credential section before deployment.
