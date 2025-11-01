import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, User, MoreVertical, LogOut, Home, Grid3x3, FileText, Palette, Link2, ChevronDown, Check, X, Edit2 } from 'lucide-react';
import PersonalInfo from './PersonalInfo';
import Profile from './Profile';
import Education from './Education';
import CVPreview from './CVPreview';
import { cvAPI } from '../services/api';

// ==================== CV NAME EDIT MODAL ====================
const CVNameEditModal = ({ isOpen, onClose, currentName, onSave }) => {
  const [name, setName] = useState(currentName);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setName(currentName);
  }, [currentName]);

  const handleSave = async () => {
    if (name.trim()) {
      setIsSaving(true);
      await onSave(name.trim());
      setIsSaving(false);
      onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[100]" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Edit2 size={20} className="text-pink-500" />
            Rename Resume
          </h2>
          <button
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
            onClick={onClose}
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6">
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 focus:bg-white focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none transition-all font-medium"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter resume name"
            autoFocus
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
          <button
            className="px-5 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all flex items-center gap-2"
            onClick={handleSave}
            disabled={!name.trim() || isSaving}
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Saving...
              </>
            ) : (
              <>
                <Check size={18} />
                Save
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN DASHBOARD ====================
function Dashboard({ setToken }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // UI States
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('content');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showCVMenu, setShowCVMenu] = useState(false);
  const [showCVNameModal, setShowCVNameModal] = useState(false);
  
  // CV Data
  const [currentCV, setCurrentCV] = useState(null);
  const [cvName, setCvName] = useState('Resume 1');
  const [template, setTemplate] = useState('atlantic-blue');
  
  // Personal Info
  const [personalData, setPersonalData] = useState({
    fullName: '',
    professionalTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    linkedinUrl: '',
    website: '',
    websiteUrl: '',
    github: '',
    githubUrl: '',
    photo: null,
    nationality: '',
    dateOfBirth: null,
    disability: '',
    drivingLicense: '',
  });
  const [fieldsOrder, setFieldsOrder] = useState([
    'email', 'phone', 'location', 'linkedin', 'website', 'github'
  ]);
  
  // Profile Section
  const [profileData, setProfileData] = useState({
    heading: 'Profile',
    entries: [],
    entries_order: []
  });
  
  // Education Section
  const [educationData, setEducationData] = useState({
    heading: 'Education',
    entries: [],
    entries_order: []
  });

  useEffect(() => {
    if (id) {
      loadCV(id);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  useEffect(() => {
    if (currentCV && !loading) {
      const timer = setTimeout(() => {
        savePersonalInfo();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [personalData, fieldsOrder, currentCV, loading]);

  const loadCV = async (cvId) => {
    try {
      setLoading(true);
      const cvDetails = await cvAPI.get(cvId);
      console.log('✅ CV loaded:', cvDetails);
      
      setCurrentCV(cvDetails);
      setCvName(cvDetails.title || 'Resume 1');
      setTemplate(cvDetails.template || 'atlantic-blue');
      
      if (cvDetails.personal_info) {
        const pi = cvDetails.personal_info;
        setPersonalData({
          fullName: pi.full_name || '',
          professionalTitle: pi.professional_title || '',
          email: pi.email || '',
          phone: pi.phone || '',
          location: pi.location || '',
          linkedin: pi.linkedin || '',
          linkedinUrl: pi.linkedin_url || '',
          website: pi.website || '',
          websiteUrl: pi.website_url || '',
          github: pi.github || '',
          githubUrl: pi.github_url || '',
          photo: pi.photo || null,
          nationality: pi.nationality || '',
          dateOfBirth: pi.date_of_birth || null,
          disability: pi.disability || '',
          drivingLicense: pi.driving_license || '',
        });
        
        if (pi.fields_order && pi.fields_order.length > 0) {
          setFieldsOrder(pi.fields_order);
        }
      }
      
      if (cvDetails.profile_section) {
        setProfileData({
          heading: cvDetails.profile_section.heading || 'Profile',
          entries: cvDetails.profile_section.entries || [],
          entries_order: cvDetails.profile_section.entries_order || []
        });
      }
      
      if (cvDetails.education_section) {
        setEducationData({
          heading: cvDetails.education_section.heading || 'Education',
          entries: cvDetails.education_section.entries || [],
          entries_order: cvDetails.education_section.entries_order || []
        });
      }
    } catch (error) {
      console.error('❌ Error loading CV:', error);
      if (error.response?.status === 404) {
        alert('CV not found. Redirecting to home...');
        navigate('/');
      } else if (error.response?.status === 401) {
        alert('Session expired. Please login again.');
        handleLogout();
      } else {
        alert('Failed to load CV. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const savePersonalInfo = useCallback(async () => {
    if (!currentCV) return;
    try {
      setSaving(true);
      const dataToSave = {
        full_name: personalData.fullName || '',
        professional_title: personalData.professionalTitle || '',
        email: personalData.email || '',
        phone: personalData.phone || '',
        location: personalData.location || '',
        linkedin: personalData.linkedin || '',
        linkedin_url: personalData.linkedinUrl || '',
        website: personalData.website || '',
        website_url: personalData.websiteUrl || '',
        github: personalData.github || '',
        github_url: personalData.githubUrl || '',
        nationality: personalData.nationality || '',
        disability: personalData.disability || '',
        driving_license: personalData.drivingLicense || '',
        fields_order: fieldsOrder || [],
      };
      
      if (personalData.dateOfBirth && personalData.dateOfBirth !== null) {
        dataToSave.date_of_birth = personalData.dateOfBirth;
      }
      
      await cvAPI.updatePersonalInfo(currentCV.id, dataToSave);
      console.log('✅ Personal info saved');
    } catch (error) {
      console.error('❌ Error saving personal info:', error);
    } finally {
      setSaving(false);
    }
  }, [currentCV, personalData, fieldsOrder]);

  // ✅ Fonction pour sauvegarder le nom du CV
  const handleSaveCVName = async (newName) => {
    if (!currentCV || !newName.trim()) return;
    
    try {
      await cvAPI.update(currentCV.id, { title: newName.trim() });
      setCvName(newName.trim());
      console.log('✅ CV name updated');
    } catch (error) {
      console.error('❌ Error updating CV name:', error);
      alert('Failed to update CV name. Please try again.');
    }
  };

  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setToken(null);
    navigate('/login');
  };

  const handleBackToHome = () => navigate('/home');

  const handleDownload = async () => {
    try {
      console.log('📥 Downloading CV...');
      const blob = await cvAPI.download(currentCV.id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${cvName}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      console.log('✅ CV downloaded');
    } catch (error) {
      console.error('❌ Error downloading CV:', error);
      alert('Failed to download CV');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your resume...</p>
        </div>
      </div>
    );
  }

  if (!currentCV) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Resume not found</p>
          <button onClick={handleBackToHome} className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar - Modern Design */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-8 h-[72px] flex items-center justify-between">
          {/* Left - Navigation Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/home')}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === 'overview' 
                  ? 'text-gray-800 bg-gray-100' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Grid3x3 size={20} />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === 'content' 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <FileText size={20} />
              <span>Content</span>
            </button>
            <button
              onClick={() => setActiveTab('customize')}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === 'customize' 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Palette size={20} />
              <span>Customize</span>
            </button>
            <button
              onClick={() => setActiveTab('links')}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === 'links' 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Link2 size={20} />
              <span>Links</span>
            </button>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-4">
            {/* Saving Indicator */}
            {saving && (
              <div className="flex items-center gap-2 text-pink-600 text-sm font-medium">
                <div className="w-4 h-4 border-2 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
                <span>Saving...</span>
              </div>
            )}

            {/* CV Name - Clickable to Edit */}
            <button
              onClick={() => setShowCVNameModal(true)}
              className="px-5 py-2.5 bg-white border-2 border-gray-200 hover:border-pink-300 rounded-xl font-semibold text-gray-800 transition-all flex items-center gap-3 min-w-[180px] group"
            >
              <span className="flex-1 text-left">{cvName}</span>
              <Edit2 size={16} className="text-gray-400 group-hover:text-pink-500 transition-colors" />
            </button>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="flex items-center gap-2.5 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              <Download size={20} />
              <span>Download</span>
            </button>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={toggleProfile}
                className="w-11 h-11 rounded-xl border-2 border-gray-200 hover:border-gray-300 bg-white flex items-center justify-center transition-all"
              >
                <MoreVertical size={20} className="text-gray-700" />
              </button>

              {profileOpen && (
                <div className="absolute top-full right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                  <div className="p-5 border-b border-gray-100">
                    <p className="font-bold text-gray-900 text-lg">{personalData.fullName || 'User'}</p>
                    <p className="text-sm text-gray-500 mt-1">{personalData.email || 'email@example.com'}</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={handleBackToHome}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 rounded-xl transition-colors text-gray-700 font-medium"
                    >
                      <Home size={20} />
                      <span>My Resumes</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-red-50 rounded-xl transition-colors text-red-600 font-medium"
                    >
                      <LogOut size={20} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area - Balanced Layout */}
      <div className="max-w-[1920px] mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Content Editor */}
          <div className="space-y-6">
            <PersonalInfo 
              personalData={personalData}
              setPersonalData={setPersonalData}
              fieldsOrder={fieldsOrder}
              setFieldsOrder={setFieldsOrder}
              cvId={currentCV?.id}
            />
            
            <Profile
              profileData={profileData}
              setProfileData={setProfileData}
              cvId={currentCV?.id}
            />
            
            <Education
              educationData={educationData}
              setEducationData={setEducationData}
              cvId={currentCV?.id}
            />
          </div>

          {/* Right Panel - CV Preview */}
          <div className="lg:sticky lg:top-24 h-fit">
            <CVPreview 
              personalData={personalData}
              fieldsOrder={fieldsOrder}
              profileData={profileData}
              educationData={educationData}
              template={template}
              cvId={currentCV?.id}
            />
          </div>
        </div>
      </div>

      {/* CV Name Edit Modal */}
      <CVNameEditModal
        isOpen={showCVNameModal}
        onClose={() => setShowCVNameModal(false)}
        currentName={cvName}
        onSave={handleSaveCVName}
      />
    </div>
  );
}

export default Dashboard;