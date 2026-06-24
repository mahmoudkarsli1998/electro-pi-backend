# ElectroTask API — Documentation

**Base URL:** `http://localhost:3000/api`  
**Authentication:** Bearer JWT (obtained from `/auth/login`)  
**Content-Type:** `application/json`

---

## Authentication

All endpoints except `/auth/login`, `/auth/register`, and `/health` require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

---

### Auth

#### `POST /auth/login`

Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response 200 — Success:**
```json
{
  "id": "user_1",
  "name": "John Doe",
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response 400 — Missing fields:**
```json
{ "message": "Email and password are required." }
```

**Response 401 — Wrong credentials:**
```json
{ "message": "Invalid email or password." }
```

---

#### `POST /auth/register`

Creates a new user account.

**Validation:**
- All three fields are required
- Password must be ≥ 6 characters
- Email must be unique

**Request Body:**
```json
{
  "name": "Ahmed Hassan",
  "email": "ahmed@example.com",
  "password": "securepass123"
}
```

**Response 201 — Created:**
```json
{
  "id": "user_550e8400-...",
  "name": "Ahmed Hassan",
  "email": "ahmed@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response 400:**
```json
{ "message": "Email is already registered." }
// or
{ "message": "Password must be at least 6 characters." }
```

---

### Projects

#### `GET /projects`

Returns all projects.

**Headers:** `Authorization: Bearer <token>`

**Response 200:**
```json
[
  {
    "id": "project_1",
    "title": "Electro Pi Assessment",
    "description": "Implement Flutter Task Manager...",
    "status": "Active"
  }
]
```

**Status values:** `Active` | `Completed` | `On Hold`

---

#### `POST /projects`

Creates a new project with `Active` status.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "New Flutter Feature",
  "description": "Optional description text"
}
```

**Response 201:**
```json
{
  "id": "project_<uuid>",
  "title": "New Flutter Feature",
  "description": "Optional description text",
  "status": "Active"
}
```

**Response 400:**
```json
{ "message": "Project title is required." }
```

---

### Tasks

#### `GET /projects/:projectId/tasks`

Returns all tasks belonging to a project.

**Headers:** `Authorization: Bearer <token>`

**Path params:** `projectId` — e.g., `project_1`

**Response 200:**
```json
[
  {
    "id": "task_1_1",
    "projectId": "project_1",
    "title": "Setup folder structure",
    "status": "Done",
    "priority": "High"
  }
]
```

**Status values:** `Pending` | `In Progress` | `Done`  
**Priority values:** `Low` | `Medium` | `High`

**Response 404:**
```json
{ "message": "Project not found." }
```

---

#### `POST /projects/:projectId/tasks`

Creates a new task in a project. New tasks always start as `Pending`.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "Write API integration tests",
  "priority": "High"
}
```

> `priority` defaults to `Medium` if omitted or invalid.

**Response 201:**
```json
{
  "id": "task_<uuid>",
  "projectId": "project_1",
  "title": "Write API integration tests",
  "status": "Pending",
  "priority": "High"
}
```

---

#### `PUT /tasks/:taskId`

Updates the status of a task.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "Done"
}
```

**Response 200:**
```json
{
  "id": "task_1_2",
  "projectId": "project_1",
  "title": "Implement Riverpod State Providers",
  "status": "Done",
  "priority": "High"
}
```

**Response 404:**
```json
{ "message": "Task not found." }
```

---

### Health

#### `GET /health`

No authentication required.

**Response 200:**
```json
{
  "status": "ok",
  "message": "ElectroTask API is running."
}
```

---

## Error Handling Summary

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation failed) |
| 401 | Unauthorized (missing/invalid token, or wrong credentials) |
| 404 | Resource not found |

---

## Using the Postman Collection

1. Import `ElectroTask_API.postman_collection.json` into Postman
2. The `base_url` variable is pre-set to `http://localhost:3000/api`
3. Run **Login** first — the test script auto-saves the JWT to `{{jwt_token}}`
4. All protected requests will use `{{jwt_token}}` automatically

---

## Connecting to the Flutter App

Update `lib/core/network/api_client.dart`:

```dart
// Android emulator:
baseUrl: 'http://10.0.2.2:3000/api'

// iOS simulator / device on same Wi-Fi:
baseUrl: 'http://<your-machine-LAN-IP>:3000/api'
```

Comment out the `MockApiInterceptor` line in the same file to use the real backend instead of the offline mock.
