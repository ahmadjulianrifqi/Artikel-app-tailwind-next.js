import axios, { AxiosInstance, AxiosError } from 'axios';
import { BASE_URL } from '../app/constans';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor untuk add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle error global
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Bisa tambah toast error di sini
    return Promise.reject(error);
  }
);

export default api;