// src/components/templates/CyanGrayTemplate.js - UPDATED VERSION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationcyangray';

function CyanGrayTemplate({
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
          sidebarLeft: [],
          sidebarRight: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(sections);
      
      if (paginatedPages.length === 0) {
        setPages([{
          fullWidth: [],
          sidebarLeft: [],
          sidebarRight: [],
          isFirstPage: true
        }]);
      } else {
        setPages(paginatedPages);
      }
    } catch (error) {
      console.error('❌ Cyan Gray - Error:', error);
      setPages([{
        fullWidth: [],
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

  const getFieldIcon = (field) => {
    const iconMap = {
      email: <Mail size={11} className="text-white" strokeWidth={2.5} />,
      phone: <Phone size={11} className="text-white" strokeWidth={2.5} />,
      location: <MapPin size={11} className="text-white" strokeWidth={2.5} />,
      linkedin: <Linkedin size={11} className="text-white" strokeWidth={2.5} />,
      website: <Globe size={11} className="text-white" strokeWidth={2.5} />,
      github: <Github size={11} className="text-white" strokeWidth={2.5} />,
      nationality: <Flag size={11} className="text-white" strokeWidth={2.5} />,
      dateOfBirth: <Calendar size={11} className="text-white" strokeWidth={2.5} />,
      drivingLicense: <Car size={11} className="text-white" strokeWidth={2.5} />,
      disability: <Heart size={11} className="text-white" strokeWidth={2.5} />
    };
    
    return (
      <div className="w-5 h-5 bg-[#7fa8ad] flex items-center justify-center flex-shrink-0">
        {iconMap[field]}
      </div>
    );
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
      <div className="flex items-start gap-6 mb-3">
        {personalData?.photo && (
          <div className="flex-shrink-0">
            <img 
              src={personalData.photo} 
              alt={personalData.fullName || 'Profile'}
              className="w-32 h-32 rounded-full object-cover border-4 border-gray-300"
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h1 className="text-4xl font-bold text-gray-900 mb-1">
            {personalData?.fullName || 'Your Name'}
          </h1>
          <h2 className="text-xl italic text-gray-700 mb-2">
            {personalData?.professionalTitle || 'Your Professional Title'}
          </h2>
          
          <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
            {fieldsOrder.map(field => {
              const value = getFieldValue(field);
              const url = getFieldUrl(field);
              if (!value) return null;
              
              return (
                <div key={field} className="flex items-center gap-2 min-w-0">
                  {getFieldIcon(field)}
                  {url ? (
                    <a href={url} className="text-sm text-gray-700 hover:underline truncate">
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-gray-700 truncate">{value}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderSection = (section, pageIndex, sectionIndex) => {
    const sectionKey = section.sectionId || `${section.type}-p${pageIndex}-s${sectionIndex}-${section.entries[0]?.id || 'empty'}`;
    
    return (
      <section key={sectionKey} className="mb-3 break-inside-avoid">
        {section.heading && (
          <h3 className="text-xs font-bold text-gray-900 mb-1.5 pb-1 border-b-2 border-[#7fa8ad] uppercase tracking-wider w-1/2">
            {section.heading}
          </h3>
        )}
        <div className="space-y-1.5">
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
          <div className="text-sm text-gray-700 leading-relaxed break-words" style={{ textAlign: 'justify', wordSpacing: 'normal' }}>
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div className="mb-1.5">
            <div className="flex justify-between items-start mb-0.5 gap-2">
              <h4 className="font-bold text-gray-900 text-sm flex-1 break-words leading-tight" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', maxWidth: '68%' }}>
                {entry.job_title || entry.jobTitle}
              </h4>
              <span className="text-xs text-gray-600 whitespace-nowrap flex-shrink-0" style={{ maxWidth: '32%' }}>
                {entry.start_date && formatDate(entry.start_date)}{entry.start_date && (entry.end_date || entry.is_current || entry.isCurrent) && ' – '}{entry.is_current || entry.isCurrent ? 'Present' : entry.end_date ? formatDate(entry.end_date) : ''}{entry.location && ` | ${entry.location}`}
              </span>
            </div>
            <p className="text-xs text-gray-600 italic mb-0.5 break-words">{entry.employer}</p>
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere', hyphens: 'auto' }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div className="mb-1.5">
            <div className="flex justify-between items-start mb-0.5">
              <h4 className="font-bold text-gray-900 text-sm flex-1 pr-4 break-words">
                {entry.degree}
              </h4>
              {(entry.start_date || entry.end_date) && (
                <span className="text-xs text-gray-600 whitespace-nowrap flex-shrink-0">
                  {entry.start_date && formatDate(entry.start_date)}{entry.start_date && (entry.end_date || entry.is_current) && ' – '}{entry.is_current ? 'Present' : entry.end_date ? formatDate(entry.end_date) : ''}{entry.location && ` | ${entry.location}`}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-600 italic">{entry.school}</p>
            {entry.description && (
              <div className="text-xs text-gray-700 mt-1 pr-2">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div className="mb-1.5 break-words" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
            <h4 className="font-bold text-gray-900 text-sm mb-0.5">
              {entry.project_title || entry.projectTitle}
            </h4>
            {entry.subtitle && (
              <p className="text-xs text-gray-700 italic mb-0.5">{entry.subtitle}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'skills':
        return (
          <div className="mb-1.5">
            <p className="font-bold text-gray-900 text-xs mb-0.5">{entry.skill}</p>
            {entry.information && (
              <p className="text-xs text-gray-700 leading-relaxed">
                {entry.information.replace(/<[^>]*>/g, '').trim()}
              </p>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div className="mb-1.5">
            <p className="font-bold text-gray-900 text-xs mb-0.5">{entry.language}</p>
            <p className="text-xs text-gray-700">{entry.language_level_display || entry.languageLevel || 'Not specified'}</p>
          </div>
        );
      
      case 'certificates':
        return (
          <div className="mb-1.5">
            <p className="font-bold text-gray-900 text-xs mb-0.5">{entry.certificate}</p>
            {entry.additional_info && (
              <p className="text-xs text-gray-700">
                {entry.additional_info.replace(/<[^>]*>/g, '').trim()}
              </p>
            )}
          </div>
        );
      
      case 'interests':
        return (
          <div className="text-xs text-gray-700 mb-1 flex items-start">
            <span className="mr-2">•</span>
            <span>{entry.interest}</span>
          </div>
        );
      
      default:
        return null;
    }
  };

  if (pages.length === 0) {
    return (
      <div className="p-10 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-[#7fa8ad]"></div>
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
          className="cv-page w-full bg-white font-sans relative overflow-hidden"
          style={{ 
            border: '14px solid #7fa8ad',
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm'
          }}
        >
          <div className="p-10 h-full flex flex-col overflow-hidden" style={{ paddingTop: '50px', paddingBottom: '50px' }}>
            {page.isFirstPage && renderHeader()}

            <div className="space-y-3 flex-1 overflow-hidden">
              {page.fullWidth && page.fullWidth.map((section, sectionIndex) => 
                renderSection(section, pageIndex, `fw-${sectionIndex}`)
              )}
              
              {(page.sidebarLeft?.length > 0 || page.sidebarRight?.length > 0) && (
                <div className="grid grid-cols-2 gap-12">
                  <div className="space-y-3 min-w-0">
                    {page.sidebarLeft && page.sidebarLeft.map((section, sectionIndex) => 
                      renderSection(section, pageIndex, `sl-${sectionIndex}`)
                    )}
                  </div>
                  <div className="space-y-3 min-w-0">
                    {page.sidebarRight && page.sidebarRight.map((section, sectionIndex) => 
                      renderSection(section, pageIndex, `sr-${sectionIndex}`)
                    )}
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

export default CyanGrayTemplate;