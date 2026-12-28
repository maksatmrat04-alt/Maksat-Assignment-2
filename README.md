# Assignment 2 — Web Application Architecture with Express

> **Variant:** student ID 3939 ends in 9. The attached Assignment 1 project is the Expenses API, so this implementation preserves that resource, fields, validation rules, and category filter.

## Student

- Full name: Muratov Maksat
- Group: SE 2533
- Last digit of student ID / variant: 9
- Resource: `expenses`

## Install and run

```bash
npm install
npm start
npm run dev
```

The server uses `PORT` when set and otherwise listens on port `3000`.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | `/` | API information |
| GET | `/api/expenses` | List records; optional case-insensitive `?category=food` filter |
| GET | `/api/expenses/:id` | `{ data: expense }` or 404 |
| POST | `/api/expenses` | Create a record; `{ data: expense }`, 201 and `Location` header |
| PUT | `/api/expenses/:id` | Update all mutable fields; `{ data: expense }` |
| PATCH | `/api/expenses/:id` | Update supplied fields; `{ data: expense }` |
| DELETE | `/api/expenses/:id` | Delete; 204 with empty body |

Unsupported methods on a known route return 405 and an `Allow` header. Unknown routes return a JSON 404. Successful single-record responses use `{ data: expense }`; list responses use `{ count, data }`. Validation errors return 400 with a `details` array, and invalid JSON returns `{ error: { status: 400, message: "Invalid JSON in request body" } }`.

## Architecture

Every request first receives a UUID request ID and an `X-Request-Id` response header, then the logger records its method, path, status, and duration. Express JSON middleware parses the body before the router maps the request to validation and a controller. Controllers call the model and choose the HTTP status and JSON response. The model owns validation rules and asynchronous JSON-file access in `data/expenses.json`. Unknown paths use the 404 middleware, while the centralized four-argument error handler is registered last for malformed JSON and unexpected failures.

## What Express replaced

Compared with a hand-built Node `http` API, Express now handles route matching and route parameters, JSON body parsing, request/response helpers such as `res.status()` and `res.json()`, and ordered middleware composition. The application still supplies its own request ID, logger, validation, 404, and centralized error middleware.

## Postman

Import `postman/assignment2.postman_collection.json` into Postman. Set `baseUrl` to the running API address. The collection includes each endpoint and the required invalid JSON, validation, missing-record, unsupported-method, and unknown-path cases.

## AI usage

AI assistance: OpenAI Codex was used to draft the project structure, Express implementation, documentation, and Postman collection. Review the implementation and be ready to explain each layer during the defense.
