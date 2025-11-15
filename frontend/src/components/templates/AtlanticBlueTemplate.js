// src/components/templates/AtlanticBlueTemplate.js - COMPLETE FIXED VERSION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Award, Heart, Briefcase, GraduationCap, Lightbulb, FolderOpen, Flag, Calendar, Car } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/pagination';

function AtlanticBlueTemplate({
  personalData,
  profileData,
  educationData,
  experienceData,
  skillsData,
  projectsData,
  certificatesData,
  interestsData,
  languagesData,
  fieldsOrder = ['email', 'phone', 'location', 'linkedin', 'website', 'github', 'nationality', 'dateOfBirth', 'drivingLicense', 'disability']
}) {
  
  const [pages, setPages] = useState([]);
  const template = 'atlantic-blue';

  useEffect(() => {
    try {
      const cvData = {
        personalData,
        profileData,
        educationData,
        experienceData,
        skillsData,
        projectsData,
        certificatesData,
        interestsData,
        languagesData
      };
      
      const sections = prepareSections(cvData);
      
      if (sections.length === 0) {
        setPages([{
          fullWidth: [],
          mainColumn: [],
          sidebar: [],
          sidebarLeft: [],
          sidebarRight: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(sections, template);
      
      if (paginatedPages.length === 0) {
        setPages([{
          fullWidth: [],
          mainColumn: [],
          sidebar: [],
          sidebarLeft: [],
          sidebarRight: [],
          isFirstPage: true
        }]);
      } else {
        setPages(paginatedPages);
      }
    } catch (error) {
      console.error('❌ Atlantic Blue - Error:', error);
      setPages([{
        fullWidth: [],
        mainColumn: [],
        sidebar: [],
        sidebarLeft: [],
        sidebarRight: [],
        isFirstPage: true
      }]);
    }
  }, [
    personalData, profileData, educationData, experienceData,
    skillsData, projectsData, certificatesData, interestsData, languagesData
  ]);

  const renderHTML = (htmlString) => {
    if (!htmlString) return null;
    return (
      <div 
        dangerouslySetInnerHTML={{ __html: htmlString }} 
        className="break-words rendered-html-content" 
      />
    );
  };

  const getLanguageLevelDots = (level) => {
    const levels = {
      'basic': 1,
      'conversational': 2,
      'proficient': 3,
      'fluent': 4,
      'native': 5
    };
    const dots = levels[level] || 0;
    return Array(5).fill(0).map((_, i) => (
      <div 
        key={i} 
        className={`w-2 h-2 rounded-full ${i < dots ? 'bg-white' : 'bg-white/20'}`}
      />
    ));
  };

  const getFieldIcon = (field) => {
    const iconMap = {
      email: <Mail size={14} className="text-white/70" />,
      phone: <Phone size={14} className="text-white/70" />,
      location: <MapPin size={14} className="text-white/70" />,
      linkedin: <Linkedin size={14} className="text-white/70" />,
      website: <Globe size={14} className="text-white/70" />,
      github: <Github size={14} className="text-white/70" />,
      nationality: <Flag size={14} className="text-white/70" />,
      dateOfBirth: <Calendar size={14} className="text-white/70" />,
      drivingLicense: <Car size={14} className="text-white/70" />,
      disability: <Heart size={14} className="text-white/70" />
    };
    return iconMap[field] || null;
  };

  const getFieldValue = (field) => {
    const values = {
      email: personalData?.email,
      phone: personalData?.phone,
      location: personalData?.location,
      linkedin: personalData?.linkedin,
      website: personalData?.website,
      github: personalData?.github,
      nationality: personalData?.nationality,
      dateOfBirth: personalData?.dateOfBirth ? new Date(personalData.dateOfBirth).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }) : null,
      drivingLicense: personalData?.drivingLicense,
      disability: personalData?.disability
    };
    return values[field];
  };

  const getFieldUrl = (field) => {
    const urls = {
      linkedin: personalData?.linkedinUrl,
      website: personalData?.websiteUrl,
      github: personalData?.githubUrl
    };
    return urls[field];
  };

  const renderSidebar = () => {
    return (
      <div className="px-6 py-8 flex-1">
        {/* Photo & Name Section */}
        <div className="mb-8 text-center break-inside-avoid">
          {personalData?.photo ? (
            <img 
              src={personalData.photo} 
              alt={personalData?.fullName}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl mb-5 mx-auto"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-white/10 border-4 border-white flex items-center justify-center shadow-xl mb-5 mx-auto">
              <span className="text-5xl text-white/40">👤</span>
            </div>
          )}
          
          <h1 className="text-2xl font-bold text-white mb-2 leading-tight">
            {personalData?.fullName || 'Your Name'}
          </h1>
          <p className="text-sm text-white/90 font-light tracking-wide">
            {personalData?.professionalTitle || 'Professional Title'}
          </p>
        </div>

        {/* CONTACT SECTION */}
        <div className="mb-8 break-inside-avoid">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
            <Mail size={18} className="text-white" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              CONTACT
            </h3>
          </div>
          <div className="space-y-3 text-xs text-white/95">
            {fieldsOrder.map(field => {
              const value = getFieldValue(field);
              const url = getFieldUrl(field);
              const icon = getFieldIcon(field);
              if (!value) return null;
              
              return (
                <div key={field} className="flex items-start gap-2.5">
                  {icon}
                  {url ? (
                    <a href={url} className="break-all leading-relaxed hover:underline">
                      {value}
                    </a>
                  ) : (
                    <span className="break-all leading-relaxed">{value}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* PROFILE SECTION */}
        {profileData?.entries?.filter(e => e.visible).length > 0 && (
          <div className="mb-8 break-inside-avoid">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              <Award size={18} className="text-white" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {profileData.heading || 'PROFILE'}
              </h3>
            </div>
            <div className="text-xs space-y-2.5 text-white/95 leading-relaxed">
              {profileData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div key={entry.id || index} className="text-justify whitespace-pre-line">
                    {renderHTML(entry.text)}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* LANGUAGES SECTION */}
        {languagesData?.entries?.filter(e => e.visible).length > 0 && (
          <div className="mb-8 break-inside-avoid">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              <Globe size={18} className="text-white" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {languagesData.heading || 'LANGUAGES'}
              </h3>
            </div>
            <div className="space-y-4">
              {languagesData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div key={entry.id || index} className="break-inside-avoid">
                    <div className="text-xs font-semibold mb-2 text-white">{entry.language}</div>
                    {entry.language_level && (
                      <div className="flex gap-1.5">
                        {getLanguageLevelDots(entry.language_level)}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* CERTIFICATES SECTION */}
        {certificatesData?.entries?.filter(e => e.visible).length > 0 && (
          <div className="mb-8 break-inside-avoid">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              <Award size={18} className="text-white" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {certificatesData.heading || 'AWARDS'}
              </h3>
            </div>
            <div className="space-y-3.5 text-xs text-white/95">
              {certificatesData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div key={entry.id || index} className="break-inside-avoid">
                    <div className="font-semibold text-white mb-1 text-xs leading-snug">{entry.certificate}</div>
                    {entry.additional_info && (
                      <div className="text-[11px] text-white/80 leading-relaxed whitespace-pre-line">
                        {renderHTML(entry.additional_info)}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* INTERESTS SECTION */}
        {interestsData?.entries?.filter(e => e.visible).length > 0 && (
          <div className="break-inside-avoid">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              <Heart size={18} className="text-white" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {interestsData.heading || 'INTERESTS'}
              </h3>
            </div>
            <div className="space-y-2.5">
              {interestsData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div 
                    key={entry.id || index}
                    className="text-xs text-white/90 flex items-start gap-2"
                  >
                    <span className="text-white/60 mt-0.5">•</span>
                    <span>{entry.interest}</span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSection = (section) => {
    return (
      <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-4 break-inside-avoid">
        {section.heading && (
          <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-gray-300">
            {section.type === 'experience' && <div className="p-2 rounded" style={{ backgroundColor: '#1e3a5f' }}><Briefcase size={18} className="text-white" /></div>}
            {section.type === 'education' && <div className="p-2 rounded" style={{ backgroundColor: '#1e3a5f' }}><GraduationCap size={18} className="text-white" /></div>}
            {section.type === 'skills' && <div className="p-2 rounded" style={{ backgroundColor: '#1e3a5f' }}><Lightbulb size={18} className="text-white" /></div>}
            {section.type === 'projects' && <div className="p-2 rounded" style={{ backgroundColor: '#1e3a5f' }}><FolderOpen size={18} className="text-white" /></div>}
            <h2 className="text-base font-bold uppercase tracking-wider" style={{ color: '#1e3a5f' }}>
              {section.heading}
            </h2>
          </div>
        )}
        <div className="space-y-4">
          {section.entries.map((entry) => (
            <div key={entry.id} className="break-inside-avoid">
              {renderEntry(section.type, entry)}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderEntry = (type, entry) => {
    switch (type) {
      case 'experience':
        return (
          <div>
            <div className="mb-2">
              <h3 className="text-sm font-bold text-gray-900 mb-1">{entry.employer}</h3>
              <div className="flex justify-between items-start mb-2">
                <p className="text-xs font-semibold text-gray-700">{entry.job_title || entry.jobTitle}</p>
                <span className="text-[11px] text-gray-600 italic whitespace-nowrap ml-4">
                  {entry.start_date && formatDate(entry.start_date)} - {entry.is_current || entry.isCurrent ? 'present' : formatDate(entry.end_date)} | {entry.location || 'Remote'}
                </span>
              </div>
            </div>
            {entry.description && (
              <div className="text-[11px] text-gray-700 leading-relaxed">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div>
            <div className="mb-1.5">
              <h3 className="text-sm font-bold text-gray-900">{entry.degree}</h3>
              <p className="text-xs text-gray-700 font-semibold mt-1">{entry.school}</p>
              <span className="text-[11px] text-gray-600 italic">
                {entry.start_date && formatDate(entry.start_date)} - {entry.is_current ? 'Present' : formatDate(entry.end_date)}
              </span>
            </div>
            {entry.description && (
              <div className="text-[11px] text-gray-600 leading-relaxed mt-2">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div>
            <div className="mb-1.5">
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-bold text-gray-900">{entry.project_title || entry.projectTitle}</h3>
                {(entry.start_date || entry.end_date) && (
                  <span className="text-[11px] text-gray-600 italic whitespace-nowrap ml-4">
                    {formatDate(entry.start_date)} - {entry.is_ongoing ? 'Ongoing' : formatDate(entry.end_date)}
                  </span>
                )}
              </div>
              {entry.subtitle && (
                <p className="text-xs text-gray-700 font-semibold mt-1 whitespace-pre-line">
                  {renderHTML(entry.subtitle)}
                </p>
              )}
            </div>
            {entry.description && (
              <div className="text-[11px] text-gray-600 leading-relaxed">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'skills':
        return (
          <div className="flex items-start gap-2 text-[11px] text-gray-700">
            <span className="text-gray-400 mt-1 flex-shrink-0">•</span>
            <span className="flex-1">
              <span className="font-semibold">{entry.skill}</span>
              {entry.information && (
                <span className="text-gray-600"> - {renderHTML(entry.information)}</span>
              )}
            </span>
          </div>
        );
      
      default:
        return null;
    }
  };

  if (pages.length === 0) {
    return (
      <div className="p-10 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading template...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <style>{`
        .rendered-html-content ul {
          margin: 4px 0;
          padding-left: 18px;
          list-style-type: disc;
        }
        .rendered-html-content ol {
          margin: 4px 0;
          padding-left: 18px;
          list-style-type: decimal;
        }
        .rendered-html-content ul li,
        .rendered-html-content ol li {
          margin: 2px 0;
          display: list-item;
          line-height: 1.4;
        }
        .rendered-html-content strong {
          font-weight: 700;
        }
        .rendered-html-content em {
          font-style: italic;
        }
        .rendered-html-content u {
          text-decoration: underline;
        }
        .rendered-html-content p {
          margin: 3px 0;
        }
        
        @media print {
          .cv-page {
            page-break-after: always;
            break-after: page;
          }
          
          .cv-page:last-child {
            page-break-after: auto;
          }
          
          .break-inside-avoid {
            page-break-inside: avoid;
            break-inside: avoid;
          }
          
          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>

      {pages.map((page, pageIndex) => (
        <div
          key={pageIndex}
          className="cv-page w-full bg-white font-sans flex overflow-hidden"
          style={{ 
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm'
          }}
        >
          {/* LEFT SIDEBAR */}
          <div className="w-[35%] text-white flex flex-col" style={{ backgroundColor: '#1e3a5f' }}>
            {page.isFirstPage ? renderSidebar() : <div className="px-6 py-8" />}
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="w-[65%] bg-white">
            <div className="p-8 pt-10">
              {/* Full-width sections */}
              {page.fullWidth && page.fullWidth.map(section => renderSection(section))}
              
              {/* Main column sections */}
              {page.mainColumn && page.mainColumn.map(section => renderSection(section))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AtlanticBlueTemplate;