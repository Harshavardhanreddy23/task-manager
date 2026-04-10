const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory task storage
let tasks = [
  {
    id: 1,
    title: 'Learn Full Stack Development',
    completed: false,
    createdAt: new Date('2026-04-10').toISOString()
  },
  {
    id: 2,
    title: 'Build a REST API',
    completed: false,
    createdAt: new Date('2026-04-10').toISOString()
  }
];

let nextId = 3;

// GET /tasks - Return all tasks
app.get('/tasks', (req, res) => {
  res.json({
    success: true,
    data: tasks
  });
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  // Validation
  if (!title || typeof title !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Title is required and must be a string'
    });
  }

  if (title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Title cannot be empty'
    });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask
  });
});

// PATCH /tasks/:id - Update task status
app.patch('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  // Validation
  if (completed === undefined || typeof completed !== 'boolean') {
    return res.status(400).json({
      success: false,
      error: 'Completed field is required and must be a boolean'
    });
  }

  const task = tasks.find(t => t.id === parseInt(id));

  if (!task) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  task.completed = completed;

  res.json({
    success: true,
    data: task
  });
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.json({
    success: true,
    data: deletedTask
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
});
