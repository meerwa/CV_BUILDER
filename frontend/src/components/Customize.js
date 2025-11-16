// src/components/Customize.js
import React, { useState, useCallback } from 'react';
import { Type, Palette, LayoutGrid, Layers } from 'lucide-react'; // ✅ Ajouter Layers
import FontCustomizer from './componentCustomize/FontCustomizer';
import ColorCustomizer from './componentCustomize/ColorCustomizer';
import LayoutCustomizer from './componentCustomize/LayoutCustomizer';
import SectionCustomizer from './componentCustomize/SectionCustomizer'; // ✅ AJOUTER
import { cvAPI } from '../services/api';

const Customize = ({ cvId, customizeSettings, onSettingsUpdate, visibleSections = [] }) => { // ✅ Ajouter visibleSections
  const [activeTab, setActiveTab] = useState('font');
  const [saving, setSaving] = useState(false);

  const handleCustomizeUpdate = useCallback(async (section, updatedSettings) => {
    try {
      setSaving(true);
      
      await cvAPI.update(cvId, {
        customize_settings: updatedSettings
      });

      console.log('✅ Customize settings saved:', updatedSettings);
      
      if (onSettingsUpdate) {
        onSettingsUpdate(updatedSettings);
      }
    } catch (error) {
      console.error('❌ Error saving customize settings:', error);
      alert('Failed to save customization. Please try again.');
    } finally {
      setSaving(false);
    }
  }, [cvId, onSettingsUpdate]);

  const tabs = [
    {
      id: 'font',
      label: 'Font',
      icon: Type,
      description: 'Typography and sizing'
    },
    {
      id: 'colors',
      label: 'Colors',
      icon: Palette,
      description: 'Color scheme'
    },
    {
      id: 'layout',
      label: 'Layout',
      icon: LayoutGrid,
      description: 'Layout options'
    },
    // ✅ AJOUTER CE NOUVEAU TAB
    {
      id: 'sections',
      label: 'Sections',
      icon: Layers,
      description: 'Section order & visibility'
    }
  ];

  return (
    <div className="space-y-6">
      {/* TAB NAVIGATION */}
      <div className="flex gap-3 border-b border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              disabled={saving}
              className={`flex items-center gap-2.5 px-5 py-3.5 font-semibold transition-all border-b-2 relative ${
                isActive
                  ? 'text-indigo-600 border-indigo-600'
                  : 'text-gray-600 border-transparent hover:text-gray-800 hover:border-gray-300'
              } disabled:opacity-50`}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}
      <div className="mt-8">
        {activeTab === 'font' && (
          <FontCustomizer
            customizeSettings={customizeSettings}
            onUpdate={handleCustomizeUpdate}
            cvId={cvId}
          />
        )}

        {activeTab === 'colors' && (
          <ColorCustomizer
            customizeSettings={customizeSettings}
            onUpdate={handleCustomizeUpdate}
            cvId={cvId}
          />
        )}

        {activeTab === 'layout' && (
          <LayoutCustomizer
            customizeSettings={customizeSettings}
            onUpdate={handleCustomizeUpdate}
            cvId={cvId}
          />
        )}

        {/* ✅ AJOUTER CE NOUVEAU TAB */}
        {activeTab === 'sections' && (
          <SectionCustomizer
            customizeSettings={customizeSettings}
            onUpdate={handleCustomizeUpdate}
            cvId={cvId}
            visibleSections={visibleSections}
          />
        )}
      </div>

      {/* SAVING INDICATOR */}
      {saving && (
        <div className="sticky bottom-4 left-0 right-0 flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-lg mx-auto max-w-fit">
          <div className="w-5 h-5 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <span className="text-sm font-semibold text-blue-700">Saving your changes...</span>
        </div>
      )}
    </div>
  );
};

export default Customize;