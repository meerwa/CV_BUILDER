import React from 'react';
import { X, Check } from 'lucide-react';

const TemplateSelectionModal = ({ isOpen, onClose, onSelectTemplate, isCreating }) => {
  if (!isOpen) return null;

  const templates = [
    {
      id: 'atlantic-blue',
      name: 'Atlantic Blue',
      description: 'Professional sidebar layout with dark blue accent',
      preview: (
        <div className="aspect-[3/4] p-4 flex gap-2 bg-[#1e3a5f]">
          <div className="w-[35%] flex flex-col gap-1">
            <div className="w-10 h-10 bg-white/30 rounded-full mx-auto mb-2"></div>
            <div className="h-1 bg-white/30 rounded mb-2"></div>
            <div className="h-1 bg-white/20 rounded w-3/4"></div>
            <div className="h-1 bg-white/20 rounded w-1/2 mb-2"></div>
            <div className="h-1 bg-white/30 rounded mb-1"></div>
            <div className="space-y-1 mt-2">
              <div className="h-1 bg-white/20 rounded"></div>
              <div className="h-1 bg-white/20 rounded w-4/5"></div>
            </div>
          </div>
          <div className="w-[65%] bg-white rounded-sm p-2">
            <div className="h-2 bg-gray-800 rounded w-3/4 mb-1"></div>
            <div className="h-1 bg-gray-400 rounded w-1/2 mb-2"></div>
            <div className="space-y-1">
              <div className="h-1 bg-gray-300 rounded"></div>
              <div className="h-1 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'botanical',
      name: 'Botanical',
      description: 'Nature-inspired design with earthy tones',
      preview: (
        <div className="aspect-[3/4] p-4 bg-[#f5f3ed]">
          <div className="flex gap-2 mb-2">
            <div className="w-10 h-10 bg-[#8fa890] rounded-full"></div>
            <div className="flex-1">
              <div className="h-2 bg-[#3d4f3d] rounded w-3/4 mb-1"></div>
              <div className="h-1 bg-[#5a6d5a] rounded w-1/2"></div>
            </div>
          </div>
          <div className="border-t border-b border-[#4a5f4f] py-1 my-2">
            <div className="h-1 bg-[#3d4f3d] rounded w-1/3 mx-auto"></div>
          </div>
          <div className="space-y-1">
            <div className="h-1 bg-[#3d4f3d]/40 rounded"></div>
            <div className="h-1 bg-[#3d4f3d]/40 rounded w-5/6"></div>
          </div>
        </div>
      )
    },
    {
      id: 'cobalt-professional',
      name: 'Cobalt Professional',
      description: 'Modern header design with cobalt blue',
      preview: (
        <div className="aspect-[3/4] flex flex-col">
          <div className="p-3 flex justify-between bg-[#1a4d6d]">
            <div className="flex-1">
              <div className="h-2 bg-white rounded w-3/4 mb-1"></div>
              <div className="h-1 bg-white/70 rounded w-1/2"></div>
            </div>
            <div className="w-10 h-10 bg-white/20 rounded-full"></div>
          </div>
          <div className="flex-1 p-3 bg-white space-y-2">
            <div className="border-b-2 border-[#1a4d6d] pb-1">
              <div className="h-1 bg-[#1a4d6d] rounded w-1/3"></div>
            </div>
            <div className="space-y-1">
              <div className="h-1 bg-gray-300 rounded"></div>
              <div className="h-1 bg-gray-300 rounded w-4/5"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'modern-minimal',
      name: 'Modern Minimal',
      description: 'Clean and contemporary design',
      preview: (
        <div className="aspect-[3/4] flex flex-col bg-white">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-3 flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-full"></div>
            <div className="flex-1">
              <div className="h-2 bg-white rounded w-3/4 mb-1"></div>
              <div className="h-1 bg-white/70 rounded w-1/2"></div>
            </div>
          </div>
          <div className="flex-1 p-3 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-600 rounded"></div>
              <div className="h-1.5 bg-gray-800 rounded w-1/4"></div>
            </div>
            <div className="space-y-1">
              <div className="h-1 bg-gray-300 rounded"></div>
              <div className="h-1 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'elegant-professional',
      name: 'Elegant Professional',
      description: 'Sophisticated dark header design',
      preview: (
        <div className="aspect-[3/4] flex flex-col bg-white">
          <div className="bg-gray-900 p-3 text-center">
            <div className="w-10 h-10 bg-white/20 rounded-full mx-auto mb-1"></div>
            <div className="h-2 bg-white rounded w-1/2 mx-auto mb-1"></div>
            <div className="h-1 bg-white/70 rounded w-1/3 mx-auto"></div>
          </div>
          <div className="bg-gray-100 p-2 border-b border-gray-300">
            <div className="flex justify-center gap-2">
              <div className="h-1 bg-gray-600 rounded w-16"></div>
              <div className="h-1 bg-gray-600 rounded w-16"></div>
            </div>
          </div>
          <div className="flex-1 p-3 space-y-1">
            <div className="h-1 bg-gray-300 rounded"></div>
            <div className="h-1 bg-gray-300 rounded w-5/6"></div>
          </div>
        </div>
      )
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional and timeless layout',
      preview: (
        <div className="aspect-[3/4] p-4 bg-white">
          <div className="text-center border-b border-gray-300 pb-2 mb-2">
            <div className="h-2 bg-gray-800 rounded w-1/2 mx-auto mb-1"></div>
            <div className="h-1 bg-gray-500 rounded w-1/3 mx-auto"></div>
          </div>
          <div className="space-y-2">
            <div className="h-1 bg-gray-800 rounded w-1/4 mb-1"></div>
            <div className="space-y-1">
              <div className="h-1 bg-gray-300 rounded"></div>
              <div className="h-1 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[100]" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Choose a Template</h2>
              <p className="text-gray-500 mt-1">Select a design to start your resume</p>
            </div>
            <button
              className="w-12 h-12 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
              onClick={onClose}
              disabled={isCreating}
            >
              <X size={24} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <button
                key={template.id}
                className="group relative bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:border-pink-400 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => onSelectTemplate(template)}
                disabled={isCreating}
              >
                {/* Preview */}
                <div className="relative">
                  {template.preview}
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                    <div className="bg-white px-6 py-2 rounded-full font-semibold text-gray-800 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      Select Template
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-gray-800 mb-1">{template.name}</h3>
                  <p className="text-sm text-gray-500">{template.description}</p>
                </div>

                {/* Selected indicator */}
                {isCreating && (
                  <div className="absolute inset-0 bg-pink-500/10 flex items-center justify-center">
                    <div className="bg-pink-500 text-white p-3 rounded-full shadow-lg">
                      <Check size={24} />
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isCreating && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-700 font-semibold text-lg">Creating your resume...</p>
              <p className="text-gray-500 text-sm mt-2">This will only take a moment</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateSelectionModal;