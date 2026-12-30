import axios from 'axios';

const API_URL = 'http://localhost:3001/api/auth';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResult {
  user: AuthUser;
  accessToken: string;
}

export const loginUser = async (email: string, password: string): Promise<AuthResult> => {
  const response = await axios.post(`${API_URL}/login`, { email, password }, { withCredentials: true });
  return response.data.data;
};

export const registerUser = async (name: string, email: string, password: string): Promise<AuthResult> => {
  const response = await axios.post(`${API_URL}/register`, { name, email, password }, { withCredentials: true });
  return response.data.data;
};

export const refreshSession = async (): Promise<AuthResult> => {
  const response = await axios.post(`${API_URL}/refresh`, {}, { withCredentials: true });
  return response.data.data;
};

export const logoutUser = async (): Promise<void> => {
  await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
};