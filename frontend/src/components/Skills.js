// Skills.js - Updated with Palette Icon
import React, { useState, useEffect } from 'react';
import RichTextEditor from './RichTextEditor';
import { skillAPI, cvAPI } from '../services/api';
import '../css/Education.css';

function Skills({ skillsData, setSkillsData, cvId }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editingHeading, setEditingHeading] = useState(false);
  const [headingText, setHeadingText] = useState('Skills');
  const [draggedItem, setDraggedItem] = useState(null);
  const [entriesOrder, setEntriesOrder] = useState([]);
  
  const [formData, setFormData] = useState({
    skill: '',
    information: '',
    skillLevel: ''
  });

  const skillLevels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'amateur', label: 'Amateur' },
    { value: 'competent', label: 'Competent' },
    { value: 'proficient', label: 'Proficient' },
    { value: 'expert', label: 'Expert' }
  ];

  useEffect(() => {
    if (skillsData) {
      setHeadingText(skillsData.heading || 'Skills');
      
      if (skillsData.entries_order && skillsData.entries_order.length > 0) {
        setEntriesOrder(skillsData.entries_order);
      } else if (skillsData.entries) {
        setEntriesOrder(skillsData.entries.map(e => e.id));
      }
    }
  }, [skillsData]);

  const getOrderedEntries = () => {
    if (!skillsData?.entries) return [];
    
    if (entriesOrder.length === 0) {
      return skillsData.entries;
    }
    
    const entriesMap = {};
    skillsData.entries.forEach(entry => {
      entriesMap[entry.id] = entry;
    });
    
    const ordered = entriesOrder
      .map(id => entriesMap[id])
      .filter(entry => entry !== undefined);
    
    const orderedIds = new Set(entriesOrder);
    const remaining = skillsData.entries.filter(entry => !orderedIds.has(entry.id));
    
    return [...ordered, ...remaining];
  };

  const handleAddEntry = async () => {
    if (!cvId) return;
    
    try {
      const newEntry = await skillAPI.create(cvId, {
        skill: '',
        information: '',
        skill_level: '',
        visible: true,
        order: skillsData?.entries?.length || 0
      });
      
      console.log('✅ Skill entry created:', newEntry);
      
      const newEntries = [...(skillsData?.entries || []), newEntry];
      const newOrder = [...entriesOrder, newEntry.id];
      
      setSkillsData(prev => ({
        ...prev,
        entries: newEntries
      }));
      
      setEntriesOrder(newOrder);
      
      setEditingEntry(newEntry.id);
      setFormData({
        skill: '',
        information: '',
        skillLevel: ''
      });
      
      await saveEntriesOrder(newOrder);
    } catch (error) {
      console.error('❌ Error adding entry:', error);
      if (error.response?.data) {
        console.error('Error details:', error.response.data);
      }
      alert('Failed to add entry. Please try again.');
    }
  };

  const handleEditEntry = (entry) => {
    setEditingEntry(entry.id);
    setFormData({
      skill: entry.skill || '',
      information: entry.information || '',
      skillLevel: entry.skill_level || ''
    });
  };

  const handleSaveEntry = async () => {
    if (!cvId || !editingEntry) return;
    
    try {
      const entry = skillsData.entries.find(e => e.id === editingEntry);
      
      const dataToSave = {
        skill: formData.skill || '',
        information: formData.information || '',
        skill_level: formData.skillLevel || '',
        visible: entry?.visible ?? true,
        order: entry?.order ?? 0
      };
      
      await skillAPI.update(cvId, editingEntry, dataToSave);
      
      setSkillsData(prev => ({
        ...prev,
        entries: prev.entries.map(entry =>
          entry.id === editingEntry
            ? {
                ...entry,
                skill: formData.skill,
                information: formData.information,
                skill_level: formData.skillLevel
              }
            : entry
        )
      }));
      
      setEditingEntry(null);
      
      console.log('✅ Skill entry saved');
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
      await skillAPI.delete(cvId, entryId);
      
      const newEntries = skillsData.entries.filter(entry => entry.id !== entryId);
      const newOrder = entriesOrder.filter(id => id !== entryId);
      
      setSkillsData(prev => ({
        ...prev,
        entries: newEntries
      }));
      
      setEntriesOrder(newOrder);
      
      if (editingEntry === entryId) {
        setEditingEntry(null);
      }
      
      await saveEntriesOrder(newOrder);
      
      console.log('✅ Skill entry deleted');
    } catch (error) {
      console.error('❌ Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const toggleEntryVisibility = async (entryId, e) => {
    e.stopPropagation();
    if (!cvId) return;
    
    const entry = skillsData.entries.find(e => e.id === entryId);
    if (!entry) return;
    
    try {
      await skillAPI.update(cvId, entryId, {
        ...entry,
        visible: !entry.visible
      });
      
      setSkillsData(prev => ({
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
      await cvAPI.updateSkills(cvId, {
        heading: headingText
      });
      
      setSkillsData(prev => ({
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
      await cvAPI.updateSkills(cvId, {
        entries_order: order
      });
      
      setSkillsData(prev => ({
        ...prev,
        entries_order: order
      }));
    } catch (error) {
      console.error('Error saving entries order:', error);
    }
  };

  const handleDragStart = (index) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;
    
    const newOrder = [...entriesOrder];
    const draggedId = newOrder[draggedItem];
    newOrder.splice(draggedItem, 1);
    newOrder.splice(index, 0, draggedId);
    
    setEntriesOrder(newOrder);
    setDraggedItem(index);
  };

  const handleDragEnd = async () => {
    setDraggedItem(null);
    await saveEntriesOrder(entriesOrder);
  };

  const getLevelLabel = (level) => {
    const found = skillLevels.find(l => l.value === level);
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
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
              </svg>
              <h3>{skillsData?.heading || 'Skills'}</h3>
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
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
              </svg>
              <h3>{skillsData?.heading || 'Skills'}</h3>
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
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
            >
              <span className="drag-dots">⋮⋮</span>
              <div className="entry-content">
                <h4 style={{ opacity: entry.visible ? 1 : 0.5 }}>
                  {entry.skill || 'Skill Name'}
                </h4>
                {entry.skill_level && (
                  <p className="school-name">{getLevelLabel(entry.skill_level)}</p>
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
            Add Skill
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
                placeholder="Skills"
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
              <h3>Edit Skill</h3>
              <div className="modal-header-actions">
                <button 
                  className="modal-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    const entry = skillsData.entries.find(e => e.id === editingEntry);
                    if (entry) {
                      toggleEntryVisibility(editingEntry, e);
                    }
                  }}
                  title={skillsData.entries.find(e => e.id === editingEntry)?.visible ? 'Hide from CV' : 'Show in CV'}
                >
                  {skillsData.entries.find(e => e.id === editingEntry)?.visible ? (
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
                  <label>Skill</label>
                  <input
                    type="text"
                    value={formData.skill}
                    onChange={(e) => setFormData({...formData, skill: e.target.value})}
                    placeholder="JavaScript, Python, Project Management..."
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Skill Level (Optional)</label>
                  <select
                    value={formData.skillLevel}
                    onChange={(e) => setFormData({...formData, skillLevel: e.target.value})}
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
                    {skillLevels.map(level => (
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
                  value={formData.information}
                  onChange={(value) => setFormData({...formData, information: value})}
                  placeholder="Add any additional details about this skill..."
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

export default Skills;