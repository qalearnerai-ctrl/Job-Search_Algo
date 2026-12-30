import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  type: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP' | 'TEMPORARY';
  postedAt: string;
}

export interface JobCollection {
  items: JobListing[];
  page: number;
  limit: number;
  total: number;
}

export const fetchJobListings = async (params: Record<string, string> = {}): Promise<JobCollection> => {
  const response = await axios.get(`${API_BASE_URL}/jobs`, { params });
  return response.data.data;
};

export const fetchJob = async (id: string): Promise<JobListing> => {
  const response = await axios.get(`${API_BASE_URL}/jobs/${id}`);
  return response.data.data;
};

export const fetchMyResumes = async (accessToken: string) => {
  const response = await axios.get(`${API_BASE_URL}/resumes/me`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return response.data.data;
};

export const submitResume = async (resumeData: unknown, accessToken: string) => {
  const response = await axios.post(`${API_BASE_URL}/resumes`, resumeData, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return response.data.data;
};

export const fetchCareerAdvice = async () => {
  const response = await axios.get(`${API_BASE_URL}/advice`);
  return response.data.data;
};

export const saveJob = async (jobId: string, accessToken: string) => {
  const response = await axios.post(`${API_BASE_URL}/candidate/saved`, { jobId }, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return response.data.data;
};

export const removeSavedJob = async (jobId: string, accessToken: string) => {
  await axios.delete(`${API_BASE_URL}/candidate/saved/${jobId}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
};

export const fetchSavedJobs = async (accessToken: string) => {
  const response = await axios.get(`${API_BASE_URL}/candidate/saved`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return response.data.data;
};

export const applyToJob = async (jobId: string, accessToken: string) => {
  const response = await axios.post(`${API_BASE_URL}/candidate/applications`, { jobId }, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return response.data.data;
};

export const fetchApplications = async (accessToken: string) => {
  const response = await axios.get(`${API_BASE_URL}/candidate/applications`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return response.data.data;
};