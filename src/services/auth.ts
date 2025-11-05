import axios from 'axios';
const API_URL = '/api/auth';

axios.defaults.withCredentials = true;

export const register = async (username: string, password: string) => {
  try {
    const res = await axios.post(`${API_URL}/register`, { username, password });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.error || err.message);
  }
};

export const login = async (username: string, password: string) => {
  try {
    const res = await axios.post(`${API_URL}/login`, { username, password });
    return res.data.message;
  } catch (err: any) {
    throw new Error(err.response?.data?.error || err.message);
  }
};
