// src/components/templates/FlowerTemplate.js
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/pagination';

function FlowerTemplate({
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
  const template = 'flower';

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
      
      const paginatedPages = paginateSections(sections, template);
      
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
      console.error('❌ Flower - Error:', error);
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
      email: <Mail size={12} className="text-gray-500" />,
      phone: <Phone size={12} className="text-gray-500" />,
      location: <MapPin size={12} className="text-gray-500" />,
      linkedin: <Linkedin size={12} className="text-gray-500" />,
      website: <Globe size={12} className="text-gray-500" />,
      github: <Github size={12} className="text-gray-500" />,
      nationality: <Flag size={12} className="text-gray-500" />,
      dateOfBirth: <Calendar size={12} className="text-gray-500" />,
      drivingLicense: <Car size={12} className="text-gray-500" />,
      disability: <Heart size={12} className="text-gray-500" />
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
      <div className="flex items-start gap-6 mb-6 pb-6 border-b-2 border-gray-300 break-inside-avoid">
        {/* Photo */}
        {personalData?.photo ? (
          <img 
            src={personalData.photo} 
            alt={personalData.fullName}
            className="w-28 h-28 rounded-full object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl text-gray-400">👤</span>
          </div>
        )}
        
        {/* Name and contact */}
        <div className="flex-1 pt-2">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            {personalData?.fullName || 'Your Name'}
          </h1>
          <p className="text-base italic text-gray-600 mb-4">
            {personalData?.professionalTitle || 'Professional Title'}
          </p>
          
          {/* Contact info - grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-700">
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
      </div>
    );
  };

  const getSectionIcon = (type) => {
    const icons = {
      profile: '📋',
      experience: '💼',
      education: '🎓',
      languages: '🌐',
      skills: '⚙️',
      certificates: '🏆',
      projects: '📁',
      interests: '❤️'
    };
    return icons[type] || '📋';
  };

  const renderSection = (section) => {
    return (
      <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-6 break-inside-avoid">
        {section.heading && (
          <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#5a7c5e]">
            <div className="w-6 h-6 bg-[#5a7c5e] rounded flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs">{getSectionIcon(section.type)}</span>
            </div>
            <h2 className="text-base font-bold text-[#5a7c5e]">{section.heading}</h2>
          </div>
        )}
        <div className="space-y-4">
          {section.entries.map((entry) => renderEntry(section.type, entry))}
        </div>
      </section>
    );
  };

  const renderEntry = (type, entry) => {
    switch (type) {
      case 'profile':
        return (
          <div key={entry.id} className="text-sm text-gray-700 leading-relaxed text-justify break-inside-avoid">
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
                {entry.start_date && new Date(entry.start_date || entry.startDate).getFullYear()} – {entry.is_current || entry.isCurrent ? 'present' : entry.end_date && new Date(entry.end_date || entry.endDate).getFullYear()}
              </span>
            </div>
            <p className="text-xs italic text-gray-600 mb-1">{entry.employer}</p>
            {entry.location && (
              <p className="text-xs text-gray-500 mb-2">{entry.location}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed">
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
                {entry.start_date && new Date(entry.start_date || entry.startDate).getFullYear()} – {entry.end_date && new Date(entry.end_date || entry.endDate).getFullYear()}
              </span>
            </div>
            <p className="text-xs italic text-gray-600">{entry.school}</p>
            {entry.location && (
              <p className="text-xs text-gray-500">{entry.location}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-relaxed mt-1">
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
                  {entry.start_date && new Date(entry.start_date || entry.startDate).getFullYear()} – {entry.is_ongoing || entry.isOngoing ? 'present' : entry.end_date && new Date(entry.end_date || entry.endDate).getFullYear()}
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
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm font-bold text-gray-900">{entry.language}</span>
              {entry.language_level && (
                <span className="text-xs text-gray-500">
                  ({entry.language_level.charAt(0).toUpperCase() + entry.language_level.slice(1)})
                </span>
              )}
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex items-start gap-2">
              <span className="text-gray-500">•</span>
              <div className="flex-1">
                <span className="text-sm text-gray-700">{entry.skill}</span>
                {entry.information && (
                  <span className="text-xs text-gray-600"> - {entry.information.replace(/<[^>]*>/g, '')}</span>
                )}
              </div>
            </div>
          </div>
        );
      
      case 'certificates':
        return (
          <div key={entry.id} className="text-sm text-gray-700 break-inside-avoid flex items-start gap-2">
            <span>•</span>
            <div>
              <span className="font-medium">{entry.certificate}</span>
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
          <span key={entry.id} className="inline-block text-sm text-gray-700 mr-3">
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
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-[#5a7c5e]"></div>
        <p className="mt-4 text-gray-600">Loading template...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <style>{`
        .flower-template {
          position: relative;
        }
        
        .flower-template::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.15'%3E%3Cpath d='M20 40 Q30 20 40 40' fill='%2391b894' stroke='%2391b894' stroke-width='1'/%3E%3Cpath d='M40 40 Q50 60 60 40' fill='%2391b894' stroke='%2391b894' stroke-width='1'/%3E%3Cellipse cx='30' cy='45' rx='8' ry='12' fill='%23a8c9ab' transform='rotate(-30 30 45)'/%3E%3Cellipse cx='50' cy='45' rx='8' ry='12' fill='%23a8c9ab' transform='rotate(30 50 45)'/%3E%3Cpath d='M160 30 Q170 15 180 30' fill='%2391b894' stroke='%2391b894' stroke-width='1'/%3E%3Cellipse cx='170' cy='28' rx='6' ry='10' fill='%23a8c9ab' transform='rotate(-20 170 28)'/%3E%3Cpath d='M10 170 Q20 155 30 170' fill='%2391b894' stroke='%2391b894' stroke-width='1'/%3E%3Cellipse cx='20' cy='168' rx='7' ry='11' fill='%23a8c9ab' transform='rotate(15 20 168)'/%3E%3Cpath d='M150 160 Q160 145 170 160' fill='%2391b894' stroke='%2391b894' stroke-width='1'/%3E%3Cellipse cx='160' cy='158' rx='6' ry='10' fill='%23a8c9ab'/%3E%3Ccircle cx='180' cy='100' r='4' fill='%23b8d4bb'/%3E%3Ccircle cx='25' cy='100' r='3' fill='%23b8d4bb'/%3E%3C/g%3E%3C/svg%3E");
          background-repeat: repeat;
          background-size: 200px 200px;
          pointer-events: none;
          z-index: 0;
        }
        
        .flower-template > div {
          position: relative;
          z-index: 1;
        }
        
        .flower-template .rendered-html-content ul {
          margin: 4px 0;
          padding-left: 18px;
          list-style-type: disc;
        }
        .flower-template .rendered-html-content ol {
          margin: 4px 0;
          padding-left: 18px;
          list-style-type: decimal;
        }
        .flower-template .rendered-html-content li {
          margin: 2px 0;
          line-height: 1.5;
          display: list-item;
        }
        .flower-template .rendered-html-content strong {
          font-weight: 700;
        }
        .flower-template .rendered-html-content em {
          font-style: italic;
        }
        .flower-template .rendered-html-content u {
          text-decoration: underline;
        }
        .flower-template .rendered-html-content p {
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
          className="cv-page flower-template w-full bg-white"
          style={{ 
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm'
          }}
        >
          <div className="p-12">
            {page.isFirstPage && renderHeader()}
            
            <div>
              {/* Full width sections */}
              {page.fullWidth && page.fullWidth.map(section => renderSection(section))}
              
              {/* Main column sections */}
              {page.mainColumn && page.mainColumn.map(section => renderSection(section))}
              
              {/* Two column layout for Languages/Skills if they're in sidebar */}
              {page.sidebar && page.sidebar.length > 0 && (
                <div className="grid grid-cols-2 gap-12 border-t border-gray-300 pt-6 mt-6">
                  <div>
                    {page.sidebar
                      .filter(s => s.type === 'languages')
                      .map(section => renderSection(section))}
                  </div>
                  <div>
                    {page.sidebar
                      .filter(s => s.type === 'skills')
                      .map(section => renderSection(section))}
                  </div>
                </div>
              )}
              
              {/* Other sidebar sections that aren't Languages or Skills */}
              {page.sidebar && page.sidebar
                .filter(s => s.type !== 'languages' && s.type !== 'skills')
                .map(section => renderSection(section))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FlowerTemplate;