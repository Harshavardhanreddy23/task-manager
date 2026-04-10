import React from 'react';
import './TaskItem.css';

function TaskItem({ task, onToggleComplete, onDeleteTask }) {
  return (
    <li className="task-item">
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id, task.completed)}
          className="task-checkbox"
        />
        <div className="task-text">
          <span className={`task-title ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </span>
          <span className="task-date">
            {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <button
        className="delete-btn"
        onClick={() => onDeleteTask(task.id)}
        title="Delete task"
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
