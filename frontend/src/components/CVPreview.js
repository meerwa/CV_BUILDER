// CVPreview.js
import React from 'react';
import '../css/CVPreview.css';

function CVPreview({ personalData, fieldsOrder, profileData, educationData }) {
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

  // Get ordered profile entries based on entries_order
  const getOrderedProfileEntries = () => {
    if (!profileData?.entries) return [];
    
    // If there's an entries_order, use it
    if (profileData.entries_order && profileData.entries_order.length > 0) {
      const entriesMap = {};
      profileData.entries.forEach(entry => {
        entriesMap[entry.id] = entry;
      });
      
      const ordered = profileData.entries_order
        .map(id => entriesMap[id])
        .filter(entry => entry !== undefined && entry.visible);
      
      // Add any visible entries not in the order list
      const orderedIds = new Set(profileData.entries_order);
      const remaining = profileData.entries
        .filter(entry => !orderedIds.has(entry.id) && entry.visible);
      
      return [...ordered, ...remaining];
    }
    
    // Otherwise, just return visible entries
    return profileData.entries.filter(entry => entry.visible);
  };

  // Get ordered education entries based on entries_order
  const getOrderedEducationEntries = () => {
    if (!educationData?.entries) return [];
    
    // If there's an entries_order, use it
    if (educationData.entries_order && educationData.entries_order.length > 0) {
      const entriesMap = {};
      educationData.entries.forEach(entry => {
        entriesMap[entry.id] = entry;
      });
      
      const ordered = educationData.entries_order
        .map(id => entriesMap[id])
        .filter(entry => entry !== undefined && entry.visible);
      
      // Add any visible entries not in the order list
      const orderedIds = new Set(educationData.entries_order);
      const remaining = educationData.entries
        .filter(entry => !orderedIds.has(entry.id) && entry.visible);
      
      return [...ordered, ...remaining];
    }
    
    // Otherwise, just return visible entries
    return educationData.entries.filter(entry => entry.visible);
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const orderedProfileEntries = getOrderedProfileEntries();
  const orderedEducationEntries = getOrderedEducationEntries();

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

        {/* Profile Section */}
        {profileData && (
          <div className="cv-section">
            <h2 className="section-title">{profileData.heading || 'PROFILE'}</h2>
            <div className="section-content">
              {orderedProfileEntries.length > 0 ? (
                orderedProfileEntries.map(entry => (
                  <div 
                    key={entry.id}
                    className="profile-text"
                    dangerouslySetInnerHTML={{ __html: entry.text }}
                  />
                ))
              ) : (
                <p className="section-placeholder">Your profile summary will appear here...</p>
              )}
            </div>
          </div>
        )}

        {/* Education Section */}
        {educationData && (
          <div className="cv-section">
            <h2 className="section-title">{educationData.heading || 'EDUCATION'}</h2>
            <div className="section-content">
              {orderedEducationEntries.length > 0 ? (
                orderedEducationEntries.map(entry => (
                  <div key={entry.id} className="education-entry-cv">
                    <div className="education-header">
                      <div className="education-main-info">
                        <h3 className="degree-name">{entry.degree}</h3>
                        <p className="school-name">
                          {entry.school_url ? (
                            <a href={entry.school_url} target="_blank" rel="noopener noreferrer">
                              {entry.school}
                            </a>
                          ) : (
                            entry.school
                          )}
                        </p>
                      </div>
                      <div className="education-date">
                        {entry.start_date && formatDate(entry.start_date)} - {entry.is_current ? 'Present' : (entry.end_date ? formatDate(entry.end_date) : '')}
                      </div>
                    </div>
                    {entry.description && (
                      <div 
                        className="education-description"
                        dangerouslySetInnerHTML={{ __html: entry.description }}
                      />
                    )}
                  </div>
                ))
              ) : (
                <p className="section-placeholder">Your education details will appear here...</p>
              )}
            </div>
          </div>
        )}

        {/* Professional Experience Section - Placeholder */}
        <div className="cv-section">
          <h2 className="section-title">PROFESSIONAL EXPERIENCE</h2>
          <div className="section-content">
            <p className="section-placeholder">Your professional experience will appear here...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CVPreview;