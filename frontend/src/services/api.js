// src/services/api.js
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

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        
        if (refreshToken) {
          // Try to refresh token
          const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
            refresh: refreshToken
          });

          const { access } = response.data;
          localStorage.setItem('access_token', access);

          // Retry original request
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, logout user
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // If refresh also failed or other error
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
  /**
   * Login user
   * @param {string} email - Email or username
   * @param {string} password - Password
   * @returns {Promise} Response with tokens
   */
  login: async (email, password) => {
    const response = await api.post('/login/', { 
      username: email, // Backend accepts both username and email
      password 
    });
    return response.data;
  },

  /**
   * Register new user
   * @param {string} username - Username
   * @param {string} email - Email
   * @param {string} password - Password
   * @returns {Promise} Response with tokens
   */
  signup: async (username, email, password) => {
    const response = await api.post('/signup/', { 
      username, 
      email, 
      password 
    });
    return response.data;
  },

  /**
   * Google OAuth login
  /**
   * Google OAuth login
   * @param {string} token - Google token
   * @returns {Promise} Response with tokens
   */
  googleLogin: async (token) => {
    try {
      const response = await api.post('/auth/google/', { token });
      // ✅ Response data is directly in response.data
      return response.data;
    } catch (error) {
      // ✅ Better error handling
      console.error('Google Login Error:', error.response?.data || error.message);
      throw error;
    }
  },


  /**
   * Get current user info
   * @returns {Promise} User data
   */
  getUser: async () => {
    const response = await api.get('/user/');
    return response.data;
  },
};


// ==================== CV/RESUME API ====================
export const cvAPI = {
  /**
   * Get all CVs for current user
   * @returns {Promise<Array>} List of CVs
   */
  list: async () => {
    const response = await api.get('/cvs/');
    return response.data;
  },

  /**
   * Get CV by ID with all details
   * @param {number} id - CV ID
   * @returns {Promise<Object>} CV details
   */
  get: async (id) => {
    const response = await api.get(`/cvs/${id}/`);
    return response.data;
  },

  /**
   * Create new CV
   * @param {Object} data - CV data {title, template}
   * @returns {Promise<Object>} Created CV
   */
  create: async (data) => {
    const response = await api.post('/cvs/', data);
    return response.data;
  },

  /**
   * Update CV
   * @param {number} id - CV ID
   * @param {Object} data - CV data to update
   * @returns {Promise<Object>} Updated CV
   */
  update: async (id, data) => {
    const response = await api.patch(`/cvs/${id}/`, data);
    return response.data;
  },

  /**
   * Delete CV
   * @param {number} id - CV ID
   * @returns {Promise} Response
   */
  delete: async (id) => {
    const response = await api.delete(`/cvs/${id}/`);
    return response.data;
  },

  /**
   * Download CV as PDF
   * @param {number} id - CV ID
   * @returns {Promise<Blob>} PDF blob
   */
  download: async (id) => {
    const response = await api.get(`/cvs/${id}/download/`, {
      responseType: 'blob',
    });
    return response.data;
  },
 /**
   * Update visible sections for CV
   * @param {number} id - CV ID
   * @param {Array} visibleSections - Array of section IDs
   * @returns {Promise<Object>} Updated CV
   */
  updateVisibleSections: async (id, visibleSections) => {
    const response = await api.patch(`/cvs/${id}/`, {
      visible_sections: visibleSections
    });
    return response.data;
  },
  /**
   * Get personal info for CV
   * @param {number} cvId - CV ID
   * @returns {Promise<Object>} Personal info
   */
  getPersonalInfo: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/personal_info/`);
    return response.data;
  },

  /**
   * Update personal info for CV (JSON data - infos sans photo)
   * @param {number} cvId - CV ID
   * @param {Object} data - Personal info data
   * @returns {Promise<Object>} Updated personal info
   */
  updatePersonalInfo: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/personal_info/`, data);
    return response.data;
  },

  /**
   * Update personal info photo for CV (FormData - photo upload)
   * @param {number} cvId - CV ID
   * @param {FormData} formData - FormData with photo file
   * @returns {Promise<Object>} Updated personal info
   */
  updatePersonalInfoPhoto: async (cvId, formData) => {
    const response = await api.patch(
      `/cvs/${cvId}/personal_info/`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  /**
   * Get profile section for CV
   * @param {number} cvId - CV ID
   * @returns {Promise<Object>} Profile section
   */
  getProfile: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/profile/`);
    return response.data;
  },

  /**
   * Update profile section for CV
   * @param {number} cvId - CV ID
   * @param {Object} data - Profile section data
   * @returns {Promise<Object>} Updated profile section
   */
  updateProfile: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/profile/`, data);
    return response.data;
  },

  /**
   * Get education section for CV
   * @param {number} cvId - CV ID
   * @returns {Promise<Object>} Education section
   */
  getEducation: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/education/`);
    return response.data;
  },

  /**
   * Update education section for CV
   * @param {number} cvId - CV ID
   * @param {Object} data - Education section data
   * @returns {Promise<Object>} Updated education section
   */
  updateEducation: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/education/`, data);
    return response.data;
  },

  /**
 * Update experience section for CV
 * @param {number} cvId - CV ID
 * @param {Object} data - Experience section data
 * @returns {Promise<Object>} Updated experience section
 */
