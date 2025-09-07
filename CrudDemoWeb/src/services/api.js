import axios from 'axios';

const api = axios.create({
  baseURL: '/api/Productos', // proxy en vite.config.js -> https://localhost:5001/api/productos
  timeout: 5000
});

export const getProductos = () => api.get('/').then(r => r.data);
export const getProducto = (id) => api.get(`/${id}`).then(r => r.data);
export const createProducto = (payload) => api.post('/', payload).then(r => r.data);
export const updateProducto = (id, payload) => api.put(`/${id}`, payload).then(r => r.status);
export const deleteProducto = (id) => api.delete(`/${id}`).then(r => r.status);
