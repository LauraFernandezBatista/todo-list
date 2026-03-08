import React, { useEffect, useState } from 'react';
import AuthForm from './components/AuthForm';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './services/api';
import './App.css';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      setLoading(true);
      setError('');
      try {
        const res = await fetchTodos();
        setTodos(res.data);
      } catch (e) {
        setError('No se pudieron cargar las tareas');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  const handleAuthSuccess = () => {
    setToken(localStorage.getItem('token'));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setTodos([]);
  };

  const handleAdd = async (text) => {
    try {
      const res = await createTodo(text);
      setTodos(prev => [res.data, ...prev]);
    } catch {
      setError('Error al crear la tarea');
    }
  };

  const handleToggleComplete = async (id, completed) => {
    try {
      const res = await updateTodo(id, { completed });
      setTodos(prev => prev.map(t => t._id === id ? res.data : t));
    } catch {
      setError('Error al actualizar la tarea');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch {
      setError('Error al eliminar la tarea');
    }
  };

  if (!token) {
    return (
      <div className="page">
        <div className="card auth-card">
          <AuthForm onAuthSuccess={handleAuthSuccess} />
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card" style={{width:'min(92vw, 860px)'}}>
        <header className="app-header">
          <h1>Mis Tareas</h1>
          <div>
            <button className="secondary" onClick={handleLogout}>Cerrar sesión</button>
          </div>
        </header>
        <main className="app-main">
          {error && <div className="alert">{error}</div>}
          <TodoForm onAdd={handleAdd} />
          {loading ? <p>Cargando…</p> : <TodoList todos={todos} onToggleComplete={handleToggleComplete} onDelete={handleDelete} />}
        </main>
      </div>
    </div>
  );
}
