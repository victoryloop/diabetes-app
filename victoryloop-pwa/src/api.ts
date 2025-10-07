import axios from 'axios';
export const API = axios.create({ baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000/api' });
export function setToken(t?:string){ if(t){ API.defaults.headers.common['Authorization'] = `Bearer ${t}` } }

