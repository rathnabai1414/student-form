import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Set auth header
const authHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Auth APIs
export const authAPI = {
  register: async (userData) => {
    const response = await axios.post(`${API_URL}/auth/register`, userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  },

  login: async (credentials) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

// Enquiry APIs
export const enquiryAPI = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/enquiries`, {
      headers: authHeader()
    });
    return response.data;
  },

  getById: async (id) => {
    const response = await axios.get(`${API_URL}/enquiries/${id}`, {
      headers: authHeader()
    });
    return response.data;
  },

  create: async (enquiryData) => {
    const response = await axios.post(`${API_URL}/enquiries`, enquiryData, {
      headers: authHeader()
    });
    return response.data;
  },

  update: async (id, enquiryData) => {
    const response = await axios.put(`${API_URL}/enquiries/${id}`, enquiryData, {
      headers: authHeader()
    });
    return response.data;
  },

  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/enquiries/${id}`, {
      headers: authHeader()
    });
    return response.data;
  },

  getStats: async () => {
    const response = await axios.get(`${API_URL}/enquiries/stats`, {
      headers: authHeader()
    });
    return response.data;
  }
};