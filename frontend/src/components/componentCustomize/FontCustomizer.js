import React, { useState } from 'react';
import { Type, ChevronDown } from 'lucide-react';

const FontCustomizer = ({ customizeSettings, onUpdate, cvId }) => {
  const [isLoading, setIsLoading] = useState(false);

  // Liste complète des polices avec leurs catégories
  const fontOptions = [
    {
      category: 'Sans Serif',
      fonts: [
        { name: 'Source Sans Pro', value: 'source-sans-pro', fontFamily: "'Source Sans Pro', sans-serif" },
        { name: 'Karla', value: 'karla', fontFamily: "'Karla', sans-serif" },
        { name: 'Mulish', value: 'mulish', fontFamily: "'Mulish', sans-serif" },
        { name: 'Work Sans', value: 'work-sans', fontFamily: "'Work Sans', sans-serif" },
        { name: 'Open Sans', value: 'open-sans', fontFamily: "'Open Sans', sans-serif" },
        { name: 'IBM Plex Sans', value: 'ibm-plex-sans', fontFamily: "'IBM Plex Sans', sans-serif" },
      ]
    },
    {
      category: 'Serif',
      fonts: [
        { name: 'Lato', value: 'lato', fontFamily: "'Lato', serif" },
        { name: 'Titillium Web', value: 'titillium-web', fontFamily: "'Titillium Web', serif" },
        { name: 'Barlow', value: 'barlow', fontFamily: "'Barlow', serif" },
      ]
    },
    {
      category: 'Monospace',
      fonts: [
        { name: 'Jost', value: 'jost', fontFamily: "'Jost', monospace" },
        { name: 'Fira Sans', value: 'fira-sans', fontFamily: "'Fira Sans', monospace" },
        { name: 'Roboto', value: 'roboto', fontFamily: "'Roboto', monospace" },
        { name: 'Rubik', value: 'rubik', fontFamily: "'Rubik', monospace" },
        { name: 'Asap', value: 'asap', fontFamily: "'Asap', monospace" },
        { name: 'Nunito', value: 'nunito', fontFamily: "'Nunito', monospace" },
      ]
    }
  ];

  const currentSettings = customizeSettings?.typography || {
    body_font: 'source-sans-pro',
    heading_font: 'source-sans-pro',
    body_size: 11,
    heading_size: 16,
    line_height: 1.5
  };

  // Trouver l'objet police complète à partir de la valeur
  const getFontObject = (fontValue) => {
    for (let category of fontOptions) {
      const found = category.fonts.find(f => f.value === fontValue);
      if (found) return found;
    }
    return null;
  };

  // Mettre à jour un paramètre de typographie
  const handleTypographyChange = async (key, value) => {
    const updatedSettings = {
      ...customizeSettings,
      typography: {
        ...currentSettings,
        [key]: key === 'body_size' || key === 'heading_size' || key === 'line_height' 
          ? parseFloat(value) 
          : value
      }
    };

    setIsLoading(true);
    try {
      await onUpdate('typography', updatedSettings);
    } catch (error) {
      console.error('❌ Error updating font:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* ==================== FONT FAMILY SELECTION ==================== */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Type size={20} className="text-indigo-600" />
          Font Family
        </h3>

        {/* Font Type Selector (Serif / Sans / Mono) */}
        <div className="space-y-6">
          {fontOptions.map((category) => (
            <div key={category.category}>
              <p className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                {category.category}
              </p>
              <div className="grid grid-cols-3 gap-3">
                {category.fonts.map((font) => {
                  const isBodySelected = currentSettings.body_font === font.value;
                  const isHeadingSelected = currentSettings.heading_font === font.value;
                  const isSelected = isBodySelected || isHeadingSelected;

                  return (
                    <button
                      key={font.value}
                      className={`p-4 rounded-xl border-2 transition-all text-center group relative ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-gray-200 hover:border-indigo-300 bg-white'
                      }`}
                      disabled={isLoading}
                      title={`Click to select for body and heading`}
                    >
                      {/* Font Preview */}
                      <div
                        style={{ fontFamily: font.fontFamily }}
                        className="text-2xl font-bold text-indigo-600 mb-1"
                      >
                        Aa
                      </div>
                      <div className="text-xs text-gray-600 font-medium">
                        {font.name}
                      </div>

                      {/* Selected Badges */}
                      {isSelected && (
                        <div className="absolute top-2 right-2 space-y-1">
                          {isBodySelected && (
                            <div className="inline-block bg-indigo-500 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                              Body
                            </div>
                          )}
                          {isHeadingSelected && (
                            <div className="inline-block bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                              Heading
                            </div>
                          )}
                        </div>
                      )}

                      {/* Hover Dropdown */}
                      <div className="absolute top-0 left-0 right-0 bottom-0 rounded-xl opacity-0 group-hover:opacity-100 bg-black/5 flex items-center justify-center gap-2 transition-opacity">
                        <button
                          className="px-3 py-1 bg-white text-xs font-semibold text-indigo-600 rounded-lg shadow-md hover:bg-indigo-50 transition-all"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTypographyChange('body_font', font.value);
                          }}
                          disabled={isLoading}
                        >
                          Body
                        </button>
                        <button
                          className="px-3 py-1 bg-white text-xs font-semibold text-indigo-600 rounded-lg shadow-md hover:bg-indigo-50 transition-all"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTypographyChange('heading_font', font.value);
                          }}
                          disabled={isLoading}
                        >
                          Heading
                        </button>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== SIZE & SPACING ==================== */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6">
          Size & Spacing
        </h3>

        <div className="grid grid-cols-3 gap-6">
          {/* Body Font Size */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Body Size
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="8"
                max="14"
                step="0.5"
                value={currentSettings.body_size}
                onChange={(e) => handleTypographyChange('body_size', e.target.value)}
                disabled={isLoading}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-lg min-w-[45px] text-center">
                {currentSettings.body_size}pt
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Preview text size</p>
          </div>

          {/* Heading Font Size */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Heading Size
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="14"
                max="24"
                step="0.5"
                value={currentSettings.heading_size}
                onChange={(e) => handleTypographyChange('heading_size', e.target.value)}
                disabled={isLoading}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-lg min-w-[45px] text-center">
                {currentSettings.heading_size}pt
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Title size</p>
          </div>

          {/* Line Height */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Line Height
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="1"
                max="2"
                step="0.1"
                value={currentSettings.line_height}
                onChange={(e) => handleTypographyChange('line_height', e.target.value)}
                disabled={isLoading}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-lg min-w-[45px] text-center">
                {currentSettings.line_height.toFixed(1)}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Text spacing</p>
          </div>
        </div>
      </div>

      {/* ==================== PREVIEW ==================== */}
      <div className="border-t pt-8 bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Preview</h3>
        
        <div className="space-y-3 bg-white p-4 rounded-lg">
          <div
            style={{
              fontFamily: getFontObject(currentSettings.heading_font)?.fontFamily || "'Source Sans Pro', sans-serif",
              fontSize: `${currentSettings.heading_size}pt`,
            }}
            className="font-bold text-gray-900"
          >
            This is a Heading
          </div>
          
          <div
            style={{
              fontFamily: getFontObject(currentSettings.body_font)?.fontFamily || "'Source Sans Pro', sans-serif",
              fontSize: `${currentSettings.body_size}pt`,
              lineHeight: currentSettings.line_height,
            }}
            className="text-gray-700 leading-relaxed"
          >
            This is body text. The quick brown fox jumps over the lazy dog. This paragraph demonstrates how your chosen font family, size, and line height will appear in your CV.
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

export default FontCustomizer;