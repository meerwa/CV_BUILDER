// src/components/templates/FlowerTemplate.js - UPDATED VERSION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart, User, Briefcase, GraduationCap, FolderOpen, Wrench, Languages, Award, Heart as HeartIcon } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationflower';
import leavesBackground from './leaves.jpg';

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
      console.error('❌ Flower - Error:', error);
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
        className="rendered-html-content"
      />
    );
  };

  const getFieldIcon = (field) => {
    const iconMap = {
      email: <Mail size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      phone: <Phone size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      location: <MapPin size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      linkedin: <Linkedin size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      website: <Globe size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      github: <Github size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      nationality: <Flag size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      dateOfBirth: <Calendar size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      drivingLicense: <Car size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />,
      disability: <Heart size={12} className="text-[#5a7c5e]" strokeWidth={2.5} />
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
      <div className="flex items-start gap-5 mb-2.5 break-inside-avoid">
        {/* Photo */}
        {personalData?.photo ? (
          <img 
            src={personalData.photo} 
            alt={personalData.fullName}
            className="w-24 h-24 rounded-full object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl text-gray-400">👤</span>
          </div>
        )}
        
        {/* Name and contact */}
        <div className="flex-1 pt-1">
          <h1 className="text-2xl font-bold text-[#5a7c5e] mb-0.5">
            {personalData?.fullName || 'Your Name'}
          </h1>
          <p className="text-sm italic text-gray-600 mb-2">
            {personalData?.professionalTitle || 'Professional Title'}
          </p>
          
          {/* Contact info - grid */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-0.5 text-xs text-gray-700">
            {fieldsOrder.map(field => {
              const value = getFieldValue(field);
              const url = getFieldUrl(field);
              if (!value) return null;
              
              return (
                <div key={field} className="flex items-center gap-1.5 min-w-0">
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
    const iconMap = {
      profile: <User size={16} className="text-[#5a7c5e]" />,
      experience: <Briefcase size={16} className="text-[#5a7c5e]" />,
      education: <GraduationCap size={16} className="text-[#5a7c5e]" />,
      languages: <Languages size={16} className="text-[#5a7c5e]" />,
      skills: <Wrench size={16} className="text-[#5a7c5e]" />,
      certificates: <Award size={16} className="text-[#5a7c5e]" />,
      projects: <FolderOpen size={16} className="text-[#5a7c5e]" />,
      interests: <HeartIcon size={16} className="text-[#5a7c5e]" />
    };
    return iconMap[type] || <User size={16} className="text-[#5a7c5e]" />;
  };

  const renderSection = (section, pageIndex, sectionIndex) => {
    const sectionKey = section.sectionId || `${section.type}-p${pageIndex}-s${sectionIndex}`;
    
    return (
      <section key={sectionKey} className="mb-2.5 break-inside-avoid">
        {section.heading && (
          <div className="flex items-center gap-2 mb-1.5 pb-1 border-b-2 border-[#5a7c5e]">
            {getSectionIcon(section.type)}
            <h2 className="text-sm font-bold text-[#5a7c5e] uppercase tracking-wide">{section.heading}</h2>
          </div>
        )}
        <div className="space-y-2">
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
          <div key={entry.id} className="break-inside-avoid mb-2">
            <div className="flex justify-between items-start mb-0.5">
              <h3 className="text-sm font-bold text-gray-900 flex-1">
                {entry.job_title || entry.jobTitle}
              </h3>
              <div className="text-right ml-4">
                <span className="text-xs text-gray-600 whitespace-nowrap block">
                  {formatDate(entry.start_date || entry.startDate)} – {entry.is_current || entry.isCurrent ? 'Present' : formatDate(entry.end_date || entry.endDate)}
                </span>
                {entry.location && (
                  <span className="text-xs text-gray-500 whitespace-nowrap block">{entry.location}</span>
                )}
              </div>
            </div>
            <p className="text-xs italic text-gray-600 mb-0.5">{entry.employer}</p>
            {entry.description && (
              <div className="text-xs text-gray-700 leading-snug text-justify">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div key={entry.id} className="break-inside-avoid mb-2">
            <div className="flex justify-between items-start mb-0.5">
              <h3 className="text-sm font-bold text-gray-900">{entry.degree}</h3>
              <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                {formatDate(entry.start_date || entry.startDate)} – {entry.is_current ? 'Present' : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p className="text-xs italic text-gray-600">{entry.school}</p>
            {entry.location && (
              <p className="text-xs text-gray-500">{entry.location}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-snug mt-0.5 text-justify">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div key={entry.id} className="break-inside-avoid mb-2">
            <div className="flex justify-between items-baseline mb-0.5">
              <h3 className="text-sm font-bold text-gray-900">
                {entry.project_title || entry.projectTitle}
              </h3>
              {(entry.start_date || entry.startDate) && (
                <span className="text-xs text-gray-600 whitespace-nowrap ml-4">
                  {formatDate(entry.start_date || entry.startDate)} – {entry.is_ongoing || entry.isOngoing ? 'Present' : formatDate(entry.end_date || entry.endDate)}
                </span>
              )}
            </div>
            {entry.subtitle && (
              <p className="text-xs text-gray-600 italic mb-0.5">{entry.subtitle}</p>
            )}
            {entry.description && (
              <div className="text-xs text-gray-700 leading-snug">
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div key={entry.id} className="break-inside-avoid mb-1.5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-900">{entry.language}</span>
              <span className="text-gray-400">•</span>
              <span className="text-xs text-gray-600">
                {entry.language_level_display || entry.languageLevel || 'Not specified'}
              </span>
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div key={entry.id} className="break-inside-avoid mb-1.5">
            <div className="flex items-start gap-2">
              <span className="text-gray-500 text-sm">•</span>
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
          <div key={entry.id} className="text-sm text-gray-700 break-inside-avoid flex items-start gap-2 mb-1.5">
            <span className="text-gray-500">•</span>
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
          <div key={entry.id} className="text-sm text-gray-700 break-inside-avoid flex items-start gap-2 mb-1.5">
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
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-[#5a7c5e]"></div>
        <p className="mt-4 text-gray-600">Loading template...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <style>{`
        .flower-page-wrapper {
          position: relative;
          width: ${A4_DIMENSIONS.WIDTH_PX}px;
          height: ${A4_DIMENSIONS.HEIGHT_PX}px;
          max-width: 21cm;
          background-image: url(${leavesBackground});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          padding: 40px;
        }
        
        .flower-content-wrapper {
          width: 100%;
          height: 100%;
          background-color: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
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
          className="flower-page-wrapper"
        >
          <div className="flower-content-wrapper">
            <div className="cv-page flower-template w-full h-full bg-white">
              <div className="p-12">
                {page.isFirstPage && renderHeader()}
                
                <div>
                  {/* Full width sections */}
                  {page.fullWidth && page.fullWidth.map((section, sectionIndex) => 
                    renderSection(section, pageIndex, `fw-${sectionIndex}`)
                  )}
                  
                  {/* Two column layout for Languages (left) and Interests (right) */}
                  {(page.sidebarLeft?.length > 0 || page.sidebarRight?.length > 0) && (
                    <div className="grid grid-cols-2 gap-6 mt-2.5">
                      <div>
                        {page.sidebarLeft && page.sidebarLeft.map((section, sectionIndex) => 
                          renderSection(section, pageIndex, `sl-${sectionIndex}`)
                        )}
                      </div>
                      <div>
                        {page.sidebarRight && page.sidebarRight.map((section, sectionIndex) => 
                          renderSection(section, pageIndex, `sr-${sectionIndex}`)
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FlowerTemplate;