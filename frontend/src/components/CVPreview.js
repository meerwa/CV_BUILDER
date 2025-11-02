// CVPreview.js
import React from 'react';
import AtlanticBlueTemplate from './templates/AtlanticBlueTemplate';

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
  cvId
}) {
  
  // Function to render the appropriate template
  const renderTemplate = () => {
    switch (template) {
      case 'atlantic-blue':
        return (
          <AtlanticBlueTemplate
            personalData={personalData}
            profileData={profileData}
            educationData={educationData}
            experienceData={experienceData}
            skillsData={skillsData}
            projectsData={projectsData}
            certificatesData={certificatesData}
            interestsData={interestsData}
            languagesData={languagesData}
          />
        );
      
      case 'executive':
      case 'modern':
      case 'minimalist':
      case 'creative':
      case 'professional':
        // For now, show a "coming soon" placeholder
        return (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl" style={{ minHeight: '29.7cm' }}>
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center">
                <span className="text-4xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {template.charAt(0).toUpperCase() + template.slice(1)} Template
              </h3>
              <p className="text-gray-600 mb-1">Coming soon...</p>
              <p className="text-sm text-gray-500">
                This template is under development. Use Atlantic Blue for now.
              </p>
            </div>
          </div>
        );
      
      default:
        // Default to Atlantic Blue
        return (
          <AtlanticBlueTemplate
            personalData={personalData}
            profileData={profileData}
            educationData={educationData}
            experienceData={experienceData}
            skillsData={skillsData}
            projectsData={projectsData}
            certificatesData={certificatesData}
            interestsData={interestsData}
            languagesData={languagesData}
          />
        );
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
      {/* Preview Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">CV Preview</h3>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-white rounded-lg border border-gray-200 text-sm font-medium text-gray-600">
              A4 Format
            </div>
            <div className="px-3 py-1 bg-pink-50 rounded-lg border border-pink-200 text-sm font-medium text-pink-600 capitalize">
              {template.replace('-', ' ')}
            </div>
          </div>
        </div>
      </div>

      {/* Template Container with proper A4 aspect ratio */}
      <div className="p-8 bg-gray-50 overflow-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        <div 
          className="mx-auto bg-white shadow-2xl overflow-hidden"
          style={{ 
            width: '21cm',
            minHeight: '29.7cm',
            maxWidth: '100%'
          }}
        >
          {renderTemplate()}
        </div>
      </div>

      {/* Preview Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          ✨ This is a live preview. Changes are saved automatically.
        </p>
      </div>
    </div>
  );
}

export default CVPreview;