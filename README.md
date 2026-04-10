# Task Manager - Full Stack Application

A simple and clean Task Manager application built with **React** (frontend) and **Node.js/Express** (backend).

## Features

✅ **Create tasks** - Add new tasks with a simple form  
✅ **View tasks** - See all your tasks in a clean list  
✅ **Mark complete** - Toggle task completion status  
✅ **Delete tasks** - Remove tasks you no longer need  
✅ **Loading states** - User feedback during API calls  
✅ **Error handling** - Clear error messages for issues  
✅ **Responsive design** - Works on desktop and mobile  

## Project Structure

```
new project/
├── server/                    # Backend (Node.js/Express)
│   ├── package.json
│   └── server.js             # REST API
│
└── client/                    # Frontend (React)
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js            # Main component
        ├── App.css
        ├── index.js
        └── components/
            ├── TaskForm.js   # Form to add tasks
            ├── TaskForm.css
            ├── TaskList.js   # List of tasks
            ├── TaskList.css
            ├── TaskItem.js   # Individual task
            └── TaskItem.css
```

## Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Start the server
npm start
```

The server will run on **http://localhost:5000**

You should see:
```
Task Manager API running on http://localhost:5000
```

### 2. Frontend Setup

Open a **new terminal** and run:

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm start
```

The React app will open at **http://localhost:3000** (should open automatically)

## API Endpoints

All endpoints return JSON responses with `success` and `data` fields.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id` | Update task completion status |
| DELETE | `/tasks/:id` | Delete a task |

### Example API Calls

**Get all tasks:**
```bash
curl http://localhost:5000/tasks
```

**Create a new task:**
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My new task"}'
```

**Update task status:**
```bash
curl -X PATCH http://localhost:5000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Delete a task:**
```bash
curl -X DELETE http://localhost:5000/tasks/1
```

## Data Model

Each task has the following structure:

```json
{
  "id": 1,
  "title": "Learn Full Stack Development",
  "completed": false,
  "createdAt": "2026-04-10T12:00:00.000Z"
}
```

## Features Implemented

### Frontend Features
- ✅ Display list of tasks
- ✅ Add new tasks via form
- ✅ Mark tasks as completed/incomplete
- ✅ Delete tasks
- ✅ Show loading state during API calls
- ✅ Display error messages
- ✅ Task counter (total and completed)
- ✅ Clean, responsive UI
- ✅ Component-based architecture

### Backend Features
- ✅ RESTful API with 4 endpoints
- ✅ Input validation
- ✅ Error handling
- ✅ In-memory data storage
- ✅ CORS enabled
- ✅ Clean code structure
- ✅ Clear JSON responses

## Validation

### Task Creation
- Title is required
- Title must be a string
- Title cannot be empty

### Task Update
- Completed field is required
- Completed field must be a boolean

### Error Responses
```json
{
  "success": false,
  "error": "Error message here"
}
```

## Testing the Application

1. **Start the backend** - Server running on port 5000
2. **Start the frontend** - App opens on port 3000
3. **Add a task** - Type in the input and click "Add Task"
4. **Toggle completion** - Click the checkbox next to a task
5. **Delete a task** - Click the "Delete" button
6. **Refresh the page** - Tasks will be reset (using in-memory storage)

## Assumptions & Trade-offs

- **In-memory storage**: Tasks reset when server restarts. Can be upgraded to use a database (MongoDB, PostgreSQL, etc.)
- **No authentication**: This is a simple demo. Production would include user authentication
- **Basic styling**: Functional and clean design. Can be enhanced with more advanced CSS
- **Single file storage**: Easy to scale to a full database later
- **CORS enabled**: Open for any origin. Should be restricted in production

## Future Enhancements

- ✨ Add MongoDB/PostgreSQL database
- ✨ User authentication and authorization
- ✨ Edit existing tasks
- ✨ Filter/search tasks
- ✨ Task categories/tags
- ✨ Unit and integration tests
- ✨ Docker containerization
- ✨ Task due dates and reminders

## Stopping the Application

To stop the servers:
- Press **Ctrl+C** in both terminal windows

## Troubleshooting

### "Cannot GET /tasks" Error
- Make sure backend server is running on port 5000
- Check that `npm install` was run in the server folder

### "Connection refused" in Frontend
- Backend is not running. Run `npm start` in the server folder
- Check that API_URL in App.js is set to `http://localhost:5000/tasks`

### Port already in use
- Backend: Change PORT in `server/server.js`
- Frontend: Run `npm start` and select another port when prompted

## Code Quality

- Clean, readable code with proper naming conventions
- Separation of concerns (components, styles, logic)
- Error handling and validation
- Responsive design for mobile devices
- Well-organized file structure

---

**Built as a Full Stack Developer Assignment**  
Total setup time: ~1-2 hours  
Framework: React 18 + Express.js
