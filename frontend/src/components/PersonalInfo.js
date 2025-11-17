// PersonalInfo.js - Updated with new collapsed design
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Heart, Car, Edit2 } from 'lucide-react';
import { cvAPI } from '../services/api';

function PersonalInfo({ personalData, setPersonalData, fieldsOrder, setFieldsOrder, cvId }) {
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [tempPhoto, setTempPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [linkModals, setLinkModals] = useState({
    linkedin: false,
    website: false,
    github: false
  });
  const [tempLinks, setTempLinks] = useState({
    linkedin: '',
    website: '',
    github: ''
  });
  const [selectedFields, setSelectedFields] = useState([]);

  const allAvailableFields = [
    { key: 'phone', label: 'Phone', icon: Phone, hasLink: false, required: true },
    { key: 'email', label: 'Email', icon: Mail, hasLink: false, required: true },
    { key: 'location', label: 'Location', icon: MapPin, hasLink: false },
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, hasLink: true },
    { key: 'website', label: 'Website', icon: Globe, hasLink: true },
    { key: 'github', label: 'GitHub', icon: Github, hasLink: true },
    { key: 'nationality', label: 'Nationality', icon: Flag, hasLink: false },
    { key: 'dateOfBirth', label: 'Date of Birth', icon: Calendar, hasLink: false },
    { key: 'disability', label: 'Disability', icon: Heart, hasLink: false },
    { key: 'drivingLicense', label: 'Driving License', icon: Car, hasLink: false }
  ];

  useEffect(() => {
    const loadPersonalInfo = async () => {
      if (!cvId) return;
      
      try {
        const response = await cvAPI.getPersonalInfo(cvId);
        const data = response.data;
        
        setPersonalData({
          fullName: data.full_name || '',
          professionalTitle: data.professional_title || '',
          phone: data.phone || '',
          email: data.email || '',
          location: data.location || '',
          photo: data.photo || null,
          linkedin: data.linkedin || '',
          linkedinUrl: data.linkedin_url || '',
          website: data.website || '',
          websiteUrl: data.website_url || '',
          github: data.github || '',
          githubUrl: data.github_url || '',
          nationality: data.nationality || '',
          dateOfBirth: data.date_of_birth || '',
          disability: data.disability || '',
          drivingLicense: data.driving_license || ''
        });
        
        if (data.fields_order && data.fields_order.length > 0) {
          let loadedFields = data.fields_order;
          if (!loadedFields.includes('phone')) {
            loadedFields = ['phone', ...loadedFields];
          }
          if (!loadedFields.includes('email')) {
            const phoneIndex = loadedFields.indexOf('phone');
            loadedFields.splice(phoneIndex + 1, 0, 'email');
          }
          setSelectedFields(loadedFields);
          setFieldsOrder(loadedFields);
        } else {
          const defaultFields = ['phone', 'email', 'location'];
          setSelectedFields(defaultFields);
          setFieldsOrder(defaultFields);
        }
      } catch (error) {
        console.error('Error loading personal info:', error);
      }
    };
    
    loadPersonalInfo();
  }, [cvId]);

  useEffect(() => {
    if (fieldsOrder && fieldsOrder.length > 0) {
      setSelectedFields(fieldsOrder);
    }
  }, [fieldsOrder]);

  const handleChange = (field, value) => {
    setPersonalData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setTempPhoto(url);
      setPhotoFile(file);
    }
  };

  const handlePhotoSave = async () => {
    if (!photoFile) {
      setPersonalData(prev => ({ ...prev, photo: tempPhoto }));
      setShowPhotoModal(false);
      return;
    }

    try {
      setUploadingPhoto(true);
      const formData = new FormData();
      formData.append('photo', photoFile);
      
      await cvAPI.updatePersonalInfoPhoto(cvId, formData);
      setPersonalData(prev => ({ ...prev, photo: tempPhoto }));
      setShowPhotoModal(false);
      setPhotoFile(null);
    } catch (error) {
      console.error('Error saving photo:', error);
      alert('Error saving photo');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handlePhotoDelete = async () => {
    try {
      await cvAPI.updatePersonalInfo(cvId, { photo: null });
    } catch (error) {
      console.error('Error deleting photo:', error);
    }
    
    setTempPhoto(null);
    setPhotoFile(null);
    setPersonalData(prev => ({ ...prev, photo: null }));
    setShowPhotoModal(false);
  };

  const handleDragStart = (index) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;
    
    const newOrder = [...selectedFields];
    const draggedField = newOrder[draggedItem];
    newOrder.splice(draggedItem, 1);
    newOrder.splice(index, 0, draggedField);
    
    setSelectedFields(newOrder);
    setFieldsOrder(newOrder);
    setDraggedItem(index);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const toggleFieldSelection = (fieldKey) => {
    const field = getFieldConfig(fieldKey);
    if (field && field.required) return;
    
    if (selectedFields.includes(fieldKey)) {
      const newSelectedFields = selectedFields.filter(f => f !== fieldKey);
      setSelectedFields(newSelectedFields);
      setFieldsOrder(newSelectedFields);
    } else {
      const newSelectedFields = [...selectedFields, fieldKey];
      setSelectedFields(newSelectedFields);
      setFieldsOrder(newSelectedFields);
    }
  };

  const openLinkModal = (field) => {
    setTempLinks(prev => ({ ...prev, [field]: personalData[`${field}Url`] || '' }));
    setLinkModals(prev => ({ ...prev, [field]: true }));
  };

  const saveLinkUrl = (field) => {
    setPersonalData(prev => ({ ...prev, [`${field}Url`]: tempLinks[field] }));
    setLinkModals(prev => ({ ...prev, [field]: false }));
  };

  const handleSave = async () => {
    if (!cvId) return;
    
    try {
      setSaveStatus('saving');
      const dataToSave = {
        full_name: personalData.fullName || '',
        professional_title: personalData.professionalTitle || '',
        phone: personalData.phone || '',
        email: personalData.email || '',
        location: personalData.location || '',
        linkedin: personalData.linkedin || '',
        linkedin_url: personalData.linkedinUrl || '',
        website: personalData.website || '',
        website_url: personalData.websiteUrl || '',
        github: personalData.github || '',
        github_url: personalData.githubUrl || '',
        nationality: personalData.nationality || '',
        date_of_birth: personalData.dateOfBirth || null,
        disability: personalData.disability || '',
        driving_license: personalData.drivingLicense || '',
        fields_order: selectedFields
      };

      await cvAPI.updatePersonalInfo(cvId, dataToSave);
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus(null);
        setIsExpanded(false);
      }, 1500);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Error saving personal information');
      setSaveStatus(null);
    }
  };

  const getFieldConfig = (fieldKey) => {
    return allAvailableFields.find(f => f.key === fieldKey);
  };

  const getFieldIcon = (fieldKey) => {
    const field = getFieldConfig(fieldKey);
    if (!field) return null;
    const IconComponent = field.icon;
    return <IconComponent size={20} className="text-gray-500" />;
  };

  return (
    <div style={styles.container}>
      {!isExpanded ? (
        <div 
          style={styles.collapsedView}
          onClick={() => setIsExpanded(true)}
        >
          <button 
            style={styles.editButton}
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          
          <div style={styles.collapsedContent}>
            <div style={styles.collapsedInfo}>
              <h2 style={styles.collapsedName}>
                {personalData.fullName || 'Your Name'}
              </h2>
              
              <div style={styles.collapsedFields}>
                {/* Only show email, phone, and location */}
                {personalData.email && (
                  <div style={styles.collapsedField}>
                    <Mail size={20} style={{ color: '#6b7280', flexShrink: 0 }} />
                    <span style={styles.fieldValue}>{personalData.email}</span>
                  </div>
                )}
                {personalData.phone && (
                  <div style={styles.collapsedField}>
                    <Phone size={20} style={{ color: '#6b7280', flexShrink: 0 }} />
                    <span style={styles.fieldValue}>{personalData.phone}</span>
                  </div>
                )}
                {personalData.location && (
                  <div style={styles.collapsedField}>
                    <MapPin size={20} style={{ color: '#6b7280', flexShrink: 0 }} />
                    <span style={styles.fieldValue}>{personalData.location}</span>
                  </div>
                )}
              </div>
            </div>

            <div 
              style={styles.collapsedPhoto}
            >
              {personalData.photo ? (
                <img 
                  src={personalData.photo} 
                  alt="Profile" 
                  style={styles.photoImage}
                />
              ) : (
                <div style={styles.photoPlaceholder}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#adb5bd" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div style={styles.formSection}>
          <div style={styles.namePhotoRow}>
            <div style={styles.leftFields}>
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Full name</label>
                <input
                  type="text"
                  value={personalData.fullName || ''}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Full Name"
                  style={styles.input}
                />
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.label}>Professional title</label>
                <input
                  type="text"
                  value={personalData.professionalTitle || ''}
                  onChange={(e) => handleChange('professionalTitle', e.target.value)}
                  placeholder="Job Title"
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.photoSection}>
              <label style={styles.label}>Photo</label>
              <div 
                style={styles.photoCircle}
                onClick={() => setShowPhotoModal(true)}
              >
                {personalData.photo ? (
                  <img src={personalData.photo} alt="Profile" style={styles.photoImg} />
                ) : (
                  <div style={styles.uploadPlaceholder}>📷</div>
                )}
              </div>
            </div>
          </div>

          <div style={styles.draggableFields}>
            {selectedFields.map((fieldKey, index) => {
              const field = getFieldConfig(fieldKey);
              if (!field) return null;
              const IconComponent = field.icon;
              
              return (
                <div
                  key={fieldKey}
                  style={styles.draggableField}
                  draggable={true}
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                >
                  <label style={styles.fieldLabel}>
                    {field.label}
                    {field.required && <span style={styles.required}> (required)</span>}
                  </label>
                  <div style={styles.inputWrapper}>
                    <IconComponent size={18} className="text-gray-400" />
                    <input
                      type={fieldKey === 'dateOfBirth' ? 'date' : fieldKey === 'email' ? 'email' : 'text'}
                      value={personalData[fieldKey] || ''}
                      onChange={(e) => handleChange(fieldKey, e.target.value)}
                      placeholder={`Enter your ${field.label.toLowerCase()}`}
                      style={styles.wrapperInput}
                    />
                    {field.hasLink && (
                      <button style={styles.linkBtn} onClick={() => openLinkModal(fieldKey)}>
                        🔗 Link
                      </button>
                    )}
                    <span style={styles.dragHandle}>⇅</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={styles.addDetailsSection}>
            <h4 style={styles.addDetailsTitle}>Add Details</h4>
            <div style={styles.fieldChips}>
              {allAvailableFields
                .filter(field => !field.required)
                .map(field => (
                  <button
                    key={field.key}
                    style={{
                      ...styles.fieldChip,
                      ...(selectedFields.includes(field.key) ? styles.fieldChipSelected : {})
                    }}
                    onClick={() => toggleFieldSelection(field.key)}
                  >
                    <span>{selectedFields.includes(field.key) ? '✓' : '+'}</span>
                    {field.label}
                  </button>
                ))}
            </div>
          </div>

          <button 
            style={{
              ...styles.doneBtn,
              ...(saveStatus === 'saving' ? styles.doneBtnDisabled : {})
            }}
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
          >
            {saveStatus === 'saving' ? '⏳ Saving...' : saveStatus === 'success' ? '✓ Saved!' : '✓ Done'}
          </button>
        </div>
      )}

      {showPhotoModal && (
        <div style={styles.modalOverlay} onClick={() => setShowPhotoModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3>Upload Photo</h3>
              <button style={styles.closeBtn} onClick={() => setShowPhotoModal(false)}>✕</button>
            </div>
            
            {tempPhoto && (
              <div style={styles.photoPreview}>
                <img src={tempPhoto} alt="Preview" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
            )}
            
            <label style={styles.fileLabel}>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                style={{display: 'none'}}
              />
              <span style={styles.fileButton}>
                {uploadingPhoto ? '⏳ Uploading...' : '📁 Choose Image'}
              </span>
            </label>
            
            <div style={styles.modalButtons}>
              <button 
                style={{...styles.saveBtn, ...(uploadingPhoto ? styles.disabled : {})}}
                onClick={handlePhotoSave}
                disabled={uploadingPhoto}
              >
                {uploadingPhoto ? 'Uploading...' : 'Save'}
              </button>
              <button 
                style={{...styles.deleteBtn, ...(uploadingPhoto ? styles.disabled : {})}}
                onClick={handlePhotoDelete}
                disabled={uploadingPhoto}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {(linkModals.linkedin || linkModals.website || linkModals.github) && (
        <div style={styles.modalOverlay} onClick={() => setLinkModals({ linkedin: false, website: false, github: false })}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3>
                Add {linkModals.linkedin ? 'LinkedIn' : linkModals.website ? 'Website' : 'GitHub'} URL
              </h3>
              <button 
                style={styles.closeBtn}
                onClick={() => setLinkModals({ linkedin: false, website: false, github: false })}
              >
                ✕
              </button>
            </div>
            
            <div style={styles.fieldGroup}>
              <label style={styles.label}>URL</label>
              <input
                type="url"
                value={tempLinks[linkModals.linkedin ? 'linkedin' : linkModals.website ? 'website' : 'github']}
                onChange={(e) => setTempLinks(prev => ({ 
                  ...prev, 
                  [linkModals.linkedin ? 'linkedin' : linkModals.website ? 'website' : 'github']: e.target.value 
                }))}
                placeholder="https://example.com"
                style={styles.input}
              />
            </div>
            
            <div style={styles.modalButtons}>
              <button 
                style={styles.saveBtn}
                onClick={() => saveLinkUrl(linkModals.linkedin ? 'linkedin' : linkModals.website ? 'website' : 'github')}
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

const styles = {
  container: {
    background: '#fff',
    borderRadius: '16px',
    border: '1px solid #f0f0f0',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  collapsedView: {
    padding: '32px',
    position: 'relative',
    minHeight: '180px',
    cursor: 'pointer',
    transition: 'background 0.2s ease',
  },
  editButton: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: 'none',
    background: 'linear-gradient(135deg, #ff1493 0%, #ff69b4 100%)',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(255, 20, 147, 0.3)',
    transition: 'all 0.2s ease',
  },
  collapsedContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '32px',
  },
  collapsedInfo: {
    flex: 1,
  },
  collapsedName: {
    fontSize: '28px',
    fontWeight: '700',
    margin: '0 0 24px 0',
    color: '#1a1a1a',
    letterSpacing: '-0.5px',
  },
  collapsedFields: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  collapsedField: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  fieldValue: {
    fontSize: '15px',
    color: '#2c3e50',
    fontWeight: '500',
  },
  collapsedPhoto: {
    flexShrink: 0,
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
    marginTop: '8px',
  },
  photoImage: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid #e5e7eb',
  },
  photoPlaceholder: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    background: '#f3f4f6',
    border: '2px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#adb5bd',
  },
  formSection: {
    padding: '28px',
  },
  namePhotoRow: {
    display: 'flex',
    gap: '32px',
    marginBottom: '28px',
    alignItems: 'flex-start',
  },
  leftFields: {
    flex: 1,
  },
  fieldGroup: {
    marginBottom: '18px',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    background: '#fff',
    fontFamily: 'inherit',
  },
  photoSection: {
    flexShrink: 0,
  },
  photoCircle: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    cursor: 'pointer',
    overflow: 'hidden',
    border: '2px solid #f0f0f0',
    transition: 'all 0.3s ease',
    background: '#fff',
  },
  photoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  uploadPlaceholder: {
    width: '100%',
    height: '100%',
    background: '#f9f9f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '40px',
  },
  draggableFields: {
    marginBottom: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  draggableField: {
    padding: '14px',
    background: '#f9f9f9',
    border: '1px solid #e8e8e8',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    cursor: 'move',
  },
  fieldLabel: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  required: {
    color: '#999',
    fontSize: '11px',
    fontWeight: 'normal',
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: '#fff',
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #e8e8e8',
  },
  wrapperInput: {
    flex: 1,
    border: 'none',
    background: 'transparent',
    padding: '6px 0',
    fontSize: '13px',
    outline: 'none',
    fontFamily: 'inherit',
  },
  linkBtn: {
    padding: '5px 10px',
    background: '#f0f0f0',
    color: '#333',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  },
  dragHandle: {
    color: '#ccc',
    fontSize: '14px',
    flexShrink: 0,
  },
  addDetailsSection: {
    marginBottom: '24px',
  },
  addDetailsTitle: {
    fontSize: '12px',
    fontWeight: '700',
    margin: '0 0 12px 0',
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  fieldChips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  fieldChip: {
    padding: '8px 14px',
    border: '1px solid #e0e0e0',
    background: '#fff',
    color: '#333',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  fieldChipSelected: {
    background: '#ff1493',
    color: '#fff',
    borderColor: '#ff1493',
  },
  doneBtn: {
    width: '100%',
    padding: '12px',
    background: '#ff1493',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  doneBtnDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: '#fff',
    borderRadius: '12px',
    padding: '28px',
    maxWidth: '450px',
    width: '90%',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  closeBtn: {
    width: '32px',
    height: '32px',
    border: 'none',
    background: '#f0f0f0',
    color: '#333',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.2s ease',
  },
  photoPreview: {
    margin: '20px 0',
    borderRadius: '8px',
    overflow: 'hidden',
    maxHeight: '300px',
  },
  fileLabel: {
    display: 'block',
    cursor: 'pointer',
    margin: '20px 0',
  },
  fileButton: {
    display: 'block',
    padding: '10px 20px',
    background: '#ff1493',
    color: '#fff',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: '13px',
    transition: 'all 0.2s ease',
  },
  modalButtons: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
  },
  saveBtn: {
    flex: 1,
    padding: '10px 20px',
    background: '#ff1493',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '13px',
  },
  deleteBtn: {
    flex: 1,
    padding: '10px 20px',
    background: '#f0f0f0',
    color: '#333',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '13px',
  },
  disabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  }
};

export default PersonalInfo;
