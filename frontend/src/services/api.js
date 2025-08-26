import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API service methods
export const portfolioAPI = {
  // Profile endpoints
  getProfile: async () => {
    const response = await apiClient.get('/profile');
    return response.data;
  },

  // Experience endpoints
  getExperience: async () => {
    const response = await apiClient.get('/experience');
    return response.data;
  },

  // Certifications endpoints
  getCertifications: async () => {
    const response = await apiClient.get('/certifications');
    return response.data;
  },

  // Projects endpoints
  getProjects: async (category = null) => {
    const params = category ? { category } : {};
    const response = await apiClient.get('/projects', { params });
    return response.data;
  },

  // Contact endpoints
  submitContactForm: async (formData) => {
    const response = await apiClient.post('/contact', formData);
    return response.data;
  },

  // Health check
  healthCheck: async () => {
    const response = await apiClient.get('/');
    return response.data;
  }
};

// Error handling utilities
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    console.error(`API Error ${status}:`, data);
    
    switch (status) {
      case 404:
        return { error: 'Resource not found', message: 'The requested information could not be found.' };
      case 500:
        return { error: 'Server error', message: 'Something went wrong on our end. Please try again later.' };
      default:
        return { error: 'Request failed', message: data.detail || 'An unexpected error occurred.' };
    }
  } else if (error.request) {
    // Network error
    console.error('Network Error:', error.request);
    return { error: 'Network error', message: 'Unable to connect to the server. Please check your internet connection.' };
  } else {
    // Other error
    console.error('Error:', error.message);
    return { error: 'Unknown error', message: 'An unexpected error occurred.' };
  }
};

// Loading state hook utility
export const createLoadingState = () => ({
  loading: false,
  error: null,
  data: null
});

export default portfolioAPI;