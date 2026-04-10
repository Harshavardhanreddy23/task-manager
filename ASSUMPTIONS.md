# Assumptions & Trade-offs

## Assumptions Made

### 1. **In-Memory Data Storage**
- **Assumption**: Tasks are stored in memory during runtime, not in a database
- **Reason**: Simpler, faster development. The assignment focuses on API design and frontend implementation, not database complexity
- **Trade-off**: Data is lost when the server restarts. This is acceptable for a small exercise
- **Production Solution**: Replace with MongoDB, PostgreSQL, or Firebase

### 2. **No User Authentication**
- **Assumption**: Single user, no login required
- **Reason**: Assignment requirement is basic CRUD operations, not auth complexity
- **Trade-off**: No data isolation between users
- **Production Solution**: Add JWT authentication and per-user task separation

### 3. **CORS Open to All Origins**
- **Assumption**: Allow requests from any origin
- **Reason**: Simplifies local development and testing
- **Trade-off**: Security risk in production
- **Production Solution**: Restrict to specific frontend domain using environment variables

### 4. **Single Backend Port (5000)**
- **Assumption**: Backend always runs on port 5000, frontend on port 3000
- **Reason**: Easy setup for testing
- **Trade-off**: Not flexible for multiple instances
- **Production Solution**: Use environment variables for port configuration

### 5. **No Database Migrations**
- **Assumption**: No versioning or migration strategy needed
- **Reason**: In-memory storage doesn't require migrations
- **Trade-off**: Not scalable for complex data changes
- **Production Solution**: Implement database migration tools (Knex, Alembic, etc.)

## Design Decisions

### Frontend Architecture
- **Component-based**: Separated into TaskForm, TaskList, and TaskItem components
- **State management**: Used React hooks (useState, useEffect) instead of Redux
- **Reason**: Simple app doesn't need Redux complexity
- **Styling**: Separated CSS files per component for maintainability

### Backend Architecture
- **Express.js**: Lightweight and simple for this use case
- **No middleware stack**: Only essential middleware (CORS, JSON parsing)
- **Reason**: Keeps code simple and focused
- **Error handling**: Consistent JSON response format with success/error fields

### API Design
- **RESTful endpoints**: Follows REST conventions (GET, POST, PATCH, DELETE)
- **No nested routes**: Simple `/tasks` and `/tasks/:id` structure
- **Reason**: Sufficient for small project, easy to understand

## Code Quality Decisions

1. **No Testing**: Assignment focuses on core features, not test coverage
   - **Production**: Add Jest/React Testing Library tests

2. **No Input Sanitization**: Trusts client input after basic validation
   - **Production**: Add security middleware (helmet, sanitize-html)

3. **Synchronous Operations**: No async database calls
   - **Production**: Handle async database operations properly

4. **Hard-coded Port Numbers**: No environment configuration
   - **Production**: Use .env files and environment variables

## Completeness

### ✅ All Core Requirements Met
- [x] Display list of tasks
- [x] Add new tasks
- [x] Mark tasks as completed
- [x] Delete tasks
- [x] Show loading states
- [x] Error handling
- [x] REST API (GET, POST, PATCH, DELETE)
- [x] Basic validation
- [x] Clean code structure
- [x] README with setup instructions

### ⏭️ Future Enhancements (Optional)
- Database persistence (MongoDB/PostgreSQL)
- User authentication (JWT)
- Task editing capability
- Filtering/searching
- Unit and integration tests
- Docker containerization
- CI/CD pipeline

## Technology Choices

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | React 18 | Modern, component-based, easy to learn |
| Backend | Express.js | Lightweight, Node.js standard |
| Styling | CSS | No build complexity, easier debugging |
| Data Store | In-memory | Simple, no schema management |
| Validation | Manual | Lightweight, suitable for small API |

## Reasoning for Simplicity

The assignment explicitly states: **"Keep the solution intentionally small"** and **"scope control is part of the exercise."**

Therefore, decisions prioritize:
1. **Clarity** - Code is readable and understandable
2. **Completeness** - All requirements are implemented
3. **Simplicity** - No over-engineering or unnecessary complexity
4. **Maintainability** - Easy to modify and extend later

This approach demonstrates practical full-stack skills without unnecessary complexity.
