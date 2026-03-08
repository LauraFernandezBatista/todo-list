import React, { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const submit = e => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onAdd(t);
    setText('');
  };
  return (
    <form onSubmit={submit} className="todo-form">
      <input
        type="text"
        placeholder="Nueva tarea"
        value={text}
        onChange={e => setText(e.target.value)}
        aria-label="Nueva tarea" />
      <button type="submit" className="primary">Agregar</button>
    </form>
  );
}
