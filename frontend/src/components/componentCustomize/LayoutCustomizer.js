// src/components/componentCustomize/LayoutCustomizer.js
import React, { useState } from 'react';
import { LayoutGrid, Columns, AlignLeft, RefreshCw, Info } from 'lucide-react';

const LayoutCustomizer = ({ customizeSettings, onUpdate, cvId }) => {
  const [isLoading, setIsLoading] = useState(false);

  // Layout actuel
  const currentLayout = customizeSettings?.layout || {
    type: 'single-column',      // single-column, two-column, sidebar-left, sidebar-right
    sidebarWidth: 'medium',     // small, medium, large
    spacing: 'normal',          // compact, normal, spacious
    margins: 'normal'           // narrow, normal, wide
  };

  // Options de layout
  const layoutTypes = [
    {
      id: 'single-column',
      name: 'Single Column',
      description: 'Traditional single column layout',
      icon: AlignLeft,
      preview: (
        <div className="space-y-1">
          <div className="h-2 bg-gray-300 rounded w-full"></div>
          <div className="h-2 bg-gray-300 rounded w-full"></div>
          <div className="h-2 bg-gray-300 rounded w-3/4"></div>
        </div>
      )
    },
    {
      id: 'two-column',
      name: 'Two Columns',
      description: 'Equal width two column layout',
      icon: Columns,
      preview: (
        <div className="flex gap-2">
          <div className="flex-1 space-y-1">
            <div className="h-2 bg-gray-300 rounded"></div>
            <div className="h-2 bg-gray-300 rounded"></div>
          </div>
          <div className="flex-1 space-y-1">
            <div className="h-2 bg-gray-300 rounded"></div>
            <div className="h-2 bg-gray-300 rounded"></div>
          </div>
        </div>
      )
    },
    {
      id: 'sidebar-left',
      name: 'Left Sidebar',
      description: 'Sidebar on the left side',
      icon: LayoutGrid,
      preview: (
        <div className="flex gap-2">
          <div className="w-1/3 space-y-1">
            <div className="h-2 bg-gray-400 rounded"></div>
            <div className="h-2 bg-gray-400 rounded"></div>
          </div>
          <div className="flex-1 space-y-1">
            <div className="h-2 bg-gray-300 rounded"></div>
            <div className="h-2 bg-gray-300 rounded"></div>
            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
          </div>
        </div>
      )
    },
    {
      id: 'sidebar-right',
      name: 'Right Sidebar',
      description: 'Sidebar on the right side',
      icon: LayoutGrid,
      preview: (
        <div className="flex gap-2">
          <div className="flex-1 space-y-1">
            <div className="h-2 bg-gray-300 rounded"></div>
            <div className="h-2 bg-gray-300 rounded"></div>
            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
          </div>
          <div className="w-1/3 space-y-1">
            <div className="h-2 bg-gray-400 rounded"></div>
            <div className="h-2 bg-gray-400 rounded"></div>
          </div>
        </div>
      )
    }
  ];

  const sidebarWidths = [
    { id: 'small', name: 'Small', value: '25%' },
    { id: 'medium', name: 'Medium', value: '33%' },
    { id: 'large', name: 'Large', value: '40%' }
  ];

  const spacingOptions = [
    { id: 'compact', name: 'Compact', description: 'Less spacing between sections' },
    { id: 'normal', name: 'Normal', description: 'Standard spacing' },
    { id: 'spacious', name: 'Spacious', description: 'More breathing room' }
  ];

  const marginOptions = [
    { id: 'narrow', name: 'Narrow', description: 'Smaller page margins' },
    { id: 'normal', name: 'Normal', description: 'Standard margins' },
    { id: 'wide', name: 'Wide', description: 'Larger page margins' }
  ];

  // Mettre à jour le layout
  const handleLayoutChange = async (key, value) => {
    const updatedSettings = {
      ...customizeSettings,
      layout: {
        ...currentLayout,
        [key]: value
      }
    };

    setIsLoading(true);
    try {
      await onUpdate('layout', updatedSettings);
    } catch (error) {
      console.error('❌ Error updating layout:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset aux paramètres par défaut
  const handleReset = async () => {
    const defaultLayout = {
      type: 'single-column',
      sidebarWidth: 'medium',
      spacing: 'normal',
      margins: 'normal'
    };

    const updatedSettings = {
      ...customizeSettings,
      layout: defaultLayout
    };

    setIsLoading(true);
    try {
      await onUpdate('layout', updatedSettings);
    } catch (error) {
      console.error('❌ Error resetting layout:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* ==================== INFO BANNER ==================== */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
        <Info size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800">
          <p className="font-semibold mb-1">Layout Customization</p>
          <p>Choose how your resume content is organized. Different layouts work better for different templates and content amounts.</p>
        </div>
      </div>

      {/* ==================== LAYOUT TYPES ==================== */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <LayoutGrid size={20} className="text-indigo-600" />
            Layout Style
          </h3>
          <button
            onClick={handleReset}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RefreshCw size={16} />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {layoutTypes.map((layout) => {
            const Icon = layout.icon;
            const isActive = currentLayout.type === layout.id;

            return (
              <button
                key={layout.id}
                onClick={() => handleLayoutChange('type', layout.id)}
                disabled={isLoading}
                className={`p-5 rounded-xl border-2 transition-all text-left ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={18} className={isActive ? 'text-indigo-600' : 'text-gray-600'} />
                  <h4 className="font-semibold text-sm text-gray-800">{layout.name}</h4>
                </div>
                
                <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                  {layout.preview}
                </div>
                
                <p className="text-xs text-gray-600">{layout.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== SIDEBAR WIDTH ==================== */}
      {(currentLayout.type === 'sidebar-left' || currentLayout.type === 'sidebar-right') && (
        <div className="border-t pt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Sidebar Width</h3>
          
          <div className="grid grid-cols-3 gap-4">
            {sidebarWidths.map((width) => {
              const isActive = currentLayout.sidebarWidth === width.id;

              return (
                <button
                  key={width.id}
                  onClick={() => handleLayoutChange('sidebarWidth', width.id)}
                  disabled={isLoading}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isActive
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300 bg-white'
                  }`}
                >
                  <div className="font-semibold text-sm text-gray-800 mb-1">{width.name}</div>
                  <div className="text-xs text-gray-600">{width.value}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== SPACING ==================== */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Section Spacing</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {spacingOptions.map((spacing) => {
            const isActive = currentLayout.spacing === spacing.id;

            return (
              <button
                key={spacing.id}
                onClick={() => handleLayoutChange('spacing', spacing.id)}
                disabled={isLoading}
                className={`p-5 rounded-xl border-2 transition-all text-left ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300 bg-white'
                }`}
              >
                <div className="font-semibold text-sm text-gray-800 mb-2">{spacing.name}</div>
                <p className="text-xs text-gray-600">{spacing.description}</p>
                
                {/* Visual representation */}
                <div className="mt-3 space-y-1">
                  <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                  <div className={`h-1.5 bg-transparent ${
                    spacing.id === 'compact' ? 'py-0' : 
                    spacing.id === 'normal' ? 'py-1' : 'py-2'
                  }`}></div>
                  <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== MARGINS ==================== */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Page Margins</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {marginOptions.map((margin) => {
            const isActive = currentLayout.margins === margin.id;

            return (
              <button
                key={margin.id}
                onClick={() => handleLayoutChange('margins', margin.id)}
                disabled={isLoading}
                className={`p-5 rounded-xl border-2 transition-all text-left ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300 bg-white'
                }`}
              >
                <div className="font-semibold text-sm text-gray-800 mb-2">{margin.name}</div>
                <p className="text-xs text-gray-600">{margin.description}</p>
                
                {/* Visual representation */}
                <div className="mt-3 bg-gray-200 rounded" style={{
                  padding: margin.id === 'narrow' ? '8px' : 
                           margin.id === 'normal' ? '12px' : '16px'
                }}>
                  <div className="bg-white h-8 rounded"></div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== PREVIEW SUMMARY ==================== */}
      <div className="border-t pt-8 bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Current Layout Settings</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Layout Type</div>
            <div className="font-semibold text-sm text-gray-800 capitalize">
              {layoutTypes.find(l => l.id === currentLayout.type)?.name}
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Sidebar Width</div>
            <div className="font-semibold text-sm text-gray-800 capitalize">
              {currentLayout.sidebarWidth}
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Spacing</div>
            <div className="font-semibold text-sm text-gray-800 capitalize">
              {currentLayout.spacing}
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Margins</div>
            <div className="font-semibold text-sm text-gray-800 capitalize">
              {currentLayout.margins}
            </div>
          </div>
        </div>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
          <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <span className="text-sm text-blue-600 font-medium">Saving changes...</span>
        </div>
      )}
    </div>
  );
};

export default LayoutCustomizer;