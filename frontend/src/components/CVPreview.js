// CVPreview.js - COMPLETE CODE WITH PRINT SUPPORT
import React, { useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import AtlanticBlueTemplate from './templates/AtlanticBlueTemplate';
import PowderBlushTemplate from './templates/PowderBlushTemplate';
import CyanGrayTemplate from './templates/CyanGrayTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import CobaltEdgeTemplate from './templates/CobaltEdgeTemplate';
import FlowerTemplate from './templates/FlowerTemplate';

function CVPreview({ 
  personalData,
  fieldsOrder,
  profileData,
  educationData,
  experienceData,
  skillsData,
  projectsData,
  certificatesData,
  interestsData,
  languagesData,
  template = 'atlantic-blue',
  customizeSettings = {
    typography: {
      body_font: 'source-sans-pro',
      heading_font: 'source-sans-pro',
      body_size: 11,
      heading_size: 16,
      line_height: 1.5
    },
    colors: {
      primary: '#1e3a5f',
      secondary: '#ffffff',
      text: '#333333',
      accent: '#ff69b4'
    },
    layout: {
      columns: 'two',
      sidebar_width: '35'
    }
  },
  cvId
}) {
  console.log('🔍 CVPreview - customizeSettings:', customizeSettings);
  
  const [zoom, setZoom] = useState(50); // Default 50% to fit viewport

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 10, 150));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 10, 30));
  };

  const handleFitToWidth = () => {
    setZoom(50);
  };

  const renderTemplate = () => {
    const templateProps = {
      personalData,
      fieldsOrder,
      profileData,
      educationData,
      experienceData,
      skillsData,
      projectsData,
      certificatesData,
      interestsData,
      languagesData,
      customizeSettings
    };

    switch (template) {
      case 'atlantic-blue':
        return <AtlanticBlueTemplate {...templateProps} />;
      
      case 'powder-blush':
        return <PowderBlushTemplate {...templateProps} />;
      
      case 'cyan-gray':
        return <CyanGrayTemplate {...templateProps} />;
      
      case 'classic':
        return <ClassicTemplate {...templateProps} />;

      case 'cobalt-edge':
        return <CobaltEdgeTemplate {...templateProps} />;

      case 'flower':
        return <FlowerTemplate {...templateProps} />;
      
      case 'executive':
      case 'modern':
      case 'minimalist':
      case 'creative':
      case 'professional':
        return (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl" style={{ minHeight: '29.7cm' }}>
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center">
                <span className="text-4xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {template.charAt(0).toUpperCase() + template.slice(1).replace('-', ' ')} Template
              </h3>
              <p className="text-gray-600 mb-1">Coming soon...</p>
              <p className="text-sm text-gray-500">
                This template is under development. Use Atlantic Blue or Powder Blush for now.
              </p>
            </div>
          </div>
        );
      
      default:
        return <AtlanticBlueTemplate {...templateProps} />;
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 flex flex-col" style={{ height: 'calc(100vh - 100px)' }}>
      {/* Preview Header - Compact */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3 border-b border-gray-200 flex-shrink-0 no-print">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-800">CV Preview</h3>
          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <button
              onClick={handleZoomOut}
              className="p-1.5 hover:bg-white rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut size={16} className="text-gray-600" />
            </button>
            <span className="px-2 py-1 bg-white rounded-lg border border-gray-200 text-xs font-medium text-gray-600 min-w-[50px] text-center">
              {zoom}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-1.5 hover:bg-white rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn size={16} className="text-gray-600" />
            </button>
            
            <button
              onClick={handleFitToWidth}
              className="px-2 py-1 text-xs font-medium text-gray-600 hover:bg-white rounded-lg transition-colors"
            >
              Fit
            </button>

            <div className="w-px h-5 bg-gray-300 mx-1"></div>

            <div className="px-2 py-1 bg-white rounded-lg border border-gray-200 text-xs font-medium text-gray-600">
              📄 A4
            </div>
            <div className="px-2 py-1 bg-pink-50 rounded-lg border border-pink-200 text-xs font-medium text-pink-600 capitalize">
              {template.replace('-', ' ')}
            </div>
          </div>
        </div>
      </div>

      {/* Template Container - Vertical scroll only, flex-grow to fill space */}
      <div 
        className="bg-gray-50 overflow-y-auto overflow-x-hidden flex justify-center py-6 pb-8 flex-grow print-area"
      >
        <div 
          className="cv-scale-wrapper"
          style={{ 
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.2s ease'
          }}
        >
          <div className="cv-template-container">
            {renderTemplate()}
          </div>
        </div>
      </div>

      {/* Preview Footer - Compact, always visible */}
      <div className="bg-gray-50 px-4 py-2 border-t border-gray-200 flex-shrink-0 no-print">
        <p className="text-xs text-gray-500 text-center">
          ✨ This is a live preview. Changes are saved automatically.
        </p>
      </div>
    </div>
  );
}

export default CVPreview;