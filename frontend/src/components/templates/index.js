export { default as AtlanticBlueTemplate } from './AtlanticBlueTemplate';
export { default as PowderBlushTemplate } from './PowderBlushTemplate';
export { default as CyanGrayTemplate } from './CyanGrayTemplate';
export { default as ClassicTemplate } from './ClassicTemplate';
export { default as CobaltedgeTemplate } from './CobaltEdgeTemplate';
export { default as FlowerTemplate } from './FlowerTemplate';

// Export template configurations
export const templateConfigs = {
  'classic': {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional centered layout with serif fonts',
    color: '#374151',
    thumbnail: '/templates/classic.png',
    component: 'ClassicTemplate'
  },
  'atlantic-blue': {
    id: 'atlantic-blue',
    name: 'Atlantic Blue',
    description: 'Professional and modern with blue sidebar',
    color: '#1e3a5f',
    thumbnail: '/templates/atlantic-blue.png',
    component: 'AtlanticBlueTemplate'
  },
  'powder-blush': {
    id: 'powder-blush',
    name: 'Powder Blush',
    description: 'Elegant design with pink border',
    color: '#e8b4bc',
    thumbnail: '/templates/powder-blush.png',
    component: 'PowderBlushTemplate'
  },
  'cyan-gray': {
    id: 'cyan-gray',
    name: 'Cyan Gray',
    description: 'Modern professional with cyan border and QR code',
    color: '#4a9fa5',
    thumbnail: '/templates/cyan-gray.png',
    component: 'CyanGrayTemplate'
  },
   'cobalt-edge': {
    id: 'cobalt-edge',
    name: 'Cobalt Edge',
    description: 'Bold with cobalt blue sidebar',
    color: '#1e3a8a',
    thumbnail: '/templates/cobalt-edge.png',
    component: 'CobaltEdgeTemplate'
  },
  'flower': {
    id: 'flower',
    name: 'Flower',
    description: 'Fresh design with floral accents',
    color: '#16a34a',
    thumbnail: '/templates/flower.png',
    component: 'FlowerTemplate'
  }
};
