// src/services/api.js - CORRECTED VERSION
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// ==================== AXIOS INSTANCE ====================
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== REQUEST INTERCEPTOR ====================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ==================== RESPONSE INTERCEPTOR ====================
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
            refresh: refreshToken
          });

          const { access } = response.data;
          localStorage.setItem('access_token', access);

          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);


// ==================== AUTH API ====================
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/login/', { 
      username: email,
      password 
    });
    return response.data;
  },

  signup: async (username, email, password) => {
    const response = await api.post('/signup/', { 
      username, 
      email, 
      password 
    });
    return response.data;
  },

  googleLogin: async (token) => {
    try {
      const response = await api.post('/auth/google/', { token });
      return response.data;
    } catch (error) {
      console.error('Google Login Error:', error.response?.data || error.message);
      throw error;
    }
  },

  getUser: async () => {
    const response = await api.get('/user/');
    return response.data;
  },
};


// ==================== CV/RESUME API ====================
export const cvAPI = {
  /**
   * Get all CVs for current user
   */
  list: async () => {
    const response = await api.get('/cvs/');
    return response.data;
  },

getLink: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/link/`);
    return response.data;
  },

  /**
   * Create or regenerate public link for CV
   * POST /api/cvs/{id}/link/
   */
  createLink: async (cvId) => {
    const response = await api.post(`/cvs/${cvId}/link/`, {});
    return response.data;
  },

  /**
   * Toggle (activate/deactivate) public link
   * PATCH /api/cvs/{id}/link/
   */
  toggleLink: async (cvId, isActive) => {
    const response = await api.patch(`/cvs/${cvId}/link/`, {
      is_active: isActive
    });
    return response.data;
  },

  /**
   * Delete public link for CV
   * DELETE /api/cvs/{id}/link/
   */
  deleteLink: async (cvId) => {
    const response = await api.delete(`/cvs/${cvId}/link/`);
    return response.data;
  },
  /**
   * Get CV by ID with all details
   */
  get: async (id) => {
    const response = await api.get(`/cvs/${id}/`);
    return response.data;
  },

  /**
   * Create new CV
   */
  create: async (data) => {
    const response = await api.post('/cvs/', data);
    return response.data;
  },

  /**
   * Update CV
   */
  update: async (id, data) => {
    const response = await api.patch(`/cvs/${id}/`, data);
    return response.data;
  },

  /**
   * Delete CV
   */
  delete: async (id) => {
    const response = await api.delete(`/cvs/${id}/`);
    return response.data;
  },

  /**
   * Download CV as PDF
   */
  download: async (id) => {
    const response = await api.get(`/cvs/${id}/download/`, {
      responseType: 'blob',
    });
    return response.data;
  },

  /**
   * Update visible sections for CV
   */
  updateVisibleSections: async (id, visibleSections) => {
    const response = await api.patch(`/cvs/${id}/`, {
      visible_sections: visibleSections
    });
    return response.data;
  },

  // ==================== PERSONAL INFO ====================
  /**
   * Get personal info for CV
   * ✅ FIXED: Uses correct endpoint /cvs/{id}/personal-info/
   */
  getPersonalInfo: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/personal-info/`);
    return response.data;
  },

  /**
   * Update personal info for CV (JSON data - without photo)
   * ✅ FIXED: Uses correct endpoint /cvs/{id}/personal-info/
   */
  updatePersonalInfo: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/personal-info/`, data);
    return response.data;
  },

  /**
   * Update personal info photo for CV (FormData - photo upload)
   * ✅ FIXED: Uses correct endpoint /cvs/{id}/personal-info/
   */
  updatePersonalInfoPhoto: async (cvId, formData) => {
    const response = await api.patch(
      `/cvs/${cvId}/personal-info/`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  // ==================== PROFILE SECTION ====================
  /**
   * Get profile section for CV
   */
  getProfile: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/profile/`);
    return response.data;
  },

  /**
   * Update profile section for CV (including heading and entries_order)
   */
  updateProfile: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/profile/`, data);
    return response.data;
  },

  // ==================== EDUCATION SECTION ====================
  /**
   * Get education section for CV
   */
  getEducation: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/education/`);
    return response.data;
  },

  /**
   * Update education section for CV
   */
  updateEducation: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/education/`, data);
    return response.data;
  },

  // ==================== EXPERIENCE SECTION ====================
  /**
   * Get experience section for CV
   */
  getExperience: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/experience/`);
    return response.data;
  },

  /**
   * Update experience section for CV
   */
  updateExperience: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/experience/`, data);
    return response.data;
  },

  // ==================== SKILLS SECTION ====================
  /**
   * Get skills section for CV
   */
  getSkills: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/skills/`);
    return response.data;
  },

  /**
   * Update skills section for CV
   */
  updateSkills: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/skills/`, data);
    return response.data;
  },

  // ==================== PROJECTS SECTION ====================
  /**
   * Get projects section for CV
   */
  getProjects: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/projects/`);
    return response.data;
  },

  /**
   * Update projects section for CV
   */
  updateProjects: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/projects/`, data);
    return response.data;
  },

  // ==================== CERTIFICATES SECTION ====================
  /**
   * Get certificates section for CV
   */
  getCertificates: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/certificates/`);
    return response.data;
  },

  /**
   * Update certificates section for CV
   */
  updateCertificates: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/certificates/`, data);
    return response.data;
  },

  // ==================== INTERESTS SECTION ====================
  /**
   * Get interests section for CV
   */
  getInterests: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/interests/`);
    return response.data;
  },

  /**
   * Update interests section for CV
   */
  updateInterests: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/interests/`, data);
    return response.data;
  },

  // ==================== LANGUAGES SECTION ====================
  /**
   * Get languages section for CV
   */
  getLanguages: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/languages/`);
    return response.data;
  },

  

  /**
   * Update languages section for CV
   */
  updateLanguages: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/languages/`, data);
    return response.data;
  },
};


// ==================== LEGACY RESUME API ====================
export const resumeAPI = {
  getAll: () => cvAPI.list(),
  get: (id) => cvAPI.get(id),
  getById: (id) => cvAPI.get(id),
  create: (data) => cvAPI.create(data),
  update: (id, data) => cvAPI.update(id, data),
  delete: (id) => cvAPI.delete(id),
  download: (id) => cvAPI.download(id),
  
  import: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/resumes/import/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};


// ==================== PROFILE ENTRIES API ====================
export const profileAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/profile-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/profile-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/profile-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/profile-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== EDUCATION ENTRIES API ====================
export const educationAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/education-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/education-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/education-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/education-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== EXPERIENCE ENTRIES API ====================
export const experienceAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/experience-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/experience-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/experience-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/experience-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== SKILL ENTRIES API ====================
export const skillAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/skill-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/skill-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/skill-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/skill-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== PROJECT ENTRIES API ====================
export const projectAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/project-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/project-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/project-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/project-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== CERTIFICATE ENTRIES API ====================
export const certificateAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/certificate-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/certificate-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/certificate-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/certificate-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== INTEREST ENTRIES API ====================
export const interestAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/interest-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/interest-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/interest-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/interest-entries/${entryId}/`);
    return response.data;
  },
};


// ==================== LANGUAGE ENTRIES API ====================
export const languageAPI = {
  list: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/language-entries/`);
    return response.data;
  },
  
  create: async (cvId, data) => {
    const response = await api.post(`/cvs/${cvId}/language-entries/`, data);
    return response.data;
  },
  
  update: async (cvId, entryId, data) => {
    const response = await api.patch(`/cvs/${cvId}/language-entries/${entryId}/`, data);
    return response.data;
  },
  
  delete: async (cvId, entryId) => {
    const response = await api.delete(`/cvs/${cvId}/language-entries/${entryId}/`);
    return response.data;
  },
};


export default api;