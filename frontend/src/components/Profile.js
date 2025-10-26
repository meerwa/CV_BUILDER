// Profile.js
import React, { useState } from 'react';
import '../css/Profile.css';

function Profile({ profileData, setProfileData }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editText, setEditText] = useState('');
  const [editingHeading, setEditingHeading] = useState(false);
  const [headingText, setHeadingText] = useState('Profile');

  const handleAddEntry = () => {
    const newEntry = {
      id: Date.now(),
      text: '',
      visible: true
    };
    setProfileData(prev => ({
      ...prev,
      heading: headingText,
      entries: [...(prev.entries || []), newEntry]
    }));
    setEditingEntry(newEntry.id);
    setEditText('');
  };

  const handleEditEntry = (entry) => {
    setEditingEntry(entry.id);
    setEditText(entry.text);
  };

  const handleSaveEntry = () => {
    if (editingEntry) {
      setProfileData(prev => ({
        ...prev,
        entries: prev.entries.map(entry =>
          entry.id === editingEntry
            ? { ...entry, text: editText }
            : entry
        )
      }));
      setEditingEntry(null);
      setEditText('');
    }
  };

  const handleDeleteEntry = (entryId) => {
    setProfileData(prev => ({
      ...prev,
      entries: prev.entries.filter(entry => entry.id !== entryId)
    }));
    if (editingEntry === entryId) {
      setEditingEntry(null);
      setEditText('');
    }
  };

  const toggleEntryVisibility = (entryId, e) => {
    e.stopPropagation();
    setProfileData(prev => ({
      ...prev,
      entries: prev.entries.map(entry =>
        entry.id === entryId
          ? { ...entry, visible: !entry.visible }
          : entry
      )
    }));
  };

  const handleTextChange = (e) => {
    setEditText(e.target.value);
  };

  const formatText = (type) => {
    const textarea = document.querySelector('.profile-textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = editText.substring(start, end);
    
    let newText = editText;
    
    switch(type) {
      case 'bold':
        newText = editText.substring(0, start) + `**${selectedText}**` + editText.substring(end);
        break;
      case 'italic':
        newText = editText.substring(0, start) + `*${selectedText}*` + editText.substring(end);
        break;
      case 'underline':
        newText = editText.substring(0, start) + `__${selectedText}__` + editText.substring(end);
        break;
      default:
        break;
    }
    
    setEditText(newText);
  };

  const handleSaveHeading = () => {
    setProfileData(prev => ({
      ...prev,
      heading: headingText
    }));
    setEditingHeading(false);
  };

  const handleHeadingChange = (e) => {
    setHeadingText(e.target.value);
  };

  return (
    <div className="profile-container">
      {!isExpanded ? (
        // Collapsed View
        <div className="profile-collapsed" onClick={() => setIsExpanded(true)}>
          <div className="profile-header-collapsed">
            <div className="profile-icon-title">
              <span className="profile-icon">👤</span>
              <h3>{profileData?.heading || 'Profile'}</h3>
            </div>
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              className="chevron-icon"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
      ) : (
        // Expanded View
        <div className="profile-expanded">
          <div className="profile-header-expanded">
            <div className="profile-icon-title">
              <span className="profile-icon">👤</span>
              <h3>{profileData?.heading || 'Profile'}</h3>
            </div>
            <div className="header-actions">
              <button className="edit-heading-btn" onClick={() => setEditingHeading(true)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                Edit Heading
              </button>
              <button className="collapse-btn" onClick={() => setIsExpanded(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
              </button>
            </div>
          </div>

          {/* Entries List */}
          {profileData?.entries?.map((entry, index) => (
            <div key={entry.id} className="profile-entry" onClick={() => handleEditEntry(entry)}>
              <span className="drag-dots">⋮⋮</span>
              <div className="entry-content">
                <p style={{ opacity: entry.visible ? 1 : 0.5 }}>
                  {entry.text || 'Click to add description...'}
                </p>
              </div>
              <button 
                className="view-entry-btn"
                onClick={(e) => toggleEntryVisibility(entry.id, e)}
                title={entry.visible ? 'Hide from CV' : 'Show in CV'}
              >
                {entry.visible ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                )}
              </button>
            </div>
          ))}

          {/* Add Entry Button */}
          <button className="add-entry-btn" onClick={handleAddEntry}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Entry
          </button>
        </div>
      )}

      {/* Edit Heading Modal */}
      {editingHeading && (
        <div className="edit-modal-overlay" onClick={() => setEditingHeading(false)}>
          <div className="edit-modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="edit-modal-header">
              <h3>Edit Heading</h3>
              <button 
                className="close-modal-btn"
                onClick={() => setEditingHeading(false)}
              >
                ✕
              </button>
            </div>
            <div className="edit-modal-content">
              <label>Section Title</label>
              <input
                type="text"
                className="heading-input"
                value={headingText}
                onChange={handleHeadingChange}
                placeholder="Profile"
              />
            </div>
            <button className="modal-done-btn" onClick={handleSaveHeading}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Done
            </button>
          </div>
        </div>
      )}

      {/* Edit Entry Modal */}
      {editingEntry && (
        <div className="edit-modal-overlay" onClick={() => setEditingEntry(null)}>
          <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="edit-modal-header">
              <h3>Edit Entry</h3>
              <div className="modal-header-actions">
                <button 
                  className="modal-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    const entry = profileData.entries.find(e => e.id === editingEntry);
                    if (entry) {
                      toggleEntryVisibility(editingEntry, e);
                    }
                  }}
                  title={profileData.entries.find(e => e.id === editingEntry)?.visible ? 'Hide from CV' : 'Show in CV'}
                >
                  {profileData.entries.find(e => e.id === editingEntry)?.visible ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  )}
                </button>
                <button className="modal-delete-btn" onClick={() => handleDeleteEntry(editingEntry)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>

            <div className="edit-modal-content">
              <label>Professional Profile</label>
              
              {/* Text Formatting Toolbar */}
              <div className="formatting-toolbar">
                <button onClick={() => formatText('bold')} title="Bold">
                  <strong>B</strong>
                </button>
                <button onClick={() => formatText('italic')} title="Italic">
                  <em>I</em>
                </button>
                <button onClick={() => formatText('underline')} title="Underline">
                  <u>U</u>
                </button>
                <button title="Bullet List">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                  </svg>
                </button>
                <button title="Link">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                  </svg>
                </button>
                <button className="align-btn active" title="Align Left">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="17" y1="10" x2="3" y2="10"></line>
                    <line x1="21" y1="6" x2="3" y2="6"></line>
                    <line x1="21" y1="14" x2="3" y2="14"></line>
                    <line x1="17" y1="18" x2="3" y2="18"></line>
                  </svg>
                </button>
                <button title="Align Center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="10" x2="6" y2="10"></line>
                    <line x1="21" y1="6" x2="3" y2="6"></line>
                    <line x1="21" y1="14" x2="3" y2="14"></line>
                    <line x1="18" y1="18" x2="6" y2="18"></line>
                  </svg>
                </button>
                <button title="Align Right">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="21" y1="10" x2="7" y2="10"></line>
                    <line x1="21" y1="6" x2="3" y2="6"></line>
                    <line x1="21" y1="14" x2="3" y2="14"></line>
                    <line x1="21" y1="18" x2="7" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Text Area */}
              <textarea
                className="profile-textarea"
                value={editText}
                onChange={handleTextChange}
                placeholder="Master's student in Intelligent Systems Engineering, passionate about technology and software development. Seeking an internship to apply my skills and grow in a collaborative environment."
              />
            </div>

            {/* Done Button */}
            <button className="modal-done-btn" onClick={handleSaveEntry}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;