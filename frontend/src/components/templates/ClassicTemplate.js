// src/components/templates/ClassicTemplate.js - COMPLETE FIXED VERSION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/pagination';

function ClassicTemplate({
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
  const template = 'classic';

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
      console.error('❌ Classic - Error:', error);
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
        className={`w-2 h-2 rounded-full ${i < dots ? 'bg-gray-900' : 'bg-gray-300'}`}
      />
    ));
  };

  const getFieldIcon = (field) => {
    const iconMap = {
      email: <Mail size={13} className="text-gray-600" />,
      phone: <Phone size={13} className="text-gray-600" />,
      location: <MapPin size={13} className="text-gray-600" />,
      linkedin: <Linkedin size={13} className="text-gray-600" />,
      website: <Globe size={13} className="text-gray-600" />,
      github: <Github size={13} className="text-gray-600" />,
      nationality: <Flag size={13} className="text-gray-600" />,
      dateOfBirth: <Calendar size={13} className="text-gray-600" />,
      drivingLicense: <Car size={13} className="text-gray-600" />,
      disability: <Heart size={13} className="text-gray-600" />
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

  const renderHeader = () => {
    return (
      <div className="text-center mb-8 break-inside-avoid">
        <h1 className="text-5xl font-bold text-gray-900 mb-3 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
          {personalData?.fullName || 'Your Name'}
        </h1>
        <p className="text-lg text-gray-600 italic mb-5" style={{ fontFamily: 'Georgia, serif' }}>
          {personalData?.professionalTitle || 'Professional Title'}
        </p>
        
        <div className="flex items-center justify-center gap-6 text-xs text-gray-700 flex-wrap">
          {fieldsOrder.map(field => {
            const value = getFieldValue(field);
            const url = getFieldUrl(field);
            const icon = getFieldIcon(field);
            if (!value) return null;
            
            return (
              <div key={field} className="flex items-center gap-2">
                {icon}
                {url ? (
                  <a href={url} className="hover:underline">{value}</a>
                ) : (
                  <span>{value}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSection = (section) => {
    return (
      <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-8 break-inside-avoid">
        {section.heading && (
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 pb-2 border-b-2 border-gray-900">
            {section.heading}
          </h2>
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
      case 'profile':
        return (
          <div className="text-xs text-gray-800 leading-relaxed" style={{ fontFamily: 'Georgia, serif', textAlign: 'justify' }}>
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div>
            <div className="mb-2">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-sm font-bold text-gray-900">{entry.job_title || entry.jobTitle}</h3>
                <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                  {formatDate(entry.start_date)} - {entry.is_current || entry.isCurrent ? formatDate(new Date()) : formatDate(entry.end_date)}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <p className="text-xs text-gray-700 italic" style={{ fontFamily: 'Georgia, serif' }}>
                  {entry.employer}
                </p>
                {entry.location && (
                  <p className="text-xs text-gray-600 whitespace-nowrap ml-4">{entry.location}</p>
                )}
              </div>
            </div>
            {entry.description && (
              <div className="text-xs text-gray-800 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold text-gray-900">{entry.degree}</h3>
              <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                {formatDate(entry.start_date)} - {entry.is_current ? formatDate(new Date()) : formatDate(entry.end_date)}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <p className="text-xs text-gray-700 italic" style={{ fontFamily: 'Georgia, serif' }}>
                {entry.school}
              </p>
              {entry.location && (
                <p className="text-xs text-gray-600 whitespace-nowrap ml-4">{entry.location}</p>
              )}
            </div>
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed mt-2" style={{ fontFamily: 'Georgia, serif' }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold text-gray-900">{entry.project_title || entry.projectTitle}</h3>
              {(entry.start_date || entry.end_date) && (
                <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                  {formatDate(entry.start_date)} - {entry.is_ongoing ? 'Ongoing' : formatDate(entry.end_date)}
                </span>
              )}
            </div>
            {entry.subtitle && (
              <p className="text-xs text-gray-700 italic mb-2 whitespace-pre-line" style={{ fontFamily: 'Georgia, serif' }}>
                {renderHTML(entry.subtitle)}
              </p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-800 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'skills':
        return (
          <div className="flex items-start gap-2 text-xs text-gray-800">
            <span className="text-gray-500 mt-1">•</span>
            <span className="flex-1" style={{ fontFamily: 'Georgia, serif' }}>
              {entry.skill}
              {entry.information && (
                <span className="text-gray-600"> - {renderHTML(entry.information)}</span>
              )}
            </span>
          </div>
        );
      
      case 'languages':
        return (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-900 font-medium" style={{ fontFamily: 'Georgia, serif' }}>
              {entry.language}
            </span>
            {entry.language_level && (
              <div className="flex gap-1">
                {getLanguageLevelDots(entry.language_level)}
              </div>
            )}
          </div>
        );
      
      case 'certificates':
        return (
          <div>
            <h3 className="text-xs font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
              {entry.certificate}
            </h3>
            {entry.additional_info && (
              <div className="text-xs text-gray-700 italic mt-0.5" style={{ fontFamily: 'Georgia, serif' }}>
                {renderHTML(entry.additional_info)}
              </div>
            )}
          </div>
        );
      
      case 'interests':
        return (
          <span className="text-xs text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
            {entry.interest}
          </span>
        );
      
      default:
        return null;
    }
  };

  if (pages.length === 0) {
    return (
      <div className="p-10 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-gray-800"></div>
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
          className="cv-page w-full bg-white font-sans"
          style={{ 
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm'
          }}
        >
          <div className="p-16">
            {page.isFirstPage && renderHeader()}

            <div className="space-y-6">
              {/* Full-width sections */}
              {page.fullWidth && page.fullWidth.map(section => renderSection(section))}
              
              {/* Two column layout for languages and interests */}
              {(page.sidebarLeft?.length > 0 || page.sidebarRight?.length > 0) && (
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-6">
                    {page.sidebarLeft && page.sidebarLeft.map(section => renderSection(section))}
                  </div>
                  <div className="space-y-6">
                    {page.sidebarRight && page.sidebarRight.map(section => {
                      // Special rendering for interests in classic template
                      if (section.type === 'interests') {
                        return (
                          <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-8 break-inside-avoid">
                            {section.heading && (
                              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 pb-2 border-b-2 border-gray-900">
                                {section.heading}
                              </h2>
                            )}
                            <div className="flex flex-wrap gap-3">
                              {section.entries.map((entry, idx) => (
                                <React.Fragment key={entry.id}>
                                  {renderEntry(section.type, entry)}
                                  {idx < section.entries.length - 1 && <span className="text-gray-400">•</span>}
                                </React.Fragment>
                              ))}
                            </div>
                          </section>
                        );
                      }
                      return renderSection(section);
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ClassicTemplate;