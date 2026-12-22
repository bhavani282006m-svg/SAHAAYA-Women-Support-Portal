<<<<<<< HEAD
# SAHAAYA - Women Support & Awareness Portal

SAHAAYA is a public women support and awareness portal built with React and Express/MongoDB. Public visitors can search rights, schemes, helplines and support organizations. Administrators can securely manage resource records.

## Features

- Public resource directory with search and category filters
- Persistent interface language selection with English, Tamil, Hindi and Telugu translations
- Resource detail pages with official source references
- Admin JWT login and protected dashboard
- Create, edit and delete resource workflows
- MongoDB-backed statistics
- Responsive navigation and accessible forms
- Seed scripts for the initial administrator and official-source resource examples

## Technology Stack

- React, React Router, Vite
- Lucide React
- Node.js, Express
- MongoDB, Mongoose
- JWT and bcryptjs

## Project Structure

```text
sahaaya/
  client/
    src/
      components/
      context/
      pages/
      services/
      styles/
  server/
    config/
    controllers/
    middleware/
    models/
    routes/
    scripts/
```

## Setup

### 1. Install dependencies

```powershell
cd D:\project\client
npm install

cd D:\project\server
npm install
```

### 2. Configure environment variables

Copy `server/.env.example` to `server/.env` and replace placeholder values:

```text
PORT=5000
MONGODB_URI=your-mongodb-atlas-or-local-uri
JWT_SECRET=a-long-random-secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=SAHAAYA Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=a-strong-password
```

Copy `client/.env.example` to `client/.env`:

```text
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed and start

```powershell
cd D:\project\server
npm run seed:admin
npm run seed:resources
npm run dev
```

In another terminal:

```powershell
cd D:\project\client
npm run dev
```

Open `http://localhost:5173`.

## API

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/resources` | Public |
| GET | `/api/resources/:id` | Public |
| GET | `/api/users/me` | Authenticated user |
| PATCH | `/api/users/me` | Authenticated user |
| GET | `/api/users/me/bookmarks` | Authenticated user |
| POST | `/api/users/me/bookmarks` | Authenticated user |
| DELETE | `/api/users/me/bookmarks/:resourceId` | Authenticated user |
| GET | `/api/feedback/average` | Public aggregate |
| POST | `/api/feedback` | Authenticated user |
| GET | `/api/feedback/mine` | Authenticated user |
| GET | `/api/feedback/admin` | Admin |
| PATCH | `/api/feedback/admin/:id` | Admin |
| POST | `/api/resources` | Admin |
| PUT | `/api/resources/:id` | Admin |
| DELETE | `/api/resources/:id` | Admin |

Send protected requests with:

```text
Authorization: Bearer <jwt-token>
```

## Postman checks

1. `GET /api/health`
2. `POST /api/auth/login` with the seeded admin credentials
3. `GET /api/resources`
4. Copy a resource ID and run `GET /api/resources/:id`
5. Add an unauthenticated `POST /api/resources` request and confirm HTTP 401
6. Add with the login bearer token and confirm HTTP 201
7. Update and delete the created resource with the bearer token
8. Confirm invalid input and missing resource responses

## Verification

Seeded resources link to official India government or organization sources and include a verification date. Because policy, eligibility and contact details can change, administrators and users should confirm current details on the linked official source before acting.

The client language dictionary is maintained in `client/src/i18n/translations.js`. The selected interface language is stored in browser local storage. Resource titles and descriptions remain in their original published language; interface labels, categories and guidance are translated.

## AI prompt used

The initial implementation prompt requested a complete professional MERN SAHAAYA Women Support & Awareness Portal, including public pages, an admin dashboard, MongoDB resources, JWT authentication, official-source content, responsive design and documentation.

## Deployment

- Frontend: build with `npm run build` and deploy `client/dist` to a static host.
- Backend: deploy `server` to Node-compatible hosting.
- MongoDB: use MongoDB Atlas and set `MONGODB_URI`.
- Set `VITE_API_URL` to the deployed API base URL.
- Set `JWT_SECRET`, `CLIENT_URL`, and seed credentials only through hosting environment settings.
- Never deploy `.env`, node_modules or the built `node_modules` directory.
=======
# SAHAAYA-Women-Support-Portal
>>>>>>> da1b92f72bb9c80a9da6c2e449c9978a7030c14b
