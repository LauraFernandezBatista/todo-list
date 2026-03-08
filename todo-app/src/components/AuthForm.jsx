import React, { useState } from 'react';
import { loginUser, registerUser } from '../services/api';

export default function AuthForm({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Completa todos los campos'); return; }
    setLoading(true);
    try {
      if (isRegister) {
        await registerUser(email, password);
      }
      const res = await loginUser(email, password);
      const token = res.data?.token;
      if (token) {
        localStorage.setItem('token', token);
        onAuthSuccess?.();
      } else {
        setError('Respuesta inválida del servidor');
      }
    } catch (err) {
      setError(err?.response?.data?.msg || 'Error de autenticación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <h1>Todo List</h1>
      <div className="tabs">
        <button className={!isRegister ? 'active' : ''} onClick={() => setIsRegister(false)}>Iniciar sesión</button>
        <button className={isRegister ? 'active' : ''} onClick={() => setIsRegister(true)}>Crear cuenta</button>
      </div>
      <form onSubmit={submit}>
        <input type="email" placeholder="Correo electrónico" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit" className="primary" disabled={loading}>{loading ? 'Procesando…' : (isRegister ? 'Registrar' : 'Entrar')}</button>
      </form>
      {error && <div className="alert">{error}</div>}
    </div>
  );
}
