# E-commerce Backend

Phase 1 of an e-commerce platform backend. This project currently provides only a clean, working HTTP API foundation; business features and database integration will be added in later phases.

## Technology stack

- Node.js with ES Modules
- Express.js for the HTTP API
- dotenv for environment variable loading
- cors for Cross-Origin Resource Sharing
- nodemon for automatic development-server restarts

No database, authentication, or e-commerce feature dependencies are included yet.

## Project structure

```text
backend/
├── src/
│   ├── controllers/
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The currently empty `controllers`, `routes`, and `utils` directories contain `.gitkeep` files so Git can track them.

## Getting started

Node.js 18 or newer is required.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Start the development server with automatic restarts:

   ```bash
   npm run dev
   ```

For a normal production-mode start, run:

```bash
NODE_ENV=production npm start
```

The server uses `PORT` from `.env`, or port `5000` when `PORT` is not set.

## Health check

With the server running, request:

```bash
curl http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "E-commerce API is running"
}
```

An unknown route returns a JSON response with HTTP status `404`:

```bash
curl -i http://localhost:5000/api/unknown
```
