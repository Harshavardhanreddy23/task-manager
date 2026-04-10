import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000/tasks';

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);
      const result = await response.json();
      
      if (result.success) {
        setTasks(result.data);
      } else {
        setError('Failed to fetch tasks');
      }
    } catch (err) {
      setError('Error connecting to server. Make sure the backend is running on port 5000.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title) => {
    try {
      setError(null);
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title })
      });

      const result = await response.json();

      if (result.success) {
        setTasks([...tasks, result.data]);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Error adding task');
      console.error(err);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ completed: !currentStatus })
      });

      const result = await response.json();

      if (result.success) {
        setTasks(tasks.map(task =>
          task.id === id ? result.data : task
        ));
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Error updating task');
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (result.success) {
        setTasks(tasks.filter(task => task.id !== id));
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Error deleting task');
      console.error(err);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Task Manager</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <TaskForm onAddTask={addTask} />
        
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleComplete={toggleComplete}
            onDeleteTask={deleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;
