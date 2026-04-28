// src/services/api.js
import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_SERVER });

export const fetchDonationDetails = async (id) => {
  const response = await api.get(`/donations/donation/${id}`);
  console.log(response)
  return response.data;
};

export const fetchMessages = async (id) => {
  const response = await api.get(`/donations/${id}/messages`);
  return response.data;
};

export const sendMessage = async (id, message) => {
  const response = await api.post(`/donations/${id}/messages`, message);
  return response.data;
};

export const verifyUser = async () => {
  try {
    const response = await api.get('/auth/verify', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    
    console.log(response);
    
    if (response.data.status === 'verified') {
      return true;
    }
    return false;
  } catch (error) {
      console.error("Verification failed:", error);
    return false;
  }
};