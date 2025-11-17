// Projects.js - Updated with Folder Icon
import React, { useState, useEffect } from 'react';
import RichTextEditor from './RichTextEditor';
import { projectAPI, cvAPI } from '../services/api';
import '../css/Education.css';

function Projects({ projectsData, setProjectsData, cvId }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editingHeading, setEditingHeading] = useState(false);
  const [headingText, setHeadingText] = useState('Projects');
  const [draggedItem, setDraggedItem] = useState(null);
  const [entriesOrder, setEntriesOrder] = useState([]);
  
  const [formData, setFormData] = useState({
    projectTitle: '',
    projectUrl: '',
    subtitle: '',
    startDate: '',
    endDate: '',
    isOngoing: false,
    description: ''
  });

  useEffect(() => {
    if (projectsData) {
      setHeadingText(projectsData.heading || 'Projects');
      
      if (projectsData.entries_order && projectsData.entries_order.length > 0) {
        setEntriesOrder(projectsData.entries_order);
      } else if (projectsData.entries) {
        setEntriesOrder(projectsData.entries.map(e => e.id));
      }
    }
  }, [projectsData]);

  const getOrderedEntries = () => {
    if (!projectsData?.entries) return [];
    
    if (entriesOrder.length === 0) {
      return projectsData.entries;
    }
    
    const entriesMap = {};
    projectsData.entries.forEach(entry => {
      entriesMap[entry.id] = entry;
    });
    
    const ordered = entriesOrder
      .map(id => entriesMap[id])
      .filter(entry => entry !== undefined);
    
    const orderedIds = new Set(entriesOrder);
    const remaining = projectsData.entries.filter(entry => !orderedIds.has(entry.id));
    
    return [...ordered, ...remaining];
  };

  const handleAddEntry = async () => {
    if (!cvId) return;
    
    try {
      const newEntry = await projectAPI.create(cvId, {
        project_title: '',
        project_url: '',
        subtitle: '',
        start_date: null,
        end_date: null,
        is_ongoing: false,
        description: '',
        visible: true,
        order: projectsData?.entries?.length || 0
      });
      
      console.log('✅ Project entry created:', newEntry);
      
      const newEntries = [...(projectsData?.entries || []), newEntry];
      const newOrder = [...entriesOrder, newEntry.id];
      
      setProjectsData(prev => ({
        ...prev,
        entries: newEntries,
        entries_order: newOrder
      }));
      
      setEntriesOrder(newOrder);
      
      setEditingEntry(newEntry.id);
      setFormData({
        projectTitle: '',
        projectUrl: '',
        subtitle: '',
        startDate: '',
        endDate: '',
        isOngoing: false,
        description: ''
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
      projectTitle: entry.project_title || '',
      projectUrl: entry.project_url || '',
      subtitle: entry.subtitle || '',
      startDate: entry.start_date || '',
      endDate: entry.end_date || '',
      isOngoing: entry.is_ongoing || false,
      description: entry.description || ''
    });
  };

  const handleSaveEntry = async () => {
    if (!cvId || !editingEntry) return;
    
    try {
      const entry = projectsData.entries.find(e => e.id === editingEntry);
      
      const dataToSave = {
        project_title: formData.projectTitle || '',
        subtitle: formData.subtitle || '',
        start_date: formData.startDate || null,
        end_date: formData.isOngoing ? null : (formData.endDate || null),
        is_ongoing: formData.isOngoing,
        description: formData.description || '',
        visible: entry?.visible ?? true,
        order: entry?.order ?? 0
      };
      
      if (formData.projectUrl && formData.projectUrl.trim() !== '') {
        dataToSave.project_url = formData.projectUrl;
      }
      
      await projectAPI.update(cvId, editingEntry, dataToSave);
      
      setProjectsData(prev => ({
        ...prev,
        entries: prev.entries.map(entry =>
          entry.id === editingEntry
            ? {
                ...entry,
                project_title: formData.projectTitle,
                project_url: formData.projectUrl,
                subtitle: formData.subtitle,
                start_date: formData.startDate,
                end_date: formData.isOngoing ? null : formData.endDate,
                is_ongoing: formData.isOngoing,
                description: formData.description
              }
            : entry
        )
      }));
      
      setEditingEntry(null);
      
      console.log('✅ Project entry saved');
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
      await projectAPI.delete(cvId, entryId);
      
      const newEntries = projectsData.entries.filter(entry => entry.id !== entryId);
      const newOrder = entriesOrder.filter(id => id !== entryId);
      
      setProjectsData(prev => ({
        ...prev,
        entries: newEntries,
        entries_order: newOrder
      }));
      
      setEntriesOrder(newOrder);
      
      if (editingEntry === entryId) {
        setEditingEntry(null);
      }
      
      await saveEntriesOrder(newOrder);
      
      console.log('✅ Project entry deleted');
    } catch (error) {
      console.error('❌ Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const toggleEntryVisibility = async (entryId, e) => {
    e.stopPropagation();
    if (!cvId) return;
    
    const entry = projectsData.entries.find(e => e.id === entryId);
    if (!entry) return;
    
    try {
      await projectAPI.update(cvId, entryId, {
        project_title: entry.project_title,
        project_url: entry.project_url || '',
        subtitle: entry.subtitle || '',
        start_date: entry.start_date || null,
        end_date: entry.end_date || null,
        is_ongoing: entry.is_ongoing || false,
        description: entry.description || '',
        visible: !entry.visible,
        order: entry.order
      });
      
      setProjectsData(prev => ({
        ...prev,
        entries: prev.entries.map(e =>
          e.id === entryId
            ? { ...e, visible: !e.visible }
            : e
        )
      }));
      
      console.log('✅ Project visibility toggled');
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const handleSaveHeading = async () => {
    if (!cvId) return;
    
    try {
      await cvAPI.updateProjects(cvId, {
        heading: headingText
      });
      
      setProjectsData(prev => ({
        ...prev,
        heading: headingText
      }));
      
      setEditingHeading(false);
      console.log('✅ Projects heading saved:', headingText);
    } catch (error) {
      console.error('Error saving heading:', error);
      alert('Failed to save heading');
    }
  };

  const saveEntriesOrder = async (order) => {
    if (!cvId) return;
    
    try {
      await cvAPI.updateProjects(cvId, {
        entries_order: order
      });
      
      setProjectsData(prev => ({
        ...prev,
        entries_order: order
      }));
      
      console.log('✅ Projects order saved:', order);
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

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const orderedEntries = getOrderedEntries();

  return (
    <div className="education-container">
      {!isExpanded ? (
        <div className="education-collapsed" onClick={() => setIsExpanded(true)}>
          <div className="education-header-collapsed">
            <div className="education-icon-title">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="education-icon">
                <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/>
              </svg>
              <h3>{projectsData?.heading || 'Projects'}</h3>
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
                <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/>
              </svg>
              <h3>{projectsData?.heading || 'Projects'}</h3>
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
                  {entry.project_title || 'Project Title'}
                </h4>
                {entry.subtitle && <p className="school-name">{entry.subtitle}</p>}
                {(entry.start_date || entry.end_date || entry.is_ongoing) && (
                  <p className="date-range">
                    {entry.start_date ? formatDate(entry.start_date) : 'Start'} - {entry.is_ongoing ? 'Ongoing' : (entry.end_date ? formatDate(entry.end_date) : 'End')}
                  </p>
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
            Add Project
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
                placeholder="Projects"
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
              <h3>Edit Project</h3>
              <div className="modal-header-actions">
                <button 
                  className="modal-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleEntryVisibility(editingEntry, e);
                  }}
                  title={projectsData.entries.find(e => e.id === editingEntry)?.visible ? 'Hide from CV' : 'Show in CV'}
                >
                  {projectsData.entries.find(e => e.id === editingEntry)?.visible ? (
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
                  <label>Project Title</label>
                  <input
                    type="text"
                    value={formData.projectTitle}
                    onChange={(e) => setFormData({...formData, projectTitle: e.target.value})}
                    placeholder="E-commerce Platform"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Subtitle (Optional)</label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
                    placeholder="Personal Project, Freelance, etc."
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Project URL (Optional)</label>
                  <input
                    type="url"
                    value={formData.projectUrl}
                    onChange={(e) => setFormData({...formData, projectUrl: e.target.value})}
                    placeholder="https://github.com/username/project"
                  />
                </div>
              </div>

              <div className="form-row-split">
                <div className="form-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    disabled={formData.isOngoing}
                  />
                </div>
              </div>

              <div className="form-checkbox">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.isOngoing}
                    onChange={(e) => setFormData({...formData, isOngoing: e.target.checked})}
                  />
                  This project is ongoing
                </label>
              </div>

              <div className="form-group">
                <label>Description (Optional)</label>
                <RichTextEditor
                  value={formData.description}
                  onChange={(value) => setFormData({...formData, description: value})}
                  placeholder="Describe the project, technologies used, your role, and key achievements..."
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

export default Projects;