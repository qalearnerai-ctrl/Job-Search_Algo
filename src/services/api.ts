import axios from 'axios';

const API_BASE_URL = 'https://api.example.com'; // Replace with your actual API base URL

export const fetchJobListings = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/job-listings`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching job listings: ' + error.message);
    }
};

export const submitResume = async (resumeData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/submit-resume`, resumeData);
        return response.data;
    } catch (error) {
        throw new Error('Error submitting resume: ' + error.message);
    }
};

export const fetchCareerAdvice = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/career-advice`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching career advice: ' + error.message);
    }
};