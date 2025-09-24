# My Docker Express Mongo App

This project is a full-featured Express.js application that connects to a MongoDB database, all running within Docker containers. It supports user management, challenge submissions, code evaluation via Judge0, leaderboards, and more.

## Project Structure

```
my-docker-express-mongo-app
├── src
│   ├── app.js                # Entry point of the application
│   ├── routes                # API route definitions (challenges, submit, users, submissions, etc.)
│   └── database
│       ├── models            # Mongoose schemas (User, Challenge, TestCase, Submission, etc.)
│       └── seeders           # Data population scripts
├── Dockerfile                # Dockerfile for building the Express app image
├── docker-compose.yml        # Docker Compose configuration
├── package.json              # npm configuration and dependencies
└── README.md                 # Project documentation
```

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd backend
   ```

2. Build the Docker images and start the containers:
   ```
   docker-compose up --build
   ```

### Usage

- The application will be available at `http://localhost:4000`.
- The MongoDB database is accessible at `mongodb://localhost:27017`.
- API endpoints are available under `/api` (see below).

---

## Main Endpoints

- `/api/challenges` — CRUD for coding challenges (with pagination)
- `/api/submissions` — View, filter, and delete code submissions (with pagination, filtering, and access control)
- `/api/users` — User registration, login, management, and leaderboard (with pagination)
- `/api/languages` — List supported programming languages
- `/api/testcases` — Manage and view test cases (with pagination)

---

## Features

- **Authentication**: JWT-based authentication with middleware (`authGuard`).
- **Role-based Access**: Admin and user roles, with route protection (`requireSelfOrAdmin`).
- **Leaderboard**: `/api/users/leaderboard` endpoint, paginated and sorted by total points.
- **Pagination**: All list endpoints support `limit` and `skip` query parameters.
- **Filtering**: Submissions and users can be filtered by user, challenge, etc.
- **Hidden Test Cases**: Test cases can be marked as hidden; failed hidden cases only return a generic message.
- **Detailed Submission Feedback**: For "Wrong Answer", the first failing test case is detailed (unless hidden).
- **Graceful Error Handling**: All endpoints return empty arrays or clear error messages as appropriate.

---

## Database Schemas

### User

```
User
│
├── _id                (ObjectId, auto)
├── email              (String, unique, index, required)
├── password           (String, required, hash)
├── displayName        (String, index, optional)
├── createdAt          (Date, default: Date.now)
├── lastLoginAt        (Date, optional)
├── solvedChallengeIds ([ObjectId], ref: Challenge, optional)
├── roles              ([String], default: ["user"], index)
├── totalPoints        (Number, default: 0)
└── authProviderId     (String, optional, for OAuth/Firebase)
```

### Challenge

- `title` (String, required)
- `description` (String)
- `input_format` (String)
- `output_format` (String)
- `example_input` (String)
- `example_output` (String)
- `points` (Number, required)

### TestCase

- `challenge_id` (ObjectId, ref: Challenge)
- `input_data` (String)
- `expected_output_data` (String)
- `hidden` (Boolean, default: false)

### Submission

- `user_id` (ObjectId, ref: User)
- `challengeId` (ObjectId, ref: Challenge)
- `challengeTitle` (String)
- `language` (String)
- `status` (String)
- `submittedAt` (Date)
- `score` (Number)
- `executionTime` (Number)
- `memoryUsed` (Number)

---

## Judge0 Integration

- Submissions are sent to Judge0 for code execution and evaluation.
- The backend handles encoding of test case inputs and decoding of Judge0 outputs for result comparison.
- Hidden test cases are supported and handled securely.

---

## Populate the Database

To add data in the database:
   - Write a script in `backend/src/database/seeders`
   - In the Docker container (`<project>_backend_1`), execute:
     ```
     node src/database/seeders/YOUR_SCRIPT_NAME.js
     ```

---

## Endpoint Test

To test current endpoints, add `CodeCamp.postman_collection.json` into Postman to test on your own devices.

---

## Notes

- Password hashing and authentication logic are implemented for production use.
- For development, you can use Postman to test endpoints. If using `base64_encoded=true`, encode your code before sending.
- The project is ready for extension with features like leaderboards, admin roles, and OAuth.
- All list endpoints support pagination and filtering for scalable usage.
- Please replace all the environnement variables and secrets for prod usages. 
- Integration test in progress.

---