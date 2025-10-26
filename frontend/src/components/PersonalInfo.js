// PersonalInfo.js
import React, { useState } from 'react';
import '../css/PersonalInfo.css';

function PersonalInfo({ personalData, setPersonalData, fieldsOrder, setFieldsOrder }) {
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [tempPhoto, setTempPhoto] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [linkModals, setLinkModals] = useState({
    linkedin: false,
    website: false
  });
  const [tempLinks, setTempLinks] = useState({
    linkedin: '',
    website: ''
  });

  const handleChange = (field, value) => {
    setPersonalData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setTempPhoto(url);
    }
  };

  const handlePhotoSave = () => {
    setPersonalData(prev => ({ ...prev, photo: tempPhoto }));
    setShowPhotoModal(false);
  };

  const handlePhotoDelete = () => {
    setTempPhoto(null);
    setPersonalData(prev => ({ ...prev, photo: null }));
    setShowPhotoModal(false);
  };

  const handleDragStart = (index) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;
    
    const newOrder = [...fieldsOrder];
    const draggedField = newOrder[draggedItem];
    newOrder.splice(draggedItem, 1);
    newOrder.splice(index, 0, draggedField);
    
    setFieldsOrder(newOrder);
    setDraggedItem(index);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const getFieldLabel = (field) => {
    const labels = {
      phone: 'Phone',
      email: 'Email',
      location: 'Location',
      linkedin: 'LinkedIn',
      website: 'Website'
    };
    return labels[field];
  };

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

  const openLinkModal = (field) => {
    setTempLinks(prev => ({ ...prev, [field]: personalData[`${field}Url`] || '' }));
    setLinkModals(prev => ({ ...prev, [field]: true }));
  };

  const saveLinkUrl = (field) => {
    setPersonalData(prev => ({ ...prev, [`${field}Url`]: tempLinks[field] }));
    setLinkModals(prev => ({ ...prev, [field]: false }));
  };

  const handleDone = () => {
    setIsExpanded(false);
  };

  return (
    <div className="personal-info-container">
      <div className="header">
        <h2>Personal Details</h2>
      </div>

      {!isExpanded ? (
        <div className="collapsed-view" onClick={() => setIsExpanded(true)}>
          <button className="edit-icon-btn-inside" onClick={(e) => { e.stopPropagation(); setIsExpanded(true); }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <div className="collapsed-content">
            <div className="collapsed-info">
              <h3>{personalData.fullName || 'Your Name'}</h3>
              <p className="collapsed-email">
                <span>✉️</span> {personalData.email || 'your.email@example.com'}
              </p>
              <p className="collapsed-phone">
                <span>📞</span> {personalData.phone || '+000 000000000'}
              </p>
              <p className="collapsed-location">
                <span>📍</span> {personalData.location || 'Address'}
              </p>
            </div>
            <div className="collapsed-photo">
              {personalData.photo ? (
                <img src={personalData.photo} alt="Profile" className="collapsed-photo-img" />
              ) : (
                <div className="collapsed-photo-placeholder">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="form-section">
          <div className="name-photo-row">
            <div className="left-fields">
              <div className="field-group">
                <label>Full name</label>
                <input
                  type="text"
                  value={personalData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Maroua GUENTITI"
                />
              </div>

              <div className="field-group">
                <label>Professional title</label>
                <input
                  type="text"
                  value={personalData.professionalTitle}
                  onChange={(e) => handleChange('professionalTitle', e.target.value)}
                  placeholder="Target position or current role"
                />
              </div>
            </div>

            <div className="photo-section">
              <label>Photo</label>
              <div 
                className="photo-circle"
                onClick={() => setShowPhotoModal(true)}
              >
                {personalData.photo ? (
                  <img src={personalData.photo} alt="Profile" />
                ) : (
                  <div className="upload-placeholder">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Draggable Fields */}
          <div className="draggable-fields">
            {fieldsOrder.map((field, index) => (
              <div
                key={field}
                className="draggable-field"
                draggable={true}
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
              >
                <label>{getFieldLabel(field)}</label>
                <div className="input-wrapper">
                  <span className="field-icon">{getFieldIcon(field)}</span>
                  <input
                    type="text"
                    value={personalData[field]}
                    onChange={(e) => handleChange(field, e.target.value)}
                    placeholder={
                      field === 'location' ? 'City, Country' : 
                      field === 'linkedin' || field === 'website' ? `Maroua GUENTITI` : 
                      `Enter your ${getFieldLabel(field).toLowerCase()}`
                    }
                  />
                  {(field === 'linkedin' || field === 'website') && (
                    <button className="link-btn" onClick={() => openLinkModal(field)}>
                      <span className="link-icon">🔗</span> Link
                    </button>
                  )}
                  <span className="drag-handle">⇅</span>
                </div>
              </div>
            ))}
          </div>

          <button className="done-btn" onClick={handleDone}>
            <span>✓</span> Done
          </button>
        </div>
      )}

      {/* Photo Upload Modal */}
      {showPhotoModal && (
        <div className="photo-modal" onClick={() => setShowPhotoModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Upload Photo</h3>
              <button 
                className="close-btn"
                onClick={() => setShowPhotoModal(false)}
              >
                ✕
              </button>
            </div>
            
            {tempPhoto && (
              <div className="photo-preview">
                <img src={tempPhoto} alt="Preview" />
              </div>
            )}
            
            <label className="file-input-label">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="file-input-hidden"
              />
              <span className="file-input-button">Choose Image</span>
            </label>
            
            <div className="modal-buttons">
              <button className="save-btn" onClick={handlePhotoSave}>
                Save
              </button>
              <button className="delete-btn" onClick={handlePhotoDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Modals */}
      {(linkModals.linkedin || linkModals.website) && (
        <div className="photo-modal" onClick={() => setLinkModals({ linkedin: false, website: false })}>
          <div className="modal-content modal-content-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add {linkModals.linkedin ? 'LinkedIn' : 'Website'} URL</h3>
              <button 
                className="close-btn"
                onClick={() => setLinkModals({ linkedin: false, website: false })}
              >
                ✕
              </button>
            </div>
            
            <div className="field-group">
              <label>URL</label>
              <input
                type="url"
                value={tempLinks[linkModals.linkedin ? 'linkedin' : 'website']}
                onChange={(e) => setTempLinks(prev => ({ 
                  ...prev, 
                  [linkModals.linkedin ? 'linkedin' : 'website']: e.target.value 
                }))}
                placeholder="https://example.com"
              />
            </div>
            
            <div className="modal-buttons">
              <button 
                className="save-btn" 
                onClick={() => saveLinkUrl(linkModals.linkedin ? 'linkedin' : 'website')}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PersonalInfo;