import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Portfolio API
export const portfolioAPI = {
  // Get complete portfolio
  getPortfolio: async () => {
    const response = await apiClient.get('/portfolio');
    return response.data;
  },

  // Personal Info
  getProfile: async () => {
    const response = await apiClient.get('/profile');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await apiClient.put('/profile', data);
    return response.data;
  },

  // Experience
  getExperience: async () => {
    const response = await apiClient.get('/experience');
    return response.data;
  },

  createExperience: async (data) => {
    const response = await apiClient.post('/experience', data);
    return response.data;
  },

  updateExperience: async (id, data) => {
    const response = await apiClient.put(`/experience/${id}`, data);
    return response.data;
  },

  deleteExperience: async (id) => {
    const response = await apiClient.delete(`/experience/${id}`);
    return response.data;
  },

  // Skills
  getSkills: async () => {
    const response = await apiClient.get('/skills');
    return response.data;
  },

  updateSkills: async (data) => {
    const response = await apiClient.put('/skills', data);
    return response.data;
  },

  // Achievements
  getAchievements: async () => {
    const response = await apiClient.get('/achievements');
    return response.data;
  },

  updateAchievements: async (data) => {
    const response = await apiClient.put('/achievements', data);
    return response.data;
  },

  // Case Studies
  getCaseStudies: async () => {
    const response = await apiClient.get('/case-studies');
    return response.data;
  },

  createCaseStudy: async (data) => {
    const response = await apiClient.post('/case-studies', data);
    return response.data;
  },

  updateCaseStudy: async (id, data) => {
    const response = await apiClient.put(`/case-studies/${id}`, data);
    return response.data;
  },

  deleteCaseStudy: async (id) => {
    const response = await apiClient.delete(`/case-studies/${id}`);
    return response.data;
  },

  // Testimonials
  getTestimonials: async () => {
    const response = await apiClient.get('/testimonials');
    return response.data;
  },

  createTestimonial: async (data) => {
    const response = await apiClient.post('/testimonials', data);
    return response.data;
  },

  deleteTestimonial: async (id) => {
    const response = await apiClient.delete(`/testimonials/${id}`);
    return response.data;
  },

  // Education
  getEducation: async () => {
    const response = await apiClient.get('/education');
    return response.data;
  },

  updateEducation: async (data) => {
    const response = await apiClient.put('/education', data);
    return response.data;
  },
};

// Contact API
export const contactAPI = {
  sendMessage: async (data) => {
    const response = await apiClient.post('/contact', data);
    return response.data;
  },

  getMessages: async () => {
    const response = await apiClient.get('/contact/messages');
    return response.data;
  },
};

export default apiClient;
