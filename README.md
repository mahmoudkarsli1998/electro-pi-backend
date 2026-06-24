# ElectroTask — Node.js/Express REST API

The backend powering the ElectroTask Flutter mobile app.

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Auth | JWT (`jsonwebtoken`) + bcrypt password hashing |
| Storage | In-memory (seeded data; swap `db.js` for MongoDB/PostgreSQL) |
| Testing | Jest + Supertest |
| Dev Server | Nodemon |

## Project Structure

```
src/
├── db.js                        # In-memory data store + seed data
├── server.js                    # Entry point — starts HTTP server
├── app.js                       # Express app setup, routes, middleware wiring
├── controllers/
│   ├── authController.js        # login(), register()
│   ├── projectController.js     # getProjects(), createProject()
│   └── taskController.js        # getTasksByProject(), createTask(), updateTaskStatus()
├── routes/
│   ├── authRoutes.js            # POST /auth/login, POST /auth/register
│   ├── projectRoutes.js         # GET /projects, POST /projects
│   └── taskRoutes.js            # GET/POST /projects/:id/tasks, PUT /tasks/:id
├── middleware/
│   └── authMiddleware.js        # JWT Bearer token guard
└── utils/
    └── jwt.js                   # generateToken(), verifyToken()
tests/
├── auth.test.js
├── projects.test.js
└── tasks.test.js
```

## API Reference

### Auth (Public)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Login and receive JWT |
| POST | `/api/auth/register` | Register new account |

### Projects (Protected — Bearer token required)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create a new project |

### Tasks (Protected)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects/:id/tasks` | Get tasks for a project |
| POST | `/api/projects/:id/tasks` | Create a task in a project |
| PUT | `/api/tasks/:taskId` | Update task status |

## How to Run

### 1. Run the Backend Server
First, navigate to the backend directory (`elctro_pi_backend`):
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Or run in production mode
npm start
```
The server will start at `http://localhost:3000/api`.

---

### 2. Run the Mobile App Alongside the Backend

To run the Flutter mobile app and connect it to this local backend server:

#### Step A: Configure the API Client URL
The backend is running on `localhost:3000`. Depending on where you run the Flutter app, you must update the `baseUrl` in the mobile app:
1. Open the mobile app project (`elctro_pi`) in your IDE.
2. Open `lib/core/network/api_client.dart` (or the equivalent network configuration file).
3. Find the `baseUrl` configuration and update it:
   - **Android Emulator**: Use `http://10.0.2.2:3000/api` (Android redirects `10.0.2.2` to the host machine's `localhost`).
   - **iOS Simulator / macOS / Web**: Use `http://localhost:3000/api`.
   - **Physical Android/iOS Device**: 
     1. Find your machine's local IP address (e.g., run `ipconfig` on Windows or `ifconfig` on macOS/Linux).
     2. Ensure both your computer and your physical device are connected to the **same Wi-Fi network**.
     3. Set the `baseUrl` to `http://<YOUR_LOCAL_IP>:3000/api` (e.g., `http://192.168.1.100:3000/api`).
4. **Important**: If `MockApiInterceptor` (or a mock data interceptor) is active in your mobile app network client, comment it out or remove it so that HTTP requests actually reach this backend server.

#### Step B: Launch the Flutter App
Ensure the backend server is running in its terminal window, then open a second terminal window (or use your IDE launcher) in the mobile app directory (`elctro_pi`) and run:
```bash
# Get dependencies
flutter pub get

# Run on your target emulator/device
flutter run
```

---

## Default Credentials
For test authentication, use the following seeded account:
- **Email:** `user@example.com`
- **Password:** `password123`

---

## Running Tests
Run backend suite tests to verify the API endpoints:
```bash
npm test
```
