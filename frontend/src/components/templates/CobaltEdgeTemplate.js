// src/components/templates/CobaltEdgeTemplate.js - FIXED VERSION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationcobaltedge';

function CobaltEdgeTemplate({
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
          mainColumn: [],
          sidebar: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(sections);
      
      if (paginatedPages.length === 0) {
        setPages([{
          fullWidth: [],
          mainColumn: [],
          sidebar: [],
          isFirstPage: true
        }]);
      } else {
        setPages(paginatedPages);
      }
    } catch (error) {
      console.error('❌ CobaltEdge - Error:', error);
      setPages([{
        fullWidth: [],
        mainColumn: [],
        sidebar: [],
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
        className="rendered-html-content"
      />
    );
  };

  const getFieldIcon = (field) => {
    const iconMap = {
      email: <Mail size={14} className="text-white" strokeWidth={2.5} />,
      phone: <Phone size={14} className="text-white" strokeWidth={2.5} />,
      location: <MapPin size={14} className="text-white" strokeWidth={2.5} />,
      linkedin: <Linkedin size={14} className="text-white" strokeWidth={2.5} />,
      website: <Globe size={14} className="text-white" strokeWidth={2.5} />,
      github: <Github size={14} className="text-white" strokeWidth={2.5} />,
      nationality: <Flag size={14} className="text-white" strokeWidth={2.5} />,
      dateOfBirth: <Calendar size={14} className="text-white" strokeWidth={2.5} />,
      drivingLicense: <Car size={14} className="text-white" strokeWidth={2.5} />,
      disability: <Heart size={14} className="text-white" strokeWidth={2.5} />
    };
    return iconMap[field];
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
      <div className="bg-[#0f4c75] text-white px-12 py-8">
        <div className="flex items-start justify-between gap-8">
          {/* Left: Name and contact */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-1">
              {personalData?.fullName || 'Your Name'}
            </h1>
            <p className="text-xl italic text-blue-200 mb-4">
              {personalData?.professionalTitle || 'Professional Title'}
            </p>
            
            {/* Contact info - grid layout */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {fieldsOrder.map(field => {
                const value = getFieldValue(field);
                const url = getFieldUrl(field);
                if (!value) return null;
                
                return (
                  <div key={field} className="flex items-center gap-2 min-w-0">
                    {getFieldIcon(field)}
                    {url ? (
                      <a href={url} className="hover:underline truncate">
                        {value}
                      </a>
                    ) : (
                      <span className="truncate">{value}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Right: Photo */}
          {personalData?.photo && (
            <div className="flex-shrink-0">
              <img 
                src={personalData.photo} 
                alt={personalData.fullName}
                className="w-32 h-32 rounded-full object-cover border-4 border-white"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSection = (section, pageIndex, sectionIndex) => {
    // Use sectionId if available for unique keys
    const sectionKey = section.sectionId || `${section.type}-p${pageIndex}-s${sectionIndex}`;
    
    return (
      <section key={sectionKey} className="mb-6 break-inside-avoid">
        {section.heading && (
          <h2 className="text-base font-bold text-[#0f4c75] mb-3 pb-2 border-b-2 border-[#0f4c75]">
            {section.heading}
          </h2>
        )}
        <div className={section.type === 'languages' ? 'grid grid-cols-2 gap-x-12 gap-y-3' : 'space-y-4'}>
          {section.entries.map((entry) => renderEntry(section.type, entry))}
        </div>
      </section>
    );
  };

  const renderEntry = (type, entry) => {
    switch (type) {
      case 'profile':
        return (
          <div key={entry.id} className="text-sm text-gray-700 leading-relaxed break-inside-avoid">
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold text-gray-900">
                {entry.job_title || entry.jobTitle}
              </h3>
              <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                {formatDate(entry.start_date || entry.startDate)} – {entry.is_current || entry.isCurrent ? formatDate(new Date()) : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p className="text-sm italic text-gray-700 mb-1">
              {entry.employer}
            </p>
            {entry.location && (
              <span className="text-xs text-gray-600">{entry.location}</span>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed mt-2">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold text-gray-900">{entry.degree}</h3>
              <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                {formatDate(entry.start_date || entry.startDate)} – {entry.is_current || entry.isCurrent ? formatDate(new Date()) : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p className="text-sm italic text-gray-700 mb-1">{entry.school}</p>
            {entry.location && (
              <span className="text-xs text-gray-600">{entry.location}</span>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed mt-2">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold text-gray-900">
                {entry.project_title || entry.projectTitle}
              </h3>
              {(entry.start_date || entry.startDate) && (
                <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                  {formatDate(entry.start_date || entry.startDate)} – {entry.is_ongoing || entry.isOngoing ? formatDate(new Date()) : formatDate(entry.end_date || entry.endDate)}
                </span>
              )}
            </div>
            {entry.subtitle && (
              <p className="text-xs text-gray-600 italic mb-1">{entry.subtitle}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div key={entry.id} className="flex justify-between items-start break-inside-avoid">
            <span className="text-sm font-bold text-gray-900">{entry.language}</span>
            <span className="text-sm text-gray-600">
              {entry.language_level_display || entry.languageLevel || 'Not specified'}
            </span>
          </div>
        );
      
      case 'skills':
        return (
          <div key={entry.id} className="text-sm text-gray-700 break-inside-avoid flex items-start gap-2">
            <span className="text-gray-500">•</span>
            <div>
              <span className="font-medium">{entry.skill}</span>
              {entry.information && (
                <span className="text-gray-600"> - {entry.information.replace(/<[^>]*>/g, '')}</span>
              )}
            </div>
          </div>
        );
      
      case 'certificates':
        return (
          <div key={entry.id} className="break-inside-avoid flex items-start gap-2">
            <span className="text-gray-500 text-sm">•</span>
            <div>
              <p className="text-sm font-bold text-gray-900">{entry.certificate}</p>
              {entry.additional_info && (
                <p className="text-xs text-gray-600 mt-0.5">
                  {entry.additional_info.replace(/<[^>]*>/g, '')}
                </p>
              )}
            </div>
          </div>
        );
      
      case 'interests':
        return (
          <div key={entry.id} className="text-sm text-gray-700 break-inside-avoid flex items-start gap-2">
            <span className="text-gray-500">•</span>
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
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-900"></div>
        <p className="mt-4 text-gray-600">Loading template...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <style>{`
        .cobalt-edge-template .rendered-html-content ul {
          margin: 4px 0;
          padding-left: 18px;
          list-style-type: disc;
        }
        .cobalt-edge-template .rendered-html-content ol {
          margin: 4px 0;
          padding-left: 18px;
          list-style-type: decimal;
        }
        .cobalt-edge-template .rendered-html-content li {
          margin: 2px 0;
          line-height: 1.5;
          display: list-item;
        }
        .cobalt-edge-template .rendered-html-content strong {
          font-weight: 700;
        }
        .cobalt-edge-template .rendered-html-content em {
          font-style: italic;
        }
        .cobalt-edge-template .rendered-html-content u {
          text-decoration: underline;
        }
        .cobalt-edge-template .rendered-html-content p {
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
          className="cv-page cobalt-edge-template w-full bg-white"
          style={{ 
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm'
          }}
        >
          {page.isFirstPage && renderHeader()}
          
          <div className="px-12 py-8">
            {page.fullWidth && page.fullWidth.map((section, sectionIndex) => 
              renderSection(section, pageIndex, sectionIndex)
            )}
            {page.mainColumn && page.mainColumn.map((section, sectionIndex) => 
              renderSection(section, pageIndex, sectionIndex)
            )}
            {page.sidebar && page.sidebar.map((section, sectionIndex) => 
              renderSection(section, pageIndex, sectionIndex)
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default CobaltEdgeTemplate;