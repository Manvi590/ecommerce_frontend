import axios from 'axios';
// Default API base uses Vercel backend when VITE_API_BASE isn't provided
const API = axios.create({ baseURL: import.meta.env.VITE_API_BASE || 'https://ecommerce-backend-five-gamma.vercel.app/api' });
export default API;
