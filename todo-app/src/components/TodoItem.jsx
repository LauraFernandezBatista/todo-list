import React from 'react';

export default function TodoItem({ todo, onToggleComplete, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`} aria-label={todo.text}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo._id, !todo.completed)}
      />
      <span onClick={() => onToggleComplete(todo._id, !todo.completed)}>{todo.text}</span>
      <button className="remove" onClick={() => onDelete(todo._id)} aria-label={`Eliminar ${todo.text}`}>Eliminar</button>
    </li>
  );
}
