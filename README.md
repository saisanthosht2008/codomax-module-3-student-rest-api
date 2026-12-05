# Week 3 — Student Management REST API

RESTful API built with **Node.js, Express.js, and MySQL** for the **Codomax Full Stack Web Development Internship (Module 03)**.

## Endpoints
- `GET /api/health` — Service health check
- `POST /api/students` — Register a new student
- `GET /api/students` — Retrieve all students (supports `?search=` and `?department=`)
- `GET /api/students/:id` — Retrieve student by ID
- `PUT /api/students/:id` — Update student record
- `DELETE /api/students/:id` — Delete student record

## Setup
1. Import `schema.sql` into MySQL.
2. Copy `.env.example` to `.env` and update your MySQL credentials.
3. Install dependencies and run:
   ```bash
   npm install
   npm start
   ```
4. Import `postman_collection.json` into Postman to test all endpoints.
