// Languages.js - UPDATED WITH GLOBE ICON
import React, { useState, useEffect } from 'react';
import RichTextEditor from './RichTextEditor';
import { languageAPI, cvAPI } from '../services/api';
import '../css/Education.css';

function Languages({ languagesData, setLanguagesData, cvId }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editingHeading, setEditingHeading] = useState(false);
  const [headingText, setHeadingText] = useState('Languages');
  const [draggedItem, setDraggedItem] = useState(null);
  const [entriesOrder, setEntriesOrder] = useState([]);
  
  const [formData, setFormData] = useState({
    language: '',
    languageLevel: '',
    additionalInfo: ''
  });

  const languageLevels = [
    { value: 'basic', label: 'Basic' },
    { value: 'conversational', label: 'Conversational' },
    { value: 'proficient', label: 'Proficient' },
    { value: 'fluent', label: 'Fluent' },
    { value: 'native', label: 'Native/Bilingual' }
  ];

  useEffect(() => {
    if (languagesData) {
      setHeadingText(languagesData.heading || 'Languages');
      
      if (languagesData.entries_order && languagesData.entries_order.length > 0) {
        setEntriesOrder(languagesData.entries_order);
      } else if (languagesData.entries) {
        setEntriesOrder(languagesData.entries.map(e => e.id));
      }
    }
  }, [languagesData]);

  const getOrderedEntries = () => {
    if (!languagesData?.entries) return [];
    
    if (entriesOrder.length === 0) {
      return languagesData.entries;
    }
    
    const entriesMap = {};
    languagesData.entries.forEach(entry => {
      entriesMap[entry.id] = entry;
    });
    
    const ordered = entriesOrder
      .map(id => entriesMap[id])
      .filter(entry => entry !== undefined);
    
    const orderedIds = new Set(entriesOrder);
    const remaining = languagesData.entries.filter(entry => !orderedIds.has(entry.id));
    
    return [...ordered, ...remaining];
  };

  const handleAddEntry = async () => {
    if (!cvId) return;
    
    try {
      const newEntry = await languageAPI.create(cvId, {
        language: '',
        language_level: '',
        additional_info: '',
        visible: true,
        order: languagesData?.entries?.length || 0
      });
      
      console.log('✅ Language entry created:', newEntry);
      
      const newEntries = [...(languagesData?.entries || []), newEntry];
      const newOrder = [...entriesOrder, newEntry.id];
      
      setLanguagesData(prev => ({
        ...prev,
        entries: newEntries,
        entries_order: newOrder
      }));
      
      setEntriesOrder(newOrder);
      
      setEditingEntry(newEntry.id);
      setFormData({
        language: '',
        languageLevel: '',
        additionalInfo: ''
      });
      
      await saveEntriesOrder(newOrder);
    } catch (error) {
      console.error('❌ Error adding entry:', error);
      alert('Failed to add entry. Please try again.');
    }
  };

  const handleEditEntry = (entry) => {
    setEditingEntry(entry.id);
    setFormData({
      language: entry.language || '',
      languageLevel: entry.language_level || '',
      additionalInfo: entry.additional_info || ''
    });
  };

  const handleSaveEntry = async () => {
    if (!cvId || !editingEntry) return;
    
    try {
      const entry = languagesData.entries.find(e => e.id === editingEntry);
      
      const dataToSave = {
        language: formData.language || '',
        language_level: formData.languageLevel || '',
        additional_info: formData.additionalInfo || '',
        visible: entry?.visible ?? true,
        order: entry?.order ?? 0
      };
      
      await languageAPI.update(cvId, editingEntry, dataToSave);
      
      setLanguagesData(prev => ({
        ...prev,
        entries: prev.entries.map(entry =>
          entry.id === editingEntry
            ? {
                ...entry,
                language: formData.language,
                language_level: formData.languageLevel,
                additional_info: formData.additionalInfo
              }
            : entry
        )
      }));
      
      setEditingEntry(null);
      
      console.log('✅ Language entry saved');
    } catch (error) {
      console.error('❌ Error saving entry:', error);
      alert('Failed to save entry. Please try again.');
    }
  };

  const handleDeleteEntry = async (entryId) => {
    if (!cvId) return;
    
    if (!window.confirm('Are you sure you want to delete this entry?')) {
      return;
    }
    
    try {
      await languageAPI.delete(cvId, entryId);
      
      const newEntries = languagesData.entries.filter(entry => entry.id !== entryId);
      const newOrder = entriesOrder.filter(id => id !== entryId);
      
      setLanguagesData(prev => ({
        ...prev,
        entries: newEntries,
        entries_order: newOrder
      }));
      
      setEntriesOrder(newOrder);
      
      if (editingEntry === entryId) {
        setEditingEntry(null);
      }
      
      await saveEntriesOrder(newOrder);
      
      console.log('✅ Language entry deleted');
    } catch (error) {
      console.error('❌ Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const toggleEntryVisibility = async (entryId, e) => {
    e.stopPropagation();
    if (!cvId) return;
    
    const entry = languagesData.entries.find(e => e.id === entryId);
    if (!entry) return;
    
    try {
      await languageAPI.update(cvId, entryId, {
        language: entry.language,
        language_level: entry.language_level || '',
        additional_info: entry.additional_info || '',
        visible: !entry.visible,
        order: entry.order
      });
      
      setLanguagesData(prev => ({
        ...prev,
        entries: prev.entries.map(e =>
          e.id === entryId
            ? { ...e, visible: !e.visible }
            : e
        )
      }));
      
      console.log('✅ Language visibility toggled');
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const handleSaveHeading = async () => {
    if (!cvId) return;
    
    try {
      await cvAPI.updateLanguages(cvId, {
        heading: headingText
      });
      
      setLanguagesData(prev => ({
        ...prev,
        heading: headingText
      }));
      
      setEditingHeading(false);
      console.log('✅ Languages heading saved:', headingText);
    } catch (error) {
      console.error('Error saving heading:', error);
      alert('Failed to save heading');
    }
  };

  const saveEntriesOrder = async (order) => {
    if (!cvId) return;
    
    try {
      await cvAPI.updateLanguages(cvId, {
        entries_order: order
      });
      
      setLanguagesData(prev => ({
        ...prev,
        entries_order: order
      }));
      
      console.log('✅ Languages order saved:', order);
    } catch (error) {
      console.error('Error saving entries order:', error);
    }
  };

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    if (draggedItem === null || draggedItem === index) return;
    
    const newOrder = [...entriesOrder];
    const draggedId = newOrder[draggedItem];
    newOrder.splice(draggedItem, 1);
    newOrder.splice(index, 0, draggedId);
    
    setEntriesOrder(newOrder);
    setDraggedItem(index);
  };

  const handleDragEnd = async () => {
    if (draggedItem !== null) {
      await saveEntriesOrder(entriesOrder);
    }
    setDraggedItem(null);
  };

  const getLevelLabel = (level) => {
    const found = languageLevels.find(l => l.value === level);
    return found ? found.label : '';
  };

  const orderedEntries = getOrderedEntries();

  return (
    <div className="education-container">
      {!isExpanded ? (
        <div className="education-collapsed" onClick={() => setIsExpanded(true)}>
          <div className="education-header-collapsed">
            <div className="education-icon-title">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="education-icon">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
              </svg>
              <h3>{languagesData?.heading || 'Languages'}</h3>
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
        <div className="education-expanded">
          <div className="education-header-expanded">
            <div className="education-icon-title">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="education-icon">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
              </svg>
              <h3>{languagesData?.heading || 'Languages'}</h3>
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

          {orderedEntries.map((entry, index) => (
            <div 
              key={entry.id} 
              className="education-entry" 
              onClick={() => handleEditEntry(entry)}
              draggable={true}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              style={{ cursor: 'move' }}
            >
              <span className="drag-dots">⋮⋮</span>
              <div className="entry-content">
                <h4 style={{ opacity: entry.visible ? 1 : 0.5 }}>
                  {entry.language || 'Language Name'}
                </h4>
                {entry.language_level && (
                  <p className="school-name">{getLevelLabel(entry.language_level)}</p>
                )}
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

          <button className="add-entry-btn" onClick={handleAddEntry}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Language
          </button>
        </div>
      )}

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
                onChange={(e) => setHeadingText(e.target.value)}
                placeholder="Languages"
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

      {editingEntry !== null && (
        <div className="edit-modal-overlay" onClick={() => setEditingEntry(null)}>
          <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="edit-modal-header">
              <h3>Edit Language</h3>
              <div className="modal-header-actions">
                <button 
                  className="modal-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleEntryVisibility(editingEntry, e);
                  }}
                  title={languagesData.entries.find(e => e.id === editingEntry)?.visible ? 'Hide from CV' : 'Show in CV'}
                >
                  {languagesData.entries.find(e => e.id === editingEntry)?.visible ? (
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
              <div className="form-row">
                <div className="form-group">
                  <label>Language</label>
                  <input
                    type="text"
                    value={formData.language}
                    onChange={(e) => setFormData({...formData, language: e.target.value})}
                    placeholder="English, French, Spanish..."
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Language Level (Optional)</label>
                  <select
                    value={formData.languageLevel}
                    onChange={(e) => setFormData({...formData, languageLevel: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: '#fff'
                    }}
                  >
                    <option value="">Select level...</option>
                    {languageLevels.map(level => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Additional Information (Optional)</label>
                <RichTextEditor
                  value={formData.additionalInfo}
                  onChange={(value) => setFormData({...formData, additionalInfo: value})}
                  placeholder="Add any additional details about this language (certifications, years of study, etc)..."
                />
              </div>
            </div>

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

export default Languages;
