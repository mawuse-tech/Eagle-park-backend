# E-commerce Backend

Phase 1 of an e-commerce platform backend. This project provides a clean HTTP API foundation connected to MongoDB Atlas.

## Technology stack

- Node.js with ES Modules
- Express.js for the HTTP API
- Mongoose for MongoDB Atlas connectivity
- dotenv for environment variable loading
- cors for Cross-Origin Resource Sharing
- nodemon for automatic development-server restarts

No authentication or e-commerce feature models are included yet.

## Project structure

```text
backend/
├── src/
│   ├── controllers/
│   ├── config/
│   │   └── database.js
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

   Set `MONGODB_URI` in `.env` to your MongoDB Atlas connection string. The application uses the `eagle_park_ecommerce` database.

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
