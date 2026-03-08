import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggleComplete, onDelete }) {
  if (todos.length === 0) return <p>No tienes tareas aún.</p>;

  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete} />
      ))}
    </ul>
  );
}
