// src/components/TemplatePreviewCard.js - COMPLETE UPDATED
import React from 'react';
import { Check } from 'lucide-react';

const TemplatePreviewCard = ({ template, isSelected, onClick }) => {
  // Check if template is available
  const isAvailable =
    template.id === 'classic' ||
    template.id === 'atlantic-blue' ||
    template.id === 'powder-blush' ||
    template.id === 'cyan-gray' ||
    template.id === 'flower' ||
    template.id === 'cobalt-edge';

  const renderTemplatePreview = () => {
    // CLASSIC TEMPLATE
    if (template.id === 'classic') {
      return (
        <div className="aspect-[3/4] p-6 bg-white border-2 border-gray-200">
          <div className="h-full flex flex-col">
            <div className="text-center mb-4 pb-3 border-b border-gray-300">
              <div className="h-3 bg-gray-800 rounded w-3/4 mx-auto mb-2"></div>
              <div className="h-2 bg-gray-400 rounded w-1/2 mx-auto"></div>
            </div>
            <div className="space-y-3 flex-1">
              <div className="h-2 bg-gray-800 rounded w-1/3 border-b-2 border-gray-800 pb-2"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-300 rounded w-5/6"></div>
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
              </div>
              <div className="h-2 bg-gray-800 rounded w-2/5 border-b-2 border-gray-800 pb-2 mt-4"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // ATLANTIC BLUE TEMPLATE
    if (template.id === 'atlantic-blue') {
      return (
        <div className="aspect-[3/4] p-4 flex gap-2" style={{ backgroundColor: template.color }}>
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

    // POWDER BLUSH TEMPLATE
    if (template.id === 'powder-blush') {
      return (
        <div className="aspect-[3/4] p-2 bg-white" style={{ border: `6px solid ${template.color}` }}>
          <div className="h-full flex flex-col">
            <div className="flex items-start gap-2 mb-2 pb-2 border-b border-gray-200">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="flex-1">
                <div className="h-2 bg-gray-800 rounded w-3/4 mb-1"></div>
                <div className="h-1 bg-gray-400 rounded w-1/2"></div>
              </div>
            </div>
            <div className="flex gap-2 flex-1">
              <div className="w-[65%] space-y-2">
                <div className="h-1 bg-gray-800 rounded w-2/3 mb-1"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-gray-300 rounded"></div>
                  <div className="h-1 bg-gray-300 rounded w-5/6"></div>
                  <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                </div>
                <div className="h-1 bg-gray-800 rounded w-2/3 mt-2"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-gray-300 rounded"></div>
                  <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                </div>
              </div>
              <div className="w-[35%] space-y-2">
                <div className="h-1 bg-gray-800 rounded w-full mb-1"></div>
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                <div className="h-1 bg-gray-300 rounded w-3/5"></div>
                <div className="h-1 bg-gray-800 rounded w-full mt-2"></div>
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                <div className="h-1 bg-gray-300 rounded w-3/5"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // CYAN GRAY TEMPLATE
    if (template.id === 'cyan-gray') {
      return (
        <div className="aspect-[3/4] p-1 bg-white" style={{ border: `8px solid ${template.color}` }}>
          <div className="h-full flex flex-col p-2">
            <div className="flex items-start gap-2 mb-2 pb-2 border-b border-gray-300">
              <div className="w-8 h-8 bg-gray-900 flex justify-center items-center">
                <div className="w-6 h-6 grid grid-cols-3 gap-[1px]">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-white" style={{ opacity: Math.random() > 0.3 ? 0.8 : 0 }}></div>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <div className="h-2 bg-gray-800 rounded w-3/4 mb-1"></div>
                <div className="h-1 bg-gray-500 rounded w-1/2"></div>
              </div>
            </div>
            <div className="flex gap-2 flex-1">
              <div className="w-[65%] space-y-2">
                <div className="h-1 bg-gray-800 rounded w-2/3 mb-1 border-b border-gray-300 pb-1"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-gray-400 rounded"></div>
                  <div className="h-1 bg-gray-400 rounded w-5/6"></div>
                  <div className="h-1 bg-gray-400 rounded w-4/5"></div>
                </div>
                <div className="h-1 bg-gray-800 rounded w-2/3 mt-2 border-b border-gray-300 pb-1"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-gray-400 rounded"></div>
                  <div className="h-1 bg-gray-400 rounded w-4/5"></div>
                </div>
              </div>
              <div className="w-[35%] space-y-2">
                <div className="h-1 bg-gray-800 rounded w-full mb-1 border-b border-gray-300 pb-1"></div>
                <div className="h-1 bg-gray-400 rounded w-4/5"></div>
                <div className="h-1 bg-gray-400 rounded w-3/5"></div>
                <div className="h-1 bg-gray-800 rounded w-full mt-2 border-b border-gray-300 pb-1"></div>
                <div className="h-1 bg-gray-400 rounded w-4/5"></div>
                <div className="h-1 bg-gray-400 rounded w-3/5"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // COBALT EDGE TEMPLATE - UPDATED
    if (template.id === 'cobalt-edge') {
      return (
        <div className="aspect-[3/4] bg-white">
          {/* Blue header at top with photo and contact */}
          <div className="bg-[#0f4c75] p-4 flex items-start justify-between gap-3">
            {/* Left: Name and contact info */}
            <div className="flex-1 min-w-0">
              <div className="h-2 bg-blue-100 rounded w-3/4 mb-1"></div>
              <div className="h-1 bg-blue-200 rounded w-1/2 mb-3"></div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                <div className="h-1 bg-blue-200 rounded w-full"></div>
                <div className="h-1 bg-blue-200 rounded w-full"></div>
                <div className="h-1 bg-blue-200 rounded w-4/5"></div>
                <div className="h-1 bg-blue-200 rounded w-4/5"></div>
              </div>
            </div>
            {/* Right: Photo */}
            <div className="w-10 h-10 bg-blue-100 rounded-full border-2 border-blue-200 flex-shrink-0"></div>
          </div>
          
          {/* White content area */}
          <div className="p-4 space-y-3">
            {/* Profile/First section */}
            <div>
              <div className="h-1 bg-[#0f4c75] rounded w-1/4 border-b-2 border-[#0f4c75] pb-1 mb-2"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-300 rounded w-5/6"></div>
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
              </div>
            </div>
            
            {/* Experience section */}
            <div>
              <div className="h-1 bg-[#0f4c75] rounded w-2/5 border-b-2 border-[#0f4c75] pb-1 mb-2"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                <div className="h-1 bg-gray-300 rounded w-3/4"></div>
              </div>
            </div>
            
            {/* Education section */}
            <div>
              <div className="h-1 bg-[#0f4c75] rounded w-1/3 border-b-2 border-[#0f4c75] pb-1 mb-2"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-300 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // FLOWER TEMPLATE
    if (template.id === 'flower') {
  return (
    <div className="aspect-[3/4] p-3 bg-gradient-to-br from-green-50 via-green-100 to-green-200 relative overflow-hidden">
      {/* Floral background decoration - leaves pattern on corners and edges */}
      <div className="absolute -top-8 -right-8 w-32 h-32 opacity-30 rotate-12">
        <div className="absolute top-0 right-0 w-20 h-4 bg-green-600 rounded-full transform skew-y-12"></div>
        <div className="absolute top-4 right-2 w-16 h-3 bg-green-700 rounded-full transform -skew-y-6"></div>
        <div className="absolute top-8 right-4 w-18 h-4 bg-green-600 rounded-full transform skew-y-12"></div>
      </div>
      <div className="absolute -bottom-6 -left-6 w-28 h-28 opacity-25 -rotate-45">
        <div className="absolute bottom-0 left-0 w-16 h-3 bg-green-600 rounded-full transform skew-y-12"></div>
        <div className="absolute bottom-4 left-2 w-14 h-4 bg-green-700 rounded-full transform -skew-y-6"></div>
      </div>
      <div className="absolute top-1/2 -right-4 w-20 h-20 opacity-20 rotate-90">
        <div className="absolute top-0 right-0 w-12 h-3 bg-green-600 rounded-full transform skew-y-12"></div>
      </div>
      <div className="absolute top-1/4 -left-4 w-16 h-16 opacity-20 -rotate-12">
        <div className="absolute top-0 left-0 w-10 h-3 bg-green-600 rounded-full transform skew-y-12"></div>
      </div>
      
      {/* Content box */}
      <div className="h-full bg-white p-3 relative z-10 shadow-md">
        {/* Header with photo */}
        <div className="flex items-start gap-2 mb-2">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
          <div className="flex-1">
            <div className="h-2 bg-green-600 rounded w-full mb-1"></div>
            <div className="h-1 bg-gray-400 rounded w-3/4 mb-1"></div>
            <div className="grid grid-cols-2 gap-x-1 gap-y-0.5">
              <div className="h-0.5 bg-gray-300 rounded"></div>
              <div className="h-0.5 bg-gray-300 rounded"></div>
              <div className="h-0.5 bg-gray-300 rounded"></div>
              <div className="h-0.5 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
        
        {/* Section with centered icon and title */}
        <div className="mb-2">
          <div className="flex items-center justify-center gap-1 mb-1 pb-1 border-b-2 border-green-600">
            <div className="w-2 h-2 bg-green-600 rounded-sm flex items-center justify-center">
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
            <div className="h-1 bg-green-600 rounded w-1/4"></div>
          </div>
          <div className="space-y-0.5">
            <div className="h-0.5 bg-gray-300 rounded"></div>
            <div className="h-0.5 bg-gray-300 rounded w-5/6"></div>
          </div>
        </div>
        
        {/* Another section */}
        <div className="mb-2">
          <div className="flex items-center justify-center gap-1 mb-1 pb-1 border-b-2 border-green-600">
            <div className="w-2 h-2 bg-green-600 rounded-sm flex items-center justify-center">
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
            <div className="h-1 bg-green-600 rounded w-2/5"></div>
          </div>
          <div className="space-y-0.5">
            <div className="h-0.5 bg-gray-300 rounded"></div>
            <div className="h-0.5 bg-gray-300 rounded w-4/5"></div>
          </div>
        </div>
        
        {/* Bottom two columns (Skills & Languages) */}
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 mb-1 pb-0.5 border-b-2 border-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-sm flex items-center justify-center">
                <div className="w-0.5 h-0.5 bg-white rounded-full"></div>
              </div>
              <div className="h-0.5 bg-green-600 rounded w-2/3"></div>
            </div>
            <div className="h-0.5 bg-gray-300 rounded"></div>
            <div className="h-0.5 bg-gray-300 rounded w-3/4"></div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 mb-1 pb-0.5 border-b-2 border-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-sm flex items-center justify-center">
                <div className="w-0.5 h-0.5 bg-white rounded-full"></div>
              </div>
              <div className="h-0.5 bg-green-600 rounded w-2/3"></div>
            </div>
            <div className="h-0.5 bg-gray-300 rounded"></div>
            <div className="h-0.5 bg-gray-300 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

    // DEFAULT PREVIEW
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
      disabled={!isAvailable}
      className={`group relative rounded-2xl border-2 transition-all overflow-hidden ${
        !isAvailable
          ? "opacity-50 cursor-not-allowed border-gray-200"
          : isSelected
          ? "border-pink-500 shadow-lg shadow-pink-500/20 scale-105 cursor-pointer"
          : "border-gray-200 hover:border-pink-300 hover:shadow-md cursor-pointer"
      }`}
    >
      {renderTemplatePreview()}

      <div className="p-4 bg-white">
        <h4 className="font-bold text-gray-800 text-sm">{template.name}</h4>
        <p className="text-xs text-gray-500 mt-1">{template.description}</p>
      </div>

      {isSelected && (
        <div className="absolute top-3 right-3 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center shadow-lg z-10">
          <Check size={18} className="text-white" />
        </div>
      )}

      {!isAvailable && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-10">
          <div className="px-4 py-2 bg-white/90 rounded-lg text-sm font-semibold text-gray-700">
            Coming Soon
          </div>
        </div>
      )}
    </button>
  );
};

export default TemplatePreviewCard;