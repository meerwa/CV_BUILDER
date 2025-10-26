// Dashboard.js
import React, { useState } from 'react';
import PersonalInfo from './PersonalInfo';
import Profile from './Profile';
import CVPreview from './CVPreview';
import '../css/Dashboard.css';

function Dashboard({ setToken }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [cvName, setCvName] = useState('Resume 1');
  const [isEditingName, setIsEditingName] = useState(false);
  
  const [personalData, setPersonalData] = useState({
    fullName: '',
    professionalTitle: '',
    title: '',
    phone: '',
    email: '',
    location: '',
    linkedin: '',
    linkedinUrl: '',
    website: '',
    websiteUrl: '',
    photo: null
  });

  const [profileData, setProfileData] = useState({
    entries: []
  });

  const [fieldsOrder, setFieldsOrder] = useState([
    'phone', 'email', 'location', 'linkedin', 'website'
  ]);

  const [activeTab, setActiveTab] = useState('content');

  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  const handleNameEdit = () => {
    setIsEditingName(true);
  };

  const handleNameSave = () => {
    setIsEditingName(false);
  };

  const handleNameChange = (e) => {
    setCvName(e.target.value);
  };

  const handleNameKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameSave();
    }
  };

  return (
    <div className="dashboard-container">
      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-left">
          <button 
            className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
            onClick={() => setActiveTab('content')}
          >
            Content
          </button>
          <button 
            className={`tab-btn ${activeTab === 'customize' ? 'active' : ''}`}
            onClick={() => setActiveTab('customize')}
          >
            Customize
          </button>
          <button 
            className={`tab-btn ${activeTab === 'links' ? 'active' : ''}`}
            onClick={() => setActiveTab('links')}
          >
            Links
          </button>
        </div>
        
        <div className="topbar-right">
          {!isEditingName ? (
            <button className="resume-name-btn" onClick={handleNameEdit}>
              {cvName}
            </button>
          ) : (
            <input
              type="text"
              className="resume-name-input"
              value={cvName}
              onChange={handleNameChange}
              onBlur={handleNameSave}
              onKeyPress={handleNameKeyPress}
              autoFocus
            />
          )}
          <button className="download-btn">Download</button>
          <div className="profile-wrapper">
            <button className="profile-btn" onClick={toggleProfile}>
              <span className="profile-icon">👤</span>
            </button>
            {profileOpen && (
              <div className="profile-dropdown">
                <p className="profile-name">{personalData.fullName || 'User'}</p>
                <p className="profile-email">{personalData.email || 'email@example.com'}</p>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        <div className="left-panel">
          <PersonalInfo 
            personalData={personalData}
            setPersonalData={setPersonalData}
            fieldsOrder={fieldsOrder}
            setFieldsOrder={setFieldsOrder}
          />
          
          {/* Profile Section - Added here */}
          <Profile 
            profileData={profileData}
            setProfileData={setProfileData}
          />
        </div>
        
        <div className="right-panel">
          <CVPreview 
            personalData={personalData}
            fieldsOrder={fieldsOrder}
            profileData={profileData}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;