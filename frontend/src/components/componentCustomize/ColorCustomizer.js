import React, { useState } from 'react';
import { Palette, RefreshCw } from 'lucide-react';

const ColorCustomizer = ({ customizeSettings, onUpdate, cvId }) => {
  const [isLoading, setIsLoading] = useState(false);

  // Couleurs actuelles
  const currentColors = customizeSettings?.colors || {
    primary: '#1e3a5f',
    secondary: '#ffffff',
    text: '#333333',
    accent: '#ff69b4'
  };

  // Palettes prédéfinies
  const colorPalettes = [
    {
      name: 'Atlantic Blue',
      colors: {
        primary: '#1e3a5f',
        secondary: '#ffffff',
        text: '#333333',
        accent: '#3498db'
      }
    },
    {
      name: 'Powder Blush',
      colors: {
        primary: '#e8b4bc',
        secondary: '#ffffff',
        text: '#333333',
        accent: '#ff69b4'
      }
    },
    {
      name: 'Emerald Green',
      colors: {
        primary: '#2ecc71',
        secondary: '#ffffff',
        text: '#2c3e50',
        accent: '#27ae60'
      }
    },
    {
      name: 'Royal Purple',
      colors: {
        primary: '#8e44ad',
        secondary: '#ffffff',
        text: '#2c3e50',
        accent: '#9b59b6'
      }
    },
    {
      name: 'Sunset Orange',
      colors: {
        primary: '#e67e22',
        secondary: '#ffffff',
        text: '#2c3e50',
        accent: '#d35400'
      }
    },
    {
      name: 'Ocean Teal',
      colors: {
        primary: '#16a085',
        secondary: '#ffffff',
        text: '#2c3e50',
        accent: '#1abc9c'
      }
    },
    {
      name: 'Midnight Black',
      colors: {
        primary: '#2c3e50',
        secondary: '#ffffff',
        text: '#34495e',
        accent: '#95a5a6'
      }
    },
    {
      name: 'Ruby Red',
      colors: {
        primary: '#c0392b',
        secondary: '#ffffff',
        text: '#2c3e50',
        accent: '#e74c3c'
      }
    }
  ];

  // Mettre à jour une couleur
  const handleColorChange = async (colorKey, value) => {
    const updatedSettings = {
      ...customizeSettings,
      colors: {
        ...currentColors,
        [colorKey]: value
      }
    };

    setIsLoading(true);
    try {
      await onUpdate('colors', updatedSettings);
    } catch (error) {
      console.error('❌ Error updating color:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Appliquer une palette complète
  const handleApplyPalette = async (palette) => {
    const updatedSettings = {
      ...customizeSettings,
      colors: palette.colors
    };

    setIsLoading(true);
    try {
      await onUpdate('colors', updatedSettings);
    } catch (error) {
      console.error('❌ Error applying palette:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset aux couleurs par défaut
  const handleReset = async () => {
    const defaultColors = {
      primary: '#1e3a5f',
      secondary: '#ffffff',
      text: '#333333',
      accent: '#ff69b4'
    };

    const updatedSettings = {
      ...customizeSettings,
      colors: defaultColors
    };

    setIsLoading(true);
    try {
      await onUpdate('colors', updatedSettings);
    } catch (error) {
      console.error('❌ Error resetting colors:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* ==================== COLOR PALETTES ==================== */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Palette size={20} className="text-indigo-600" />
          Color Palettes
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {colorPalettes.map((palette) => {
            const isActive = 
              currentColors.primary === palette.colors.primary &&
              currentColors.secondary === palette.colors.secondary;

            return (
              <button
                key={palette.name}
                onClick={() => handleApplyPalette(palette)}
                disabled={isLoading}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300 bg-white'
                }`}
              >
                <div className="flex gap-2 mb-3">
                  <div
                    className="w-full h-8 rounded"
                    style={{ backgroundColor: palette.colors.primary }}
                  />
                  <div
                    className="w-full h-8 rounded"
                    style={{ backgroundColor: palette.colors.secondary }}
                  />
                </div>
                <p className="text-xs font-semibold text-gray-700 text-center">
                  {palette.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== CUSTOM COLORS ==================== */}
      <div className="border-t pt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800">Custom Colors</h3>
          <button
            onClick={handleReset}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RefreshCw size={16} />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Primary Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Primary Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={currentColors.primary}
                onChange={(e) => handleColorChange('primary', e.target.value)}
                disabled={isLoading}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-200"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={currentColors.primary}
                  onChange={(e) => handleColorChange('primary', e.target.value)}
                  disabled={isLoading}
                  className="w-full px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-800 font-mono text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                  placeholder="#1e3a5f"
                />
                <p className="text-xs text-gray-500 mt-1">Main brand color</p>
              </div>
            </div>
          </div>

          {/* Text Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Text Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={currentColors.text}
                onChange={(e) => handleColorChange('text', e.target.value)}
                disabled={isLoading}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-200"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={currentColors.text}
                  onChange={(e) => handleColorChange('text', e.target.value)}
                  disabled={isLoading}
                  className="w-full px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-800 font-mono text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                  placeholder="#333333"
                />
                <p className="text-xs text-gray-500 mt-1">Body text color</p>
              </div>
            </div>
          </div>

          {/* Secondary Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Background Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={currentColors.secondary}
                onChange={(e) => handleColorChange('secondary', e.target.value)}
                disabled={isLoading}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-200"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={currentColors.secondary}
                  onChange={(e) => handleColorChange('secondary', e.target.value)}
                  disabled={isLoading}
                  className="w-full px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-800 font-mono text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                  placeholder="#ffffff"
                />
                <p className="text-xs text-gray-500 mt-1">Background color</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== PREVIEW ==================== */}
      <div className="border-t pt-8 bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Preview</h3>
        
        <div 
          className="bg-white p-6 rounded-lg space-y-4"
          style={{ backgroundColor: currentColors.secondary }}
        >
          <div 
            className="text-2xl font-bold"
            style={{ color: currentColors.primary }}
          >
            Primary Heading
          </div>
          
          <div style={{ color: currentColors.text }}>
            This is body text. It shows how your text color will appear in the resume.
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

export default ColorCustomizer;