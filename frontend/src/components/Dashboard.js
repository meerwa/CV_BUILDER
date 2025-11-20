import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, User, MoreVertical, LogOut, Home, Grid3x3, FileText, Palette, Link2, ChevronDown, Check, X, Edit2, Plus, GraduationCap, Briefcase, Wrench, FolderKanban, Award, Heart, Globe, BookOpen } from 'lucide-react';
import PersonalInfo from './PersonalInfo';
import Profile from './Profile';
import Education from './Education';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Certificates from './Certificates';
import Interests from './Interests';
import Languages from './Languages';
import CVPreview from './CVPreview';
import Customize from './Customize';
import Links from './Links';
import { cvAPI, authAPI } from '../services/api';

// ==================== ADD CONTENT MODAL ====================
const AddContentModal = ({ isOpen, onClose, onAddSection, visibleSections }) => {
  const sections = [
    {
      id: 'profile',
      icon: FileText,
      title: 'Profile',
      description: 'A brief summary about yourself and your career goals.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'education',
      icon: GraduationCap,
      title: 'Education',
      description: 'Show off your primary education, college degrees & exchange semesters.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      id: 'experience',
      icon: Briefcase,
      title: 'Professional Experience',
      description: 'A place to highlight your professional experience - including internships.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'skills',
      icon: Wrench,
      title: 'Skills',
      description: 'List your technical, managerial or soft skills in this section.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'projects',
      icon: FolderKanban,
      title: 'Projects',
      description: 'Worked on a particular challenging project in the past? Mention it here.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'certificates',
      icon: Award,
      title: 'Certificates',
      description: 'Drivers licenses and other industry-specific certificates you have belong here.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'interests',
      icon: Heart,
      title: 'Interests',
      description: 'Do you have interests that align with your career aspiration?',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50'
    },
    {
      id: 'languages',
      icon: Globe,
      title: 'Languages',
      description: 'You speak more than one language? Make sure to list them here.',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50'
    }
  ];

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[100]" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[85vh] overflow-y-auto" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Add content</h2>
              <p className="text-sm text-gray-500 mt-1">Choose a section to add to your resume</p>
            </div>
            <button
              className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
              onClick={onClose}
            >
              <X size={20} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sections.map((section) => {
              const Icon = section.icon;
              const isAdded = visibleSections.includes(section.id);
              
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    if (!isAdded) {
                      onAddSection(section.id);
                    }
                  }}
                  disabled={isAdded}
                  className={`flex items-start gap-4 p-5 rounded-xl transition-all text-left group border-2 ${
                    isAdded 
                      ? 'bg-gray-100 border-gray-200 cursor-not-allowed opacity-60' 
                      : 'bg-gray-50 hover:bg-gray-100 border-transparent hover:border-pink-200 cursor-pointer'
                  }`}
                >
                  <div className={`w-12 h-12 ${section.bgColor} rounded-lg flex items-center justify-center flex-shrink-0 ${!isAdded && 'group-hover:scale-110'} transition-transform`}>
                    <Icon size={24} className={section.color} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      {section.title}
                      {isAdded ? (
                        <Check size={16} className="text-green-500" />
                      ) : (
                        <Plus size={16} className="text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">{section.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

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
  const [showAddContentModal, setShowAddContentModal] = useState(false);
  
  // ✅ NEW: User Data from Database
  const [userData, setUserData] = useState({
    username: '',
    email: ''
  });
  
  // CV Data
  const [currentCV, setCurrentCV] = useState(null);
  const [cvName, setCvName] = useState('Resume 1');
  const [template, setTemplate] = useState('atlantic-blue');
  const [visibleSections, setVisibleSections] = useState([]);
  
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
  
  // All Sections Data
  const [profileData, setProfileData] = useState({
    heading: 'Profile',
    entries: [],
    entries_order: []
  });
  
  const [educationData, setEducationData] = useState({
    heading: 'Education',
    entries: [],
    entries_order: []
  });

  const [experienceData, setExperienceData] = useState({
    heading: 'Professional Experience',
    entries: [],
    entries_order: []
  });

  const [skillsData, setSkillsData] = useState({
    heading: 'Skills',
    entries: [],
    entries_order: []
  });

  const [projectsData, setProjectsData] = useState({
    heading: 'Projects',
    entries: [],
    entries_order: []
  });

  const [certificatesData, setCertificatesData] = useState({
    heading: 'Certificates',
    entries: [],
    entries_order: []
  });

  const [interestsData, setInterestsData] = useState({
    heading: 'Interests',
    entries: [],
    entries_order: []
  });

  const [languagesData, setLanguagesData] = useState({
    heading: 'Languages',
    entries: [],
    entries_order: []
  });

  const [customizeSettings, setCustomizeSettings] = useState({
    typography: {
      body_font: 'source-sans-pro',
      heading_font: 'source-sans-pro',
      body_size: 11,
      heading_size: 16,
      line_height: 1.5
    },
    colors: {
      primary: '#1e3a5f',
      secondary: '#ffffff',
      text: '#333333',
      accent: '#ff69b4'
    },
    layout: {
      columns: 'two',
      sidebar_width: '35'
    }
  });

  // ✅ NEW: Load User Data on Mount
  useEffect(() => {
    loadUserData();
  }, []);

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

  // ✅ NEW: Load User Data Function
  const loadUserData = async () => {
    try {
      const user = await authAPI.getUser();
      setUserData({
        username: user.username || '',
        email: user.email || ''
      });
      console.log('✅ User data loaded:', user);
    } catch (error) {
      console.error('❌ Error loading user data:', error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  const loadCV = async (cvId) => {
    try {
      setLoading(true);
      const cvDetails = await cvAPI.get(cvId);
      console.log('✅ CV loaded:', cvDetails);
      
      setCurrentCV(cvDetails);
      setCvName(cvDetails.title || 'Resume 1');
      setTemplate(cvDetails.template || 'atlantic-blue');
      
      // Charger les sections visibles en fonction des données du backend
      const loadedSections = [];
      
      // Personal Info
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
      
      // Profile Section
      if (cvDetails.profile_section) {
        setProfileData({
          heading: cvDetails.profile_section.heading || 'Profile',
          entries: cvDetails.profile_section.entries || [],
          entries_order: cvDetails.profile_section.entries_order || []
        });
        if (cvDetails.profile_section.entries && cvDetails.profile_section.entries.length > 0) {
          loadedSections.push('profile');
        }
      }
      
      // Education Section
      if (cvDetails.education_section) {
        setEducationData({
          heading: cvDetails.education_section.heading || 'Education',
          entries: cvDetails.education_section.entries || [],
          entries_order: cvDetails.education_section.entries_order || []
        });
        if (cvDetails.education_section.entries && cvDetails.education_section.entries.length > 0) {
          loadedSections.push('education');
        }
      }

      // Experience Section
      if (cvDetails.experience_section) {
        setExperienceData({
          heading: cvDetails.experience_section.heading || 'Professional Experience',
          entries: cvDetails.experience_section.entries || [],
          entries_order: cvDetails.experience_section.entries_order || []
        });
        if (cvDetails.experience_section.entries && cvDetails.experience_section.entries.length > 0) {
          loadedSections.push('experience');
        }
      }

      // Skills Section
      if (cvDetails.skills_section) {
        setSkillsData({
          heading: cvDetails.skills_section.heading || 'Skills',
          entries: cvDetails.skills_section.entries || [],
          entries_order: cvDetails.skills_section.entries_order || []
        });
        if (cvDetails.skills_section.entries && cvDetails.skills_section.entries.length > 0) {
          loadedSections.push('skills');
        }
      }

      // Projects Section
      if (cvDetails.projects_section) {
        setProjectsData({
          heading: cvDetails.projects_section.heading || 'Projects',
          entries: cvDetails.projects_section.entries || [],
          entries_order: cvDetails.projects_section.entries_order || []
        });
        if (cvDetails.projects_section.entries && cvDetails.projects_section.entries.length > 0) {
          loadedSections.push('projects');
        }
      }

      // Certificates Section
      if (cvDetails.certificates_section) {
        setCertificatesData({
          heading: cvDetails.certificates_section.heading || 'Certificates',
          entries: cvDetails.certificates_section.entries || [],
          entries_order: cvDetails.certificates_section.entries_order || []
        });
        if (cvDetails.certificates_section.entries && cvDetails.certificates_section.entries.length > 0) {
          loadedSections.push('certificates');
        }
      }

      // Interests Section
      if (cvDetails.interests_section) {
        setInterestsData({
          heading: cvDetails.interests_section.heading || 'Interests',
          entries: cvDetails.interests_section.entries || [],
          entries_order: cvDetails.interests_section.entries_order || []
        });
        if (cvDetails.interests_section.entries && cvDetails.interests_section.entries.length > 0) {
          loadedSections.push('interests');
        }
      }

      // Languages Section
      if (cvDetails.languages_section) {
        setLanguagesData({
          heading: cvDetails.languages_section.heading || 'Languages',
          entries: cvDetails.languages_section.entries || [],
          entries_order: cvDetails.languages_section.entries_order || []
        });
        
        if (cvDetails.languages_section.entries && cvDetails.languages_section.entries.length > 0) {
          loadedSections.push('languages');
        }
      }

      if (cvDetails.customize_settings) {
        setCustomizeSettings(cvDetails.customize_settings);
        console.log('✅ Customize settings loaded:', cvDetails.customize_settings);
      } else {
        console.log('ℹ️ Using default customize settings');
      }

      setVisibleSections(loadedSections);
      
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

  const handleAddSection = (sectionId) => {
    console.log('📝 Adding section:', sectionId);
    if (!visibleSections.includes(sectionId)) {
      const newVisibleSections = [...visibleSections, sectionId];
      setVisibleSections(newVisibleSections);
      
      setShowAddContentModal(false);
      
      setTimeout(() => {
        window.scrollTo({ 
          top: document.body.scrollHeight, 
          behavior: 'smooth' 
        });
      }, 100);
    } else {
      setShowAddContentModal(false);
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

  const handleDownload = () => {
    try {
      console.log('📥 Preparing to print...');
      
      const cvPages = document.querySelectorAll('.cv-page');
      
      if (!cvPages || cvPages.length === 0) {
        alert('CV not found. Please wait for the page to load.');
        return;
      }

      console.log(`✅ Found ${cvPages.length} page(s)`);

      const printWindow = window.open('', '_blank', 'width=900,height=800');
      
      if (!printWindow) {
        alert('Please allow pop-ups to download your CV');
        return;
      }

      let allStyles = '';
      
      document.querySelectorAll('style').forEach(style => {
        allStyles += style.textContent + '\n';
      });

      Array.from(document.styleSheets).forEach(sheet => {
        try {
          if (sheet.cssRules) {
            Array.from(sheet.cssRules).forEach(rule => {
              allStyles += rule.cssText + '\n';
            });
          }
        } catch (e) {
          // Cross-origin sheets - skip
        }
      });

      let pagesHtml = '';
      cvPages.forEach((page) => {
        pagesHtml += page.outerHTML;
      });

      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>${cvName || 'CV'}</title>
          
          <link href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400;600;700&family=Karla:wght@400;600;700&family=Mulish:wght@400;600;700&family=Work+Sans:wght@400;600;700&family=Open+Sans:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&family=Lato:wght@400;700&family=Titillium+Web:wght@400;600;700&family=Barlow:wght@400;600;700&family=Jost:wght@400;600;700&family=Fira+Sans:wght@400;600;700&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;700&family=Asap:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
          
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }

            @page {
              size: A4 portrait;
              margin: 0;
            }

            body {
              margin: 0;
              padding: 0;
              background: white;
              font-family: 'Source Sans Pro', Arial, sans-serif;
            }

            .cv-page {
              width: 21cm !important;
              height: 29.7cm !important;
              min-height: 29.7cm !important;
              max-width: 21cm !important;
              margin: 0 auto !important;
              padding: 0 !important;
              box-shadow: none !important;
              page-break-after: always;
              page-break-inside: avoid;
              overflow: visible !important;
              position: relative;
              background: white;
            }

            .cv-page:last-child {
              page-break-after: auto;
            }

            .break-inside-avoid {
              page-break-inside: avoid;
              break-inside: avoid;
            }

            img {
              max-width: 100%;
              height: auto;
              display: block;
            }

            .rounded-full {
              border-radius: 9999px !important;
            }

            ${allStyles}

            @media print {
              body {
                margin: 0 !important;
                padding: 0 !important;
              }

              .cv-page {
                box-shadow: none !important;
                margin: 0 auto !important;
              }

              * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
              }

              button {
                display: none !important;
              }
            }

            @media screen {
              body {
                background: #f5f5f5;
                padding: 20px;
              }

              .cv-page {
                margin-bottom: 20px !important;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1) !important;
              }

              .cv-page:last-child {
                margin-bottom: 0 !important;
              }
            }
          </style>
        </head>
        <body>
          ${pagesHtml}
          
          <script>
            window.onload = function() {
              console.log('✅ Window loaded, preparing to print...');
              setTimeout(function() {
                console.log('🖨️ Opening print dialog...');
                window.print();
              }, 500);
            };

            window.onafterprint = function() {
              console.log('✅ Print dialog closed');
            };
          </script>
        </body>
        </html>
      `;

      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();

      console.log('✅ Print window opened successfully');

    } catch (error) {
      console.error('❌ Error:', error);
      alert(`Failed to open print dialog: ${error.message}`);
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
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-8 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
  onClick={handleBackToHome}  // ← Utilise la fonction existante
  className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold transition-all text-gray-500 hover:text-gray-800 hover:bg-gray-50"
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

          <div className="flex items-center gap-4">
            {saving && (
              <div className="flex items-center gap-2 text-pink-600 text-sm font-medium">
                <div className="w-4 h-4 border-2 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
                <span>Saving...</span>
              </div>
            )}

            <button
              onClick={() => setShowCVNameModal(true)}
              className="px-5 py-2.5 bg-white border-2 border-gray-200 hover:border-pink-300 rounded-xl font-semibold text-gray-800 transition-all flex items-center gap-3 min-w-[180px] group"
            >
              <span className="flex-1 text-left">{cvName}</span>
              <Edit2 size={16} className="text-gray-400 group-hover:text-pink-500 transition-colors" />
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-2.5 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              <Download size={20} />
              <span>Download</span>
            </button>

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
                    <p className="font-bold text-gray-900 text-lg">{userData.username || 'User'}</p>
                    <p className="text-sm text-gray-500 mt-1">{userData.email || 'email@example.com'}</p>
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

      {/* Main Content Area */}
      <div className="max-w-[1920px] mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* ==================== LEFT PANEL ==================== */}
          <div className="space-y-6">
            {/* ==================== CONTENT TAB ==================== */}
            {activeTab === 'content' && (
              <>
                <PersonalInfo 
                  personalData={personalData}
                  setPersonalData={setPersonalData}
                  fieldsOrder={fieldsOrder}
                  setFieldsOrder={setFieldsOrder}
                  cvId={currentCV?.id}
                />
                
                {visibleSections.includes('profile') && (
                  <Profile
                    profileData={profileData}
                    setProfileData={setProfileData}
                    cvId={currentCV?.id}
                  />
                )}
                
                {visibleSections.includes('education') && (
                  <Education
                    educationData={educationData}
                    setEducationData={setEducationData}
                    cvId={currentCV?.id}
                  />
                )}

                {visibleSections.includes('experience') && (
                  <Experience
                    experienceData={experienceData}
                    setExperienceData={setExperienceData}
                    cvId={currentCV?.id}
                  />
                )}

                {visibleSections.includes('skills') && (
                  <Skills
                    skillsData={skillsData}
                    setSkillsData={setSkillsData}
                    cvId={currentCV?.id}
                  />
                )}

                {visibleSections.includes('projects') && (
                  <Projects
                    projectsData={projectsData}
                    setProjectsData={setProjectsData}
                    cvId={currentCV?.id}
                  />
                )}

                {visibleSections.includes('certificates') && (
                  <Certificates
                    certificatesData={certificatesData}
                    setCertificatesData={setCertificatesData}
                    cvId={currentCV?.id}
                  />
                )}

                {visibleSections.includes('interests') && (
                  <Interests
                    interestsData={interestsData}
                    setInterestsData={setInterestsData}
                    cvId={currentCV?.id}
                  />
                )}

                {visibleSections.includes('languages') && (
                  <Languages
                    languagesData={languagesData}
                    setLanguagesData={setLanguagesData}
                    cvId={currentCV?.id}
                  />
                )}

                {/* Add Content Button */}
                <button
                  onClick={() => setShowAddContentModal(true)}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-xl transition-all"
                >
                  <Plus size={20} />
                  <span>Add Content</span>
                </button>
              </>
            )}

            {/* ==================== CUSTOMIZE TAB ==================== */}
            {activeTab === 'customize' && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
                <Customize 
                  cvId={currentCV?.id}
                  customizeSettings={customizeSettings}
                  visibleSections={visibleSections}
                  onSettingsUpdate={(newSettings) => {
                    setCustomizeSettings(newSettings);
                    console.log('✅ Customize settings updated in Dashboard:', newSettings);
                  }}
                />
              </div>
            )}

            {/* ==================== LINKS TAB ==================== */}
            {activeTab === 'links' && (
              <Links cvId={currentCV?.id} />
            )}
          </div>

          {/* ==================== RIGHT PANEL - CV PREVIEW ==================== */}
          <div className="lg:sticky lg:top-24 h-fit">
            <CVPreview 
              personalData={personalData}
              fieldsOrder={fieldsOrder}
              profileData={profileData}
              educationData={educationData}
              experienceData={experienceData}
              skillsData={skillsData}
              projectsData={projectsData}
              certificatesData={certificatesData}
              interestsData={interestsData}
              languagesData={languagesData}
              template={template}
              customizeSettings={customizeSettings}
              cvId={currentCV?.id}
            />
          </div>

        </div>
      </div>

      {/* Modals */}
      <CVNameEditModal
        isOpen={showCVNameModal}
        onClose={() => setShowCVNameModal(false)}
        currentName={cvName}
        onSave={handleSaveCVName}
      />

      <AddContentModal
        isOpen={showAddContentModal}
        onClose={() => setShowAddContentModal(false)}
        onAddSection={handleAddSection}
        visibleSections={visibleSections}
      />
    </div>
  );
}

export default Dashboard;