// src/components/TemplatePreviewCard.js
import React from 'react';
import { Check } from 'lucide-react';

const TemplatePreviewCard = ({ template, isSelected, onClick }) => {
  // Real preview based on template type
  const renderTemplatePreview = () => {
    if (template.id === 'atlantic-blue') {
      return (
        <div className="aspect-[3/4] p-4 flex gap-2" style={{ backgroundColor: template.color }}>
          {/* Left sidebar simulation */}
          <div className="w-[35%] flex flex-col gap-1">
            <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2"></div>
            <div className="h-1 bg-white/30 rounded mb-2"></div>
            <div className="h-1 bg-white/20 rounded w-3/4"></div>
            <div className="h-1 bg-white/20 rounded w-1/2 mb-2"></div>
            <div className="h-1 bg-white/30 rounded mb-1"></div>
            <div className="space-y-1 mt-2">
              <div className="h-1 bg-white/20 rounded"></div>
              <div className="h-1 bg-white/20 rounded w-4/5"></div>
              <div className="h-1 bg-white/20 rounded w-3/5"></div>
            </div>
          </div>
          {/* Right content simulation */}
          <div className="w-[65%] bg-white rounded-sm p-2">
            <div className="h-2 bg-gray-800 rounded w-3/4 mb-1"></div>
            <div className="h-1 bg-gray-400 rounded w-1/2 mb-3"></div>
            <div className="space-y-2">
              <div className="h-1 bg-gray-300 rounded"></div>
              <div className="h-1 bg-gray-300 rounded w-5/6"></div>
              <div className="h-1 bg-gray-300 rounded w-4/5"></div>
            </div>
          </div>
        </div>
      );
    }
    
    // Default preview for other templates
    return (
      <div className="aspect-[3/4] p-6 flex flex-col gap-2" style={{ backgroundColor: template.color }}>
        <div className="h-3 bg-white/30 rounded"></div>
        <div className="h-2 bg-white/20 rounded w-3/4"></div>
        <div className="h-2 bg-white/20 rounded w-1/2"></div>
        <div className="flex-1 bg-white/10 rounded mt-2"></div>
        <div className="h-16 bg-white/10 rounded"></div>
      </div>
    );
  };

  return (
    <button
      onClick={onClick}
      className={`group relative rounded-2xl border-2 cursor-pointer transition-all overflow-hidden ${
        isSelected
          ? 'border-pink-500 shadow-lg shadow-pink-500/20 scale-105'
          : 'border-gray-200 hover:border-pink-300 hover:shadow-md'
      }`}
    >
      {/* Template Preview */}
      {renderTemplatePreview()}
      
      {/* Template Info */}
      <div className="p-4 bg-white">
        <h4 className="font-bold text-gray-800 text-sm">{template.name}</h4>
        <p className="text-xs text-gray-500 mt-1">{template.description}</p>
      </div>

      {/* Selected Badge */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
          <Check size={18} className="text-white" />
        </div>
      )}
      
      {/* Coming Soon Badge */}
      {template.id !== 'atlantic-blue' && (
        <div className="absolute top-3 left-3 px-2 py-1 bg-gray-900/80 rounded-md text-xs text-white">
          Coming Soon
        </div>
      )}
    </button>
  );
};

export default TemplatePreviewCard;