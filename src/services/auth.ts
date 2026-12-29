import axios from 'axios';

const API_URL = 'https://api.example.com'; // Replace with your actual API URL

export const loginUser = async (email: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/auth/login`, { email, password });
        return response.data;
    } catch (error) {
        throw new Error('Login failed. Please check your credentials.');
    }
};

export const registerUser = async (name: string, email: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/auth/register`, { name, email, password });
        return response.data;
    } catch (error) {
        throw new Error('Registration failed. Please try again.');
    }
};