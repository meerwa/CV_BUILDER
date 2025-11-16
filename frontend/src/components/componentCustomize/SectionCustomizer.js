// src/components/componentCustomize/SectionCustomizer.js
import React, { useState } from 'react';
import { Layers, GripVertical, Eye, EyeOff, RefreshCw, Info, Palette } from 'lucide-react';

const SectionCustomizer = ({ customizeSettings, onUpdate, cvId, visibleSections = [] }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  // Configuration actuelle des sections
  const currentSections = customizeSettings?.sections || {
    order: ['profile', 'experience', 'education', 'skills', 'projects', 'certificates', 'languages', 'interests'],
    visibility: {
      profile: true,
      experience: true,
      education: true,
      skills: true,
      projects: true,
      certificates: true,
      languages: true,
      interests: true
    },
    dividerStyle: 'line', // none, line, dotted, double, thick
    showIcons: true
  };

  // Définition de toutes les sections disponibles
  const availableSections = [
    { id: 'profile', name: 'Profile', icon: '📄', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { id: 'experience', name: 'Professional Experience', icon: '💼', color: 'text-purple-600', bgColor: 'bg-purple-50' },
    { id: 'education', name: 'Education', icon: '🎓', color: 'text-indigo-600', bgColor: 'bg-indigo-50' },
    { id: 'skills', name: 'Skills', icon: '🔧', color: 'text-green-600', bgColor: 'bg-green-50' },
    { id: 'projects', name: 'Projects', icon: '📁', color: 'text-orange-600', bgColor: 'bg-orange-50' },
    { id: 'certificates', name: 'Certificates', icon: '🏆', color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
    { id: 'languages', name: 'Languages', icon: '🌐', color: 'text-cyan-600', bgColor: 'bg-cyan-50' },
    { id: 'interests', name: 'Interests', icon: '❤️', color: 'text-pink-600', bgColor: 'bg-pink-50' }
  ];

  // Options de style de séparateur
  const dividerStyles = [
    { id: 'none', name: 'None', preview: <div className="h-0"></div> },
    { id: 'line', name: 'Line', preview: <div className="h-0.5 bg-gray-300 w-full"></div> },
    { id: 'dotted', name: 'Dotted', preview: <div className="h-0.5 border-t-2 border-dotted border-gray-300 w-full"></div> },
    { id: 'double', name: 'Double', preview: <div className="space-y-1"><div className="h-0.5 bg-gray-300 w-full"></div><div className="h-0.5 bg-gray-300 w-full"></div></div> },
    { id: 'thick', name: 'Thick', preview: <div className="h-1 bg-gray-300 w-full"></div> }
  ];

  // Obtenir l'ordre des sections
  const getSectionOrder = () => {
    return currentSections.order.map(sectionId => 
      availableSections.find(s => s.id === sectionId)
    ).filter(Boolean);
  };

  // Toggle visibilité d'une section
  const toggleSectionVisibility = async (sectionId) => {
    const updatedSettings = {
      ...customizeSettings,
      sections: {
        ...currentSections,
        visibility: {
          ...currentSections.visibility,
          [sectionId]: !currentSections.visibility[sectionId]
        }
      }
    };

    setIsLoading(true);
    try {
      await onUpdate('sections', updatedSettings);
    } catch (error) {
      console.error('❌ Error toggling section visibility:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Réorganiser les sections (Drag & Drop)
  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const newOrder = [...currentSections.order];
    const draggedSection = newOrder[draggedItem];
    newOrder.splice(draggedItem, 1);
    newOrder.splice(index, 0, draggedSection);

    const updatedSettings = {
      ...customizeSettings,
      sections: {
        ...currentSections,
        order: newOrder
      }
    };

    // Update locale immédiate pour un feedback visuel fluide
    onUpdate('sections', updatedSettings);
    setDraggedItem(index);
  };

  const handleDragEnd = async () => {
    setDraggedItem(null);
    setIsLoading(true);
    try {
      // Sauvegarde finale
      await onUpdate('sections', customizeSettings);
    } catch (error) {
      console.error('❌ Error saving section order:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Changer le style de séparateur
  const handleDividerChange = async (dividerStyle) => {
    const updatedSettings = {
      ...customizeSettings,
      sections: {
        ...currentSections,
        dividerStyle
      }
    };

    setIsLoading(true);
    try {
      await onUpdate('sections', updatedSettings);
    } catch (error) {
      console.error('❌ Error updating divider style:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle icônes
  const toggleIcons = async () => {
    const updatedSettings = {
      ...customizeSettings,
      sections: {
        ...currentSections,
        showIcons: !currentSections.showIcons
      }
    };

    setIsLoading(true);
    try {
      await onUpdate('sections', updatedSettings);
    } catch (error) {
      console.error('❌ Error toggling icons:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset aux paramètres par défaut
  const handleReset = async () => {
    const defaultSettings = {
      order: ['profile', 'experience', 'education', 'skills', 'projects', 'certificates', 'languages', 'interests'],
      visibility: {
        profile: true,
        experience: true,
        education: true,
        skills: true,
        projects: true,
        certificates: true,
        languages: true,
        interests: true
      },
      dividerStyle: 'line',
      showIcons: true
    };

    const updatedSettings = {
      ...customizeSettings,
      sections: defaultSettings
    };

    setIsLoading(true);
    try {
      await onUpdate('sections', updatedSettings);
    } catch (error) {
      console.error('❌ Error resetting sections:', error);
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
          <p className="font-semibold mb-1">Section Management</p>
          <p>Drag and drop sections to reorder them. Toggle visibility, customize dividers, and control section icons.</p>
        </div>
      </div>

      {/* ==================== SECTION ORDER (DRAG & DROP) ==================== */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Layers size={20} className="text-indigo-600" />
            Section Order & Visibility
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

        <div className="space-y-2">
          {getSectionOrder().map((section, index) => {
            const isVisible = currentSections.visibility[section.id];
            const hasContent = visibleSections.includes(section.id);
            
            return (
              <div
                key={section.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-move ${
                  draggedItem === index
                    ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-105'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                } ${!isVisible ? 'opacity-50' : ''}`}
              >
                {/* Drag Handle */}
                <div className="flex-shrink-0 cursor-grab active:cursor-grabbing">
                  <GripVertical size={20} className="text-gray-400" />
                </div>

                {/* Icon */}
                <div className={`w-10 h-10 ${section.bgColor} rounded-lg flex items-center justify-center flex-shrink-0 text-xl`}>
                  {section.icon}
                </div>

                {/* Section Info */}
                <div className="flex-1">
                  <div className="font-semibold text-gray-800 text-sm">{section.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      hasContent 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {hasContent ? '✓ Has content' : 'Empty'}
                    </span>
                    <span className="text-xs text-gray-500">
                      Position {index + 1}
                    </span>
                  </div>
                </div>

                {/* Visibility Toggle */}
                <button
                  onClick={() => toggleSectionVisibility(section.id)}
                  disabled={isLoading}
                  className={`p-2 rounded-lg transition-colors ${
                    isVisible
                      ? 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                  title={isVisible ? 'Hide section' : 'Show section'}
                >
                  {isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
          <span className="font-semibold">💡 Tip:</span> Drag sections up or down to reorder them in your CV. Hidden sections won't appear in the final document.
        </div>
      </div>

      {/* ==================== SECTION DIVIDERS ==================== */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Section Dividers</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {dividerStyles.map((style) => {
            const isActive = currentSections.dividerStyle === style.id;

            return (
              <button
                key={style.id}
                onClick={() => handleDividerChange(style.id)}
                disabled={isLoading}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300 bg-white'
                }`}
              >
                <div className="text-xs font-semibold text-gray-800 mb-3 text-center">
                  {style.name}
                </div>
                <div className="h-8 flex items-center justify-center">
                  {style.preview}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== SECTION ICONS ==================== */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Section Icons</h3>

        {/* Toggle Icons */}
        <div className="mb-6">
          <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-3">
              <Palette size={20} className="text-indigo-600" />
              <div>
                <div className="font-semibold text-gray-800">Show Section Icons</div>
                <div className="text-sm text-gray-600">Display icons next to section headings</div>
              </div>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                checked={currentSections.showIcons}
                onChange={toggleIcons}
                disabled={isLoading}
                className="sr-only"
              />
              <div className={`w-12 h-6 rounded-full transition-colors ${
                currentSections.showIcons ? 'bg-indigo-600' : 'bg-gray-300'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                  currentSections.showIcons ? 'translate-x-6' : 'translate-x-0.5'
                } mt-0.5`}></div>
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* ==================== PREVIEW SUMMARY ==================== */}
      <div className="border-t pt-8 bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Section Settings Summary</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Visible Sections</div>
            <div className="font-semibold text-sm text-gray-800">
              {Object.values(currentSections.visibility).filter(Boolean).length} / {availableSections.length}
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Divider Style</div>
            <div className="font-semibold text-sm text-gray-800 capitalize">
              {currentSections.dividerStyle}
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Section Icons</div>
            <div className="font-semibold text-sm text-gray-800">
              {currentSections.showIcons ? 'Enabled' : 'Disabled'}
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

export default SectionCustomizer;