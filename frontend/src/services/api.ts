import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Inject JWT token into requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (credentials: any) => api.post('/auth/login', credentials),
  register: (data: any) => api.post('/auth/register', data),
  getMe: () => api.get('/wallet/info'),
};

export const walletApi = {
  getBalance: (address: string) => api.get(`/wallet/balance/${address}?tokenAddress=CPT`),
  getHistory: (address: string) => api.get(`/wallet/history/${address}`),
  transfer: (data: { to: string; amount: number }) => api.post('/transactions/transfer', data),
};

export const adminApi = {
  mint: (data: { recipient: string; amount: number }) => api.post('/admin/mint', data),
  getStats: () => api.get('/admin/stats'),
};

export const daoApi = {
  getProposals: () => api.get('/admin/proposals'), // Mocked in backend
  vote: (proposalId: number, support: boolean) => api.post(`/admin/proposals/${proposalId}/vote`, { support }),
};

export default api;
