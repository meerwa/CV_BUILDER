// src/components/templates/PowderBlushTemplate.js - COMPLETE FILE WITH OVERFLOW FIX
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/pagination';

function PowderBlushTemplate({
  personalData,
  profileData,
  educationData,
  experienceData,
  skillsData,
  projectsData,
  certificatesData,
  interestsData,
  languagesData,
  fieldsOrder = ['email', 'phone', 'location', 'linkedin', 'website', 'github']
}) {
  
  const [pages, setPages] = useState([]);
  const template = 'powder-blush';

  useEffect(() => {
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
    const paginatedPages = paginateSections(sections, template);
    console.log('📄 Paginated pages:', paginatedPages);
    setPages(paginatedPages);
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
    const icons = {
      email: <Mail size={12} />,
      phone: <Phone size={12} />,
      location: <MapPin size={12} />,
      linkedin: <Linkedin size={12} />,
      website: <Globe size={12} />,
      github: <Github size={12} />,
      nationality: <Flag size={12} />,
      dateOfBirth: <Calendar size={12} />,
      drivingLicense: <Car size={12} />,
      disability: <Heart size={12} />
    };
    return icons[field] || null;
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
      dateOfBirth: personalData?.dateOfBirth ? new Date(personalData.dateOfBirth).toLocaleDateString() : null,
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
              alt={personalData.fullName}
              className="w-28 h-28 rounded-full object-cover border-4 border-[#e8b4bc]"
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h1 className="text-5xl font-bold text-gray-900 mb-1 break-words">
            {personalData?.fullName || 'Your Name'}
          </h1>
          <h2 className="text-xl text-gray-600 mb-2 break-words">
            {personalData?.professionalTitle || 'Your Professional Title'}
          </h2>
          
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-700">
            {fieldsOrder.map(field => {
              const value = getFieldValue(field);
              const url = getFieldUrl(field);
              if (!value) return null;
              
              return (
                <div key={field} className="flex items-center gap-2 min-w-0">
                  <span className="text-[#e8b4bc] flex-shrink-0">
                    {getFieldIcon(field)}
                  </span>
                  {url ? (
                    <a href={url} className="hover:underline truncate text-gray-700">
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
      </div>
    );
  };

  const renderSection = (section) => {
    return (
      <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-3 break-inside-avoid">
        {section.heading && (
          <h3 className="text-base font-bold text-gray-900 mb-1.5 pb-2 border-b-2 border-[#e8b4bc] uppercase tracking-wide">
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
          <div className="text-sm text-gray-700 leading-relaxed break-words">
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div>
            <div className="flex justify-between items-start gap-4 mb-1">
              <h4 className="font-bold text-gray-900 text-sm break-words flex-1" style={{ wordBreak: 'break-word', maxWidth: '65%' }}>
                {entry.job_title || entry.jobTitle}
              </h4>
              <span className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
                {formatDate(entry.start_date || entry.startDate)} - {entry.is_current || entry.isCurrent ? 'Present' : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p className="text-sm text-gray-700 font-medium break-words">
              {entry.employer} {entry.location && `• ${entry.location}`}
            </p>
            {entry.description && (
              <div className="text-xs text-gray-600 leading-relaxed mt-2 break-words" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere', hyphens: 'auto' }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div>
            <div className="flex justify-between items-start gap-4 mb-1">
              <h4 className="font-bold text-gray-900 text-sm break-words flex-1">
                {entry.degree}
              </h4>
              <span className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
                {entry.start_date && formatDate(entry.start_date)} {entry.start_date && '-'} {entry.is_current ? 'Present' : entry.end_date ? formatDate(entry.end_date) : ''}
              </span>
            </div>
            <p className="text-sm text-gray-700 break-words">{entry.school}</p>
            {entry.description && (
              <div className="text-xs text-gray-600 mt-2 break-words pr-2">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div className="break-words" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
            <h4 className="font-bold text-gray-900 text-sm">
              {entry.project_title || entry.projectTitle}
            </h4>
            {entry.subtitle && (
              <p className="text-sm text-gray-700">{entry.subtitle}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-600 mt-2 pr-2">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'skills':
        return (
          <div>
            <p className="text-sm font-semibold text-gray-800 break-words">
              {entry.skill}
            </p>
            {entry.information && (
              <div className="text-xs text-gray-600 break-words">
                {renderHTML(entry.information)}
              </div>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div className="flex justify-between items-start gap-2">
            <span className="text-sm text-gray-800 font-medium break-words">{entry.language}</span>
            <span className="text-xs text-gray-600 whitespace-nowrap flex-shrink-0">
              {entry.language_level_display || entry.languageLevel}
            </span>
          </div>
        );
      
      case 'certificates':
        return (
          <div>
            <p className="text-sm font-semibold text-gray-800 break-words">
              {entry.certificate}
            </p>
            {entry.additional_info && (
              <div className="text-xs text-gray-600 break-words">
                {renderHTML(entry.additional_info)}
              </div>
            )}
          </div>
        );
      
      case 'interests':
        return (
          <span className="inline-block px-3 py-1 bg-[#e8b4bc]/20 text-gray-800 rounded-full text-xs font-medium break-words mr-2 mb-2">
            {entry.interest}
          </span>
        );
      
      default:
        return null;
    }
  };

  if (pages.length === 0) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <style>{`
        .rendered-html-content ul {
          margin: 6px 0;
          padding-left: 20px;
          list-style-type: disc;
        }
        .rendered-html-content ol {
          margin: 6px 0;
          padding-left: 20px;
          list-style-type: decimal;
        }
        .rendered-html-content ul li,
        .rendered-html-content ol li {
          margin: 3px 0;
          display: list-item;
        }
        .rendered-html-content strong {
          font-weight: bold;
        }
        .rendered-html-content em {
          font-style: italic;
        }
        .rendered-html-content u {
          text-decoration: underline;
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
            border: '12px solid #e8b4bc',
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm'
          }}
        >
          <div className="p-10 h-full flex flex-col overflow-hidden" style={{ paddingTop: '50px', paddingBottom: '50px' }}>
            {page.isFirstPage && renderHeader()}

            {page.fullWidth && page.fullWidth.length > 0 && (
              <div className="mb-3">
                {page.fullWidth.map(section => renderSection(section))}
              </div>
            )}

            {(page.mainColumn?.length > 0 || page.sidebar?.length > 0 || page.sidebarRight?.length > 0) && (
              <div className="grid grid-cols-[1.8fr_1fr] gap-8 flex-1 overflow-hidden">
                <div className="space-y-3 min-w-0 overflow-hidden">
                  {page.mainColumn && page.mainColumn.map(section => renderSection(section))}
                </div>

                <div className="space-y-3 min-w-0 overflow-hidden">
                  {page.sidebar && page.sidebar.map(section => {
                    if (section.type === 'interests') {
                      return (
                        <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-3">
                          <h3 className="text-base font-bold text-gray-900 mb-1.5 pb-2 border-b-2 border-[#e8b4bc] uppercase tracking-wide">
                            {section.heading}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {section.entries.map(entry => renderEntry(section.type, entry))}
                          </div>
                        </section>
                      );
                    }
                    return renderSection(section);
                  })}
                  {page.sidebarRight && page.sidebarRight.map(section => {
                    if (section.type === 'interests') {
                      return (
                        <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-3">
                          <h3 className="text-base font-bold text-gray-900 mb-1.5 pb-2 border-b-2 border-[#e8b4bc] uppercase tracking-wide">
                            {section.heading}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {section.entries.map(entry => renderEntry(section.type, entry))}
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
      ))}
    </div>
  );
}

export default PowderBlushTemplate;