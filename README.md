# Task Management System

A full-stack application with authentication and CRUD operations.

## Features

- User authentication (Register/Login)
- Role-based access control (User/Admin)
- CRUD operations for tasks
- RESTful API with JWT authentication
- React frontend with Material-UI
- PostgreSQL database
- API documentation with Swagger

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a PostgreSQL database:
   ```bash
   createdb task_management
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update the database credentials and JWT secret

5. Run database migrations:
   ```bash
   psql -d task_management -f src/config/schema.sql
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```

The server will start on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend application:
   ```bash
   npm start
   ```

The application will open in your browser at http://localhost:3000

## API Documentation

Once the backend server is running, you can access the Swagger documentation at:
http://localhost:5000/api-docs

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Input validation and sanitization
- CORS enabled
- Role-based access control

## Scalability Considerations

- Modular project structure
- Database indexing
- Connection pooling
- Error handling and logging
- API versioning
- Prepared statements for SQL queries

## Future Improvements

- Redis caching
- Docker containerization
- Rate limiting
- Refresh tokens
- Email verification
- Password reset functionality
- Activity logging
- Unit and integration tests