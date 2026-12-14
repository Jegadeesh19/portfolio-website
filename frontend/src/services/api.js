import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const getStoredToken = () => {
  return localStorage.getItem('portfolio_token') || sessionStorage.getItem('portfolio_token');
};

export const setStoredToken = (token, rememberMe = false) => {
  localStorage.removeItem('portfolio_token');
  sessionStorage.removeItem('portfolio_token');
  if (rememberMe) {
    localStorage.setItem('portfolio_token', token);
  } else {
    sessionStorage.setItem('portfolio_token', token);
  }
};

export const clearStoredToken = () => {
  localStorage.removeItem('portfolio_token');
  sessionStorage.removeItem('portfolio_token');
};

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const resolveAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/images/')) return path;
  const apiOrigin = API_BASE_URL.startsWith('http')
    ? API_BASE_URL.replace(/\/api\/?$/, '')
    : '';
  return `${apiOrigin}${path}`;
};

export default api;
