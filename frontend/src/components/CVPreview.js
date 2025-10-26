// CVPreview.js
import React from 'react';
import '../css/CVPreview.css';

function CVPreview({ personalData, fieldsOrder, profileData }) {
  const getFieldIcon = (field) => {
    const icons = {
      phone: '📞',
      email: '✉️',
      location: '📍',
      linkedin: '🔗',
      website: '🌐'
    };
    return icons[field];
  };

  const renderContactItem = (field) => {
    const value = personalData[field];
    const url = personalData[`${field}Url`];

    if (!value) return null;

    if ((field === 'linkedin' || field === 'website') && url) {
      return (
        <div key={field} className="contact-item">
          <span className="contact-icon">{getFieldIcon(field)}</span>
          <a href={url} target="_blank" rel="noopener noreferrer" className="contact-link">
            {value}
          </a>
        </div>
      );
    }

    return (
      <div key={field} className="contact-item">
        <span className="contact-icon">{getFieldIcon(field)}</span>
        <span className="contact-text">{value}</span>
      </div>
    );
  };

  // Check if there are any visible profile entries with text
  const visibleEntries = profileData?.entries?.filter(
    entry => entry.visible && entry.text
  ) || [];

  return (
    <div className="cv-preview-wrapper">
      <div className="cv-preview">
        {/* Header Section */}
        <div className="cv-header">
          {personalData.photo && (
            <img src={personalData.photo} alt="CV" className="cv-photo" />
          )}
          
          <h1 className="cv-name">
            {personalData.fullName || 'Your Name'}
          </h1>
          
          {personalData.professionalTitle && (
            <p className="cv-professional-title">{personalData.professionalTitle}</p>
          )}
          
          <div className="cv-contact-info">
            {fieldsOrder.map(field => renderContactItem(field))}
          </div>
        </div>

        {/* Profile Section - Always visible */}
        <div className="cv-section">
          <h2 className="section-title">
            {profileData?.heading?.toUpperCase() || 'PROFILE'}
          </h2>
          {visibleEntries.length > 0 ? (
            <div className="section-content">
              {visibleEntries.map((entry) => (
                <p key={entry.id} className="profile-entry-text">
                  {entry.text}
                </p>
              ))}
            </div>
          ) : (
            <div className="section-content profile-placeholder">
              <p>Your profile will appear here...</p>
            </div>
          )}
        </div>

        {/* Education Section - Placeholder */}
        <div className="cv-section">
          <h2 className="section-title">EDUCATION</h2>
          <div className="section-content education-placeholder">
            <p>Your education details will appear here...</p>
          </div>
        </div>

        {/* Professional Experience Section - Placeholder */}
        <div className="cv-section">
          <h2 className="section-title">PROFESSIONAL EXPERIENCE</h2>
          <div className="section-content experience-placeholder">
            <p>Your professional experience will appear here...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CVPreview;