import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para añadir token si existe
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const registerUser = (email, password) =>
  api.post('/auth/register', { email, password });

export const loginUser = (email, password) =>
  api.post('/auth/login', { email, password });

export const fetchTodos = () =>
  api.get('/todos');

export const createTodo = (text) =>
  api.post('/todos', { text });

export const updateTodo = (id, data) =>
  api.put(`/todos/${id}`, data);

export const deleteTodo = (id) =>
  api.delete(`/todos/${id}`);
