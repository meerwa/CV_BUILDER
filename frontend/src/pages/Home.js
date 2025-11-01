import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, User, X, Check, MoreVertical, Edit2, Copy, Languages, Trash2, LogOut, Sparkles } from 'lucide-react';
import { resumeAPI, authAPI } from '../services/api';

// ==================== PROFILE INFO MODAL ====================
const ProfileInfoModal = ({ isOpen, onClose, userInfo }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[100]" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="relative p-8 bg-gradient-to-br from-pink-500 to-rose-500 rounded-t-3xl">
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
            onClick={onClose}
          >
            <X size={20} className="text-white" />
          </button>
          
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-4">
              <User size={40} className="text-pink-500" />
            </div>
            <h2 className="text-2xl font-bold text-white">{userInfo.username || 'User'}</h2>
            <p className="text-pink-100 mt-1">{userInfo.email || 'email@example.com'}</p>
          </div>
        </div>
        
        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <User size={20} className="text-pink-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Username</p>
                <p className="text-gray-800 font-semibold truncate">{userInfo.username || 'Not set'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Email</p>
                <p className="text-gray-800 font-semibold truncate">{userInfo.email || 'Not set'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Account Status</p>
                <p className="text-gray-800 font-semibold">Active</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={20} className="text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">User ID</p>
                <p className="text-gray-800 font-semibold">#{userInfo.id || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          <button
            className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-xl hover:scale-105 transition-all"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== SIDEBAR COMPONENT ====================
const Sidebar = ({ activeItem, setActiveItem, onLogout, onShowProfile }) => {
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const menuItems = [
    { id: 'resume', label: 'Resume', icon: FileText },
  ];

  const handleMenuClick = (option) => {
    setShowAccountMenu(false);
    if (option === 'Logout') {
      onLogout();
    } else if (option === 'Profile') {
      onShowProfile();
    }
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30">
            <FileText size={20} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
            CVify
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                activeItem === item.id
                  ? 'bg-gradient-to-r from-pink-50 to-rose-50 text-pink-600 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Account Section */}
      <div className="p-4 border-t border-gray-100 relative">
        <button
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
          onClick={() => setShowAccountMenu(!showAccountMenu)}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-lg flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <span className="font-medium text-gray-700">My account</span>
        </button>

        {showAccountMenu && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <button
              className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors text-gray-700 flex items-center gap-2"
              onClick={() => handleMenuClick('Profile')}
            >
              <User size={16} />
              Profile
            </button>
            <button
              className="w-full px-4 py-3 text-left hover:bg-rose-50 transition-colors text-rose-600 flex items-center gap-2"
              onClick={() => handleMenuClick('Logout')}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== TEMPLATE SELECTION MODAL ====================
const TemplateSelectionModal = ({ isOpen, onClose, onSelectTemplate, isCreating }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    { id: 'atlantic-blue', name: 'ATLANTIC BLUE', color: '#1e3a5f', description: 'Professional and modern' },
    { id: 'executive', name: 'EXECUTIVE', color: '#2c3e50', description: 'Clean and minimal' },
    { id: 'modern', name: 'MODERN', color: '#34495e', description: 'Contemporary design' },
    { id: 'minimalist', name: 'MINIMALIST', color: '#ecf0f1', description: 'Simple and elegant' },
    { id: 'creative', name: 'CREATIVE', color: '#e74c3c', description: 'Bold and unique' },
    { id: 'professional', name: 'PROFESSIONAL', color: '#16a085', description: 'Classic and refined' }
  ];

  const handleConfirm = () => {
    if (selectedTemplate) {
      onSelectTemplate(selectedTemplate);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Sparkles size={24} className="text-pink-500" />
              Choose a Template
            </h2>
            <p className="text-gray-500 text-sm mt-1">Select the perfect design for your resume</p>
          </div>
          <button
            className="w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
            onClick={onClose}
          >
            <X size={24} className="text-gray-400" />
          </button>
        </div>
        
        {/* Templates Grid */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`group relative rounded-2xl border-2 cursor-pointer transition-all overflow-hidden ${
                  selectedTemplate?.id === template.id
                    ? 'border-pink-500 shadow-lg shadow-pink-500/20 scale-105'
                    : 'border-gray-200 hover:border-pink-300 hover:shadow-md'
                }`}
                onClick={() => setSelectedTemplate(template)}
              >
                {/* Template Preview */}
                <div className="aspect-[3/4] p-6 flex flex-col gap-2" style={{ backgroundColor: template.color }}>
                  <div className="h-3 bg-white/30 rounded"></div>
                  <div className="h-2 bg-white/20 rounded w-3/4"></div>
                  <div className="h-2 bg-white/20 rounded w-1/2"></div>
                  <div className="flex-1 bg-white/10 rounded mt-2"></div>
                  <div className="h-16 bg-white/10 rounded"></div>
                </div>
                
                {/* Template Info */}
                <div className="p-4 bg-white">
                  <h4 className="font-bold text-gray-800 text-sm">{template.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{template.description}</p>
                </div>

                {/* Selected Badge */}
                {selectedTemplate?.id === template.id && (
                  <div className="absolute top-3 right-3 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                    <Check size={18} className="text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
          <button
            className="px-6 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={onClose}
            disabled={isCreating}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all flex items-center gap-2"
            onClick={handleConfirm}
            disabled={!selectedTemplate || isCreating}
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Creating...
              </>
            ) : (
              `Continue with ${selectedTemplate?.name || 'Template'}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== EDIT TITLE MODAL ====================
const EditTitleModal = ({ isOpen, onClose, currentTitle, onSave }) => {
  const [title, setTitle] = useState(currentTitle);

  useEffect(() => {
    setTitle(currentTitle);
  }, [currentTitle]);

  const handleSave = () => {
    if (title.trim()) {
      onSave(title);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Edit Title</h2>
          <button
            className="w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
            onClick={onClose}
          >
            <X size={24} className="text-gray-400" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6">
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-800 focus:bg-white focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none transition-all"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter resume title"
            autoFocus
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
          <button
            className="px-6 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            onClick={handleSave}
            disabled={!title.trim()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== CONTEXT MENU ====================
const ContextMenu = ({ resume, onEdit, onDuplicate, onDelete, position, onClose }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="fixed bg-white rounded-xl shadow-2xl border border-gray-100 py-2 w-48 z-50"
      style={{ top: position.y, left: position.x }}
    >
      <button
        className="w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700"
        onClick={() => { onEdit(); onClose(); }}
      >
        <Edit2 size={16} />
        <span className="font-medium">Edit title</span>
      </button>
      <button
        className="w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700"
        onClick={() => { onDuplicate(); onClose(); }}
      >
        <Copy size={16} />
        <span className="font-medium">Duplicate</span>
      </button>
      <button
        className="w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 text-gray-400 cursor-not-allowed relative"
        disabled
      >
        <Languages size={16} />
        <span className="font-medium">AI translate</span>
        <span className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded-full">Beta</span>
      </button>
      <div className="h-px bg-gray-100 my-2"></div>
      <button
        className="w-full px-4 py-2.5 text-left hover:bg-rose-50 transition-colors flex items-center gap-3 text-rose-600"
        onClick={() => { onDelete(); onClose(); }}
      >
        <Trash2 size={16} />
        <span className="font-medium">Delete</span>
      </button>
    </div>
  );
};

// ==================== RESUME CARD ====================
const ResumeCard = ({ resume, onClick, onMenuClick }) => {
  const getTemplateColor = (template) => {
    const colors = {
      'atlantic-blue': '#1e3a5f',
      'executive': '#2c3e50',
      'modern': '#34495e',
      'minimalist': '#ecf0f1',
      'creative': '#e74c3c',
      'professional': '#16a085'
    };
    return colors[template] || '#1e3a5f';
  };

  return (
    <div className="group bg-white rounded-2xl border-2 border-gray-100 overflow-hidden hover:border-pink-200 hover:shadow-xl transition-all cursor-pointer">
      {/* Preview */}
      <div className="aspect-[3/4] p-6 flex flex-col gap-2" style={{ backgroundColor: getTemplateColor(resume.template) }} onClick={onClick}>
        <div className="h-4 bg-white/30 rounded"></div>
        <div className="h-2 bg-white/20 rounded w-3/4"></div>
        <div className="h-2 bg-white/20 rounded w-1/2"></div>
        <div className="flex-1 bg-white/10 rounded mt-3"></div>
        <div className="h-20 bg-white/10 rounded"></div>
      </div>
      
      {/* Footer */}
      <div className="p-4 flex items-center justify-between bg-white">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 truncate">{resume.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{resume.last_edited} • A4</p>
        </div>
        <button
          className="w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors flex-shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            onMenuClick(e, resume);
          }}
        >
          <MoreVertical size={20} className="text-gray-400" />
        </button>
      </div>
    </div>
  );
};

// ==================== MAIN HOME COMPONENT ====================
const Home = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState('resume');
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [contextMenu, setContextMenu] = useState({ show: false, resume: null, position: { x: 0, y: 0 } });
  const [editingResume, setEditingResume] = useState(null);
  const [userInfo, setUserInfo] = useState({ username: '', email: '', id: null });

  useEffect(() => {
    loadResumes();
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      const user = await authAPI.getUser();
      setUserInfo(user);
      console.log('✅ User info loaded:', user);
    } catch (error) {
      console.error('❌ Error loading user info:', error);
    }
  };

  const loadResumes = async () => {
    try {
      setLoading(true);
      const data = await resumeAPI.getAll();
      console.log('✅ Resumes loaded:', data);
      
      // ✅ Vérification robuste du format des données
      if (Array.isArray(data)) {
        setResumes(data);
      } else if (data && Array.isArray(data.results)) {
        // Si l'API retourne un objet paginé {results: [...]}
        setResumes(data.results);
      } else if (data && typeof data === 'object') {
        // Si c'est un objet, chercher la première propriété qui est un tableau
        const firstArray = Object.values(data).find(val => Array.isArray(val));
        setResumes(firstArray || []);
      } else {
        console.warn('⚠️ Unexpected data format, setting empty array');
        setResumes([]);
      }
    } catch (error) {
      console.error('❌ Error loading resumes:', error);
      setResumes([]); // ✅ Toujours définir un tableau vide en cas d'erreur
      
      if (error.response?.status === 401) {
        navigate('/login');
      } else {
        const errorMessage = error.response?.data?.detail || 
                           error.response?.data?.message || 
                           'Failed to load resumes. Please try again.';
        alert(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNewResume = () => {
    setShowTemplateModal(true);
  };

  const handleSelectTemplate = async (template) => {
    try {
      setIsCreating(true);
      const newResume = await resumeAPI.create({ template: template.id });
      console.log('✅ Resume created:', newResume);
      
      // ✅ Validation robuste de la réponse
      if (!newResume) {
        throw new Error('No response from server');
      }
      
      if (!newResume.id) {
        throw new Error('Invalid response: missing resume ID');
      }
      
      setShowTemplateModal(false);
      navigate(`/dashboard/${newResume.id}`);
    } catch (error) {
      console.error('❌ Error creating resume:', error);
      setIsCreating(false);
      setShowTemplateModal(false);
      
      const errorMessage = error.response?.data?.detail || 
                         error.response?.data?.message || 
                         error.message ||
                         'Failed to create resume. Please try again.';
      alert(errorMessage);
    }
  };

  const handleViewResume = (resume) => {
    navigate(`/dashboard/${resume.id}`);
  };

  const handleMenuClick = (e, resume) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      show: true,
      resume,
      position: { x: rect.left - 150, y: rect.bottom + 5 }
    });
  };

  const handleEditTitle = () => {
    setEditingResume(contextMenu.resume);
    setShowEditModal(true);
  };

  const handleSaveTitle = async (newTitle) => {
    if (!newTitle || !newTitle.trim()) {
      alert('Title cannot be empty');
      return;
    }

    try {
      await resumeAPI.update(editingResume.id, { title: newTitle.trim() });
      await loadResumes();
      console.log('✅ Title updated');
      setShowEditModal(false);
    } catch (error) {
      console.error('❌ Error updating title:', error);
      const errorMessage = error.response?.data?.detail || 
                         error.response?.data?.message || 
                         'Failed to update title. Please try again.';
      alert(errorMessage);
    }
  };

  const handleDuplicate = async () => {
    if (!contextMenu.resume) {
      console.error('❌ No resume selected');
      return;
    }

    try {
      const originalCV = contextMenu.resume;
      const duplicatedResume = await resumeAPI.create({
        template: originalCV.template,
        title: `${originalCV.title} (Copy)`
      });
      
      if (duplicatedResume && duplicatedResume.id) {
        console.log('✅ Resume duplicated:', duplicatedResume);
        await loadResumes();
        setContextMenu({ show: false, resume: null, position: { x: 0, y: 0 } });
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('❌ Error duplicating resume:', error);
      const errorMessage = error.response?.data?.detail || 
                         error.response?.data?.message || 
                         'Failed to duplicate resume. Please try again.';
      alert(errorMessage);
    }
  };

  const handleDelete = async () => {
    if (!contextMenu.resume) {
      console.error('❌ No resume selected');
      return;
    }

    const resumeTitle = contextMenu.resume.title || 'this resume';
    
    if (window.confirm(`Are you sure you want to delete "${resumeTitle}"?\n\nThis action cannot be undone.`)) {
      try {
        await resumeAPI.delete(contextMenu.resume.id);
        console.log('✅ Resume deleted');
        await loadResumes();
        setContextMenu({ show: false, resume: null, position: { x: 0, y: 0 } });
      } catch (error) {
        console.error('❌ Error deleting resume:', error);
        const errorMessage = error.response?.data?.detail || 
                           error.response?.data?.message || 
                           'Failed to delete resume. Please try again.';
        alert(errorMessage);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  };

  const handleShowProfile = () => {
    setShowProfileModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your resumes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Sidebar 
        activeItem={activeItem} 
        setActiveItem={setActiveItem}
        onLogout={handleLogout}
        onShowProfile={handleShowProfile}
      />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">
        <div className="max-w-7xl mx-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              My Resumes
              <Sparkles size={28} className="text-pink-500" />
            </h1>
            <p className="text-gray-500 mt-2">Create and manage your professional resumes</p>
          </div>

          {/* Resumes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* New Resume Card */}
            <div
              className="group bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-300 hover:border-pink-400 hover:bg-white transition-all cursor-pointer aspect-[3/5] flex items-center justify-center"
              onClick={handleNewResume}
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/30 group-hover:scale-110 transition-transform">
                  <Plus size={32} className="text-white" />
                </div>
                <span className="font-semibold text-gray-700 group-hover:text-pink-600 transition-colors">
                  New resume
                </span>
              </div>
            </div>

            {/* Resume Cards */}
            {Array.isArray(resumes) && resumes.length > 0 ? (
              resumes.map((resume) => (
                <ResumeCard
                  key={resume.id}
                  resume={resume}
                  onClick={() => handleViewResume(resume)}
                  onMenuClick={handleMenuClick}
                />
              ))
            ) : (
              <div className="col-span-full flex items-center justify-center py-16">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <FileText size={32} className="text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium mb-2">No resumes yet</p>
                  <p className="text-gray-400 text-sm">Click "New resume" to create your first one!</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <TemplateSelectionModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        onSelectTemplate={handleSelectTemplate}
        isCreating={isCreating}
      />

      <EditTitleModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        currentTitle={editingResume?.title || ''}
        onSave={handleSaveTitle}
      />

      <ProfileInfoModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        userInfo={userInfo}
      />

      {/* Context Menu */}
      {contextMenu.show && (
        <ContextMenu
          resume={contextMenu.resume}
          position={contextMenu.position}
          onEdit={handleEditTitle}
          onDuplicate={handleDuplicate}
          onDelete={handleDelete}
          onClose={() => setContextMenu({ show: false, resume: null, position: { x: 0, y: 0 } })}
        />
      )}
    </div>
  );
};

export default Home;