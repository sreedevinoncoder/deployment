import { useState, useEffect } from 'react';
import { portfolioAPI, handleApiError } from '../services/api';

// Custom hook for profile data
export const useProfile = () => {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: null
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const data = await portfolioAPI.getProfile();
        setState({ loading: false, error: null, data });
      } catch (error) {
        const errorInfo = handleApiError(error);
        setState({ loading: false, error: errorInfo, data: null });
      }
    };

    fetchProfile();
  }, []);

  return state;
};

// Custom hook for experience data
export const useExperience = () => {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: []
  });

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const data = await portfolioAPI.getExperience();
        setState({ loading: false, error: null, data });
      } catch (error) {
        const errorInfo = handleApiError(error);
        setState({ loading: false, error: errorInfo, data: [] });
      }
    };

    fetchExperience();
  }, []);

  return state;
};

// Custom hook for certifications data
export const useCertifications = () => {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: []
  });

  useEffect(() => {
    const fetchCertifications = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const data = await portfolioAPI.getCertifications();
        setState({ loading: false, error: null, data });
      } catch (error) {
        const errorInfo = handleApiError(error);
        setState({ loading: false, error: errorInfo, data: [] });
      }
    };

    fetchCertifications();
  }, []);

  return state;
};

// Custom hook for projects data
export const useProjects = (category = null) => {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: []
  });

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const data = await portfolioAPI.getProjects(category);
        setState({ loading: false, error: null, data });
      } catch (error) {
        const errorInfo = handleApiError(error);
        setState({ loading: false, error: errorInfo, data: [] });
      }
    };

    fetchProjects();
  }, [category]);

  return state;
};

// Custom hook for contact form submission
export const useContactForm = () => {
  const [state, setState] = useState({
    loading: false,
    error: null,
    success: false
  });

  const submitForm = async (formData) => {
    try {
      setState({ loading: true, error: null, success: false });
      const response = await portfolioAPI.submitContactForm(formData);
      
      if (response.success) {
        setState({ loading: false, error: null, success: true });
        return { success: true, message: response.message };
      } else {
        setState({ loading: false, error: { message: response.message }, success: false });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const errorInfo = handleApiError(error);
      setState({ loading: false, error: errorInfo, success: false });
      return { success: false, message: errorInfo.message };
    }
  };

  const resetState = () => {
    setState({ loading: false, error: null, success: false });
  };

  return { ...state, submitForm, resetState };
};