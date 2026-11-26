# Week 4 – Node.js & Express Basics: Tasks REST API

A five-endpoint CRUD REST API using Node.js and Express. Tasks are stored in `data/tasks.json` and persist across server restarts.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env` if you want to configure the port. Default: `5000`.
5. Run `npm run dev`.
6. Open `http://localhost:5000`.

## Five required endpoints

| Method | Endpoint         | Purpose            |
| ------ | ---------------- | ------------------ |
| GET    | `/api/tasks`     | Get all tasks      |
| GET    | `/api/tasks/:id` | Get one task by ID |
| POST   | `/api/tasks`     | Create a task      |
| PUT    | `/api/tasks/:id` | Update a task      |
| DELETE | `/api/tasks/:id` | Delete a task      |

### Example POST body

```json
{
  "title": "Complete Week 4 assignment",
  "description": "Build an Express CRUD API",
  "status": "pending"
}
```

Allowed status values: `pending` and `completed`. For PUT, send only fields to update.

## Test using Postman

1. Start the API with `npm run dev`.
2. In Postman, select **Import** and import `postman/Week4_Tasks_API.postman_collection.json`.
3. Run **1. Create Task** first. It stores the new task ID in the collection variable `taskId`.
4. Run Get All Tasks, Get Task by ID, Update Task, and Delete Task.
5. Attach the Postman collection JSON file to your training submission.

## Automated tests

Run `npm test`. Tests cover all CRUD operations and invalid input.

## Project structure

- `src/routes/` – API route definitions
- `src/controllers/` – request handling and validation
- `src/services/` – JSON file storage
- `src/middleware/` – 404 and error handling
- `data/tasks.json` – persistent task data
- `tests/` – automated endpoint tests
- `postman/` – importable Postman collection
- `output image/` – output screenshot
