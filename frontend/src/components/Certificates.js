// Certificates.js - COMPLETE CODE WITH AWARD ICON
import React, { useState, useEffect } from 'react';
import RichTextEditor from './RichTextEditor';
import { certificateAPI, cvAPI } from '../services/api';
import '../css/Education.css';

function Certificates({ certificatesData, setCertificatesData, cvId }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editingHeading, setEditingHeading] = useState(false);
  const [headingText, setHeadingText] = useState('Certificates');
  const [draggedItem, setDraggedItem] = useState(null);
  const [entriesOrder, setEntriesOrder] = useState([]);
  
  const [formData, setFormData] = useState({
    certificate: '',
    certificateUrl: '',
    additionalInfo: ''
  });

  useEffect(() => {
    if (certificatesData) {
      setHeadingText(certificatesData.heading || 'Certificates');
      
      if (certificatesData.entries_order && certificatesData.entries_order.length > 0) {
        setEntriesOrder(certificatesData.entries_order);
      } else if (certificatesData.entries) {
        setEntriesOrder(certificatesData.entries.map(e => e.id));
      }
    }
  }, [certificatesData]);

  const getOrderedEntries = () => {
    if (!certificatesData?.entries) return [];
    
    if (entriesOrder.length === 0) {
      return certificatesData.entries;
    }
    
    const entriesMap = {};
    certificatesData.entries.forEach(entry => {
      entriesMap[entry.id] = entry;
    });
    
    const ordered = entriesOrder
      .map(id => entriesMap[id])
      .filter(entry => entry !== undefined);
    
    const orderedIds = new Set(entriesOrder);
    const remaining = certificatesData.entries.filter(entry => !orderedIds.has(entry.id));
    
    return [...ordered, ...remaining];
  };

  const handleAddEntry = async () => {
    if (!cvId) return;
    
    try {
      const newEntry = await certificateAPI.create(cvId, {
        certificate: '',
        certificate_url: '',
        additional_info: '',
        visible: true,
        order: certificatesData?.entries?.length || 0
      });
      
      const newEntries = [...(certificatesData?.entries || []), newEntry];
      const newOrder = [...entriesOrder, newEntry.id];
      
      setCertificatesData(prev => ({
        ...prev,
        entries: newEntries,
        entries_order: newOrder
      }));
      
      setEntriesOrder(newOrder);
      
      setEditingEntry(newEntry.id);
      setFormData({
        certificate: '',
        certificateUrl: '',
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
      certificate: entry.certificate || '',
      certificateUrl: entry.certificate_url || '',
      additionalInfo: entry.additional_info || ''
    });
  };

  const handleSaveEntry = async () => {
    if (!cvId || !editingEntry) return;
    
    try {
      const entry = certificatesData.entries.find(e => e.id === editingEntry);
      
      const dataToSave = {
        certificate: formData.certificate || '',
        additional_info: formData.additionalInfo || '',
        visible: entry?.visible ?? true,
        order: entry?.order ?? 0
      };
      
      if (formData.certificateUrl && formData.certificateUrl.trim() !== '') {
        dataToSave.certificate_url = formData.certificateUrl;
      }
      
      await certificateAPI.update(cvId, editingEntry, dataToSave);
      
      setCertificatesData(prev => ({
        ...prev,
        entries: prev.entries.map(entry =>
          entry.id === editingEntry
            ? {
                ...entry,
                certificate: formData.certificate,
                certificate_url: formData.certificateUrl,
                additional_info: formData.additionalInfo
              }
            : entry
        )
      }));
      
      setEditingEntry(null);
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
      await certificateAPI.delete(cvId, entryId);
      
      const newEntries = certificatesData.entries.filter(entry => entry.id !== entryId);
      const newOrder = entriesOrder.filter(id => id !== entryId);
      
      setCertificatesData(prev => ({
        ...prev,
        entries: newEntries,
        entries_order: newOrder
      }));
      
      setEntriesOrder(newOrder);
      
      if (editingEntry === entryId) {
        setEditingEntry(null);
      }
      
      await saveEntriesOrder(newOrder);
    } catch (error) {
      console.error('❌ Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const toggleEntryVisibility = async (entryId, e) => {
    e.stopPropagation();
    if (!cvId) return;
    
    const entry = certificatesData.entries.find(e => e.id === entryId);
    if (!entry) return;
    
    try {
      await certificateAPI.update(cvId, entryId, {
        certificate: entry.certificate,
        certificate_url: entry.certificate_url || '',
        additional_info: entry.additional_info || '',
        visible: !entry.visible,
        order: entry.order
      });
      
      setCertificatesData(prev => ({
        ...prev,
        entries: prev.entries.map(e =>
          e.id === entryId
            ? { ...e, visible: !e.visible }
            : e
        )
      }));
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const handleSaveHeading = async () => {
    if (!cvId) return;
    
    try {
      await cvAPI.updateCertificates(cvId, {
        heading: headingText
      });
      
      setCertificatesData(prev => ({
        ...prev,
        heading: headingText
      }));
      
      setEditingHeading(false);
    } catch (error) {
      console.error('Error saving heading:', error);
      alert('Failed to save heading');
    }
  };

  const saveEntriesOrder = async (order) => {
    if (!cvId) return;
    
    try {
      await cvAPI.updateCertificates(cvId, {
        entries_order: order
      });
      
      setCertificatesData(prev => ({
        ...prev,
        entries_order: order
      }));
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

  const orderedEntries = getOrderedEntries();

  // Award Icon SVG Component
  const AwardIcon = () => (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="7"></circle>
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
    </svg>
  );

  return (
    <div className="education-container">
      {!isExpanded ? (
        <div className="education-collapsed" onClick={() => setIsExpanded(true)}>
          <div className="education-header-collapsed">
            <div className="education-icon-title">
              <span className="education-icon">
                <AwardIcon />
              </span>
              <h3>{certificatesData?.heading || 'Certificates'}</h3>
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
              <span className="education-icon">
                <AwardIcon />
              </span>
              <h3>{certificatesData?.heading || 'Certificates'}</h3>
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
                  {entry.certificate || 'Certificate Name'}
                </h4>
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
            Add Certificate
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
                placeholder="Certificates"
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
              <h3>Edit Certificate</h3>
              <div className="modal-header-actions">
                <button 
                  className="modal-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleEntryVisibility(editingEntry, e);
                  }}
                  title={certificatesData.entries.find(e => e.id === editingEntry)?.visible ? 'Hide from CV' : 'Show in CV'}
                >
                  {certificatesData.entries.find(e => e.id === editingEntry)?.visible ? (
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
                  <label>Certificate Name</label>
                  <input
                    type="text"
                    value={formData.certificate}
                    onChange={(e) => setFormData({...formData, certificate: e.target.value})}
                    placeholder="AWS Certified Solutions Architect"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Certificate URL (Optional)</label>
                  <input
                    type="url"
                    value={formData.certificateUrl}
                    onChange={(e) => setFormData({...formData, certificateUrl: e.target.value})}
                    placeholder="https://www.credential.net/..."
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Additional Information (Optional)</label>
                <RichTextEditor
                  value={formData.additionalInfo}
                  onChange={(value) => setFormData({...formData, additionalInfo: value})}
                  placeholder="Add details about the issuing organization, date received, expiration date, etc..."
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

export default Certificates;