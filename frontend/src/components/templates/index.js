// src/components/templates/index.js
export { default as AtlanticBlueTemplate } from './AtlanticBlueTemplate';

// Export template configurations
export const templateConfigs = {
  'atlantic-blue': {
    name: 'Atlantic Blue',
    description: 'Professional and modern with blue sidebar',
    color: '#1e3a5f',
    component: 'AtlanticBlueTemplate'
  },
  'executive': {
    name: 'Executive',
    description: 'Clean and minimal design',
    color: '#2c3e50',
    component: null // Coming soon
  },
  'modern': {
    name: 'Modern',
    description: 'Contemporary design',
    color: '#34495e',
    component: null // Coming soon
  },
  'minimalist': {
    name: 'Minimalist',
    description: 'Simple and elegant',
    color: '#ecf0f1',
    component: null // Coming soon
  },
  'creative': {
    name: 'Creative',
    description: 'Bold and unique',
    color: '#e74c3c',
    component: null // Coming soon
  },
  'professional': {
    name: 'Professional',
    description: 'Classic and refined',
    color: '#16a085',
    component: null // Coming soon
  }
};

export default {
  AtlanticBlueTemplate: () => import('./AtlanticBlueTemplate')
};