updateExperience: async (cvId, data) => {
  const response = await api.patch(`/cvs/${cvId}/experience/`, data);
  return response.data;
},

/**
 * Get skills section for CV
 * @param {number} cvId - CV ID
 * @returns {Promise<Object>} Skills section
 */
getSkills: async (cvId) => {
  const response = await api.get(`/cvs/${cvId}/skills/`);
  return response.data;
},

/**
 * Update skills section for CV
 * @param {number} cvId - CV ID
 * @param {Object} data - Skills section data
 * @returns {Promise<Object>} Updated skills section
 */
updateSkills: async (cvId, data) => {
  const response = await api.patch(`/cvs/${cvId}/skills/`, data);
  return response.data;
},

/**
 * Get projects section for CV
 * @param {number} cvId - CV ID
 * @returns {Promise<Object>} Projects section
 */
getProjects: async (cvId) => {
  const response = await api.get(`/cvs/${cvId}/projects/`);
  return response.data;
},

/**
 * Update projects section for CV
 * @param {number} cvId - CV ID
 * @param {Object} data - Projects section data
 * @returns {Promise<Object>} Updated projects section
 */
updateProjects: async (cvId, data) => {
  const response = await api.patch(`/cvs/${cvId}/projects/`, data);
  return response.data;
},

/**
 * Get certificates section for CV
 * @param {number} cvId - CV ID
 * @returns {Promise<Object>} Certificates section
 */
getCertificates: async (cvId) => {
  const response = await api.get(`/cvs/${cvId}/certificates/`);
  return response.data;
},

/**
 * Update certificates section for CV
 * @param {number} cvId - CV ID
 * @param {Object} data - Certificates section data
 * @returns {Promise<Object>} Updated certificates section
 */
updateCertificates: async (cvId, data) => {
  const response = await api.patch(`/cvs/${cvId}/certificates/`, data);
  return response.data;
},

/**
 * Get interests section for CV
 * @param {number} cvId - CV ID
 * @returns {Promise<Object>} Interests section
 */
getInterests: async (cvId) => {
  const response = await api.get(`/cvs/${cvId}/interests/`);
  return response.data;
},

/**
 * Update interests section for CV
 * @param {number} cvId - CV ID
 * @param {Object} data - Interests section data
 * @returns {Promise<Object>} Updated interests section
 */
updateInterests: async (cvId, data) => {
  const response = await api.patch(`/cvs/${cvId}/interests/`, data);
  return response.data;
},

/**
 * Get languages section for CV
 * @param {number} cvId - CV ID
 * @returns {Promise<Object>} Languages section
 */
getLanguages: async (cvId) => {
  const response = await api.get(`/cvs/${cvId}/languages/`);
  return response.data;
},

/**
 * Update languages section for CV
 * @param {number} cvId - CV ID
 * @param {Object} data - Languages section data
 * @returns {Promise<Object>} Updated languages section
 */
updateLanguages: async (cvId, data) => {
  const response = await api.patch(`/cvs/${cvId}/languages/`, data);
  return response.data;
},

  /**
   * Get experience section for CV
   * @param {number} cvId - CV ID
   * @returns {Promise<Object>} Experience section
   */
  getExperience: async (cvId) => {
    const response = await api.get(`/cvs/${cvId}/experience/`);
    return response.data;
  },

  /**
   * Update experience section for CV
   * @param {number} cvId - CV ID
   * @param {Object} data - Experience section data
   * @returns {Promise<Object>} Updated experience section
   */
  updateExperience: async (cvId, data) => {
    const response = await api.patch(`/cvs/${cvId}/experience/`, data);
    return response.data;
  },
};


// ==================== LEGACY RESUME API (for compatibility) ====================
export const resumeAPI = {
  getAll: () => cvAPI.list(),
  get: (id) => cvAPI.get(id),
  getById: (id) => cvAPI.get(id),
  create: (data) => cvAPI.create(data),
  update: (id, data) => cvAPI.update(id, data),
  delete: (id) => cvAPI.delete(id),
  download: (id) => cvAPI.download(id),
  
  /**
   * Import resume from file (placeholder)
   * @param {File} file - File to import
   * @returns {Promise<Object>} Imported resume
   */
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