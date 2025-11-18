// src/components/templates/AtlanticBlueTemplate.js - WITH SECTION CUSTOMIZER INTEGRATION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Award, Heart, Briefcase, GraduationCap, Lightbulb, FolderOpen, Flag, Calendar, Car } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationatlanticblue';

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
  customizeSettings, 
  fieldsOrder = ['email', 'phone', 'location', 'linkedin', 'website', 'github', 'nationality', 'dateOfBirth', 'drivingLicense', 'disability']
}) {
  
  const [pages, setPages] = useState([]);
  
  // ✅ EXTRAIRE LES SETTINGS DE TYPOGRAPHIE
  const typography = customizeSettings?.typography || {
    body_font: 'source-sans-pro',
    heading_font: 'source-sans-pro',
    body_size: 11,
    heading_size: 16,
    line_height: 1.5
  };

  // Mapper les noms de polices vers leurs fontFamily CSS
  const getFontFamily = (fontValue) => {
    const fontMap = {
      'source-sans-pro': "'Source Sans Pro', sans-serif",
      'karla': "'Karla', sans-serif",
      'mulish': "'Mulish', sans-serif",
      'work-sans': "'Work Sans', sans-serif",
      'open-sans': "'Open Sans', sans-serif",
      'ibm-plex-sans': "'IBM Plex Sans', sans-serif",
      'lato': "'Lato', serif",
      'titillium-web': "'Titillium Web', serif",
      'barlow': "'Barlow', serif",
      'jost': "'Jost', monospace",
      'fira-sans': "'Fira Sans', monospace",
      'roboto': "'Roboto', monospace",
      'rubik': "'Rubik', monospace",
      'asap': "'Asap', monospace",
      'nunito': "'Nunito', monospace"
    };
    return fontMap[fontValue] || "'Source Sans Pro', sans-serif";
  };

  const bodyFontFamily = getFontFamily(typography.body_font);
  const headingFontFamily = getFontFamily(typography.heading_font);
  
  // ✅ EXTRAIRE LES COULEURS
  const colors = customizeSettings?.colors || {
    primary: '#1e3a5f',
    secondary: '#ffffff',
    text: '#333333',
    accent: '#ff69b4'
  };

  // ✅ EXTRAIRE LES SETTINGS DE LAYOUT
  const layout = customizeSettings?.layout || {
    type: 'sidebar-left',
    sidebarWidth: 'medium',
    spacing: 'normal',
    margins: 'normal'
  };

  // ✅ EXTRAIRE LES SETTINGS DE SECTIONS
  const sectionSettings = customizeSettings?.sections || {
    order: ['profile', 'experience', 'education', 'skills', 'projects', 'certificates', 'languages', 'interests'],
    visibility: {
      profile: true,
      experience: true,
      education: true,
      skills: true,
      projects: true,
      certificates: true,
      languages: true,
      interests: true
    },
    dividerStyle: 'line',
    showIcons: true,
    iconPosition: 'left'
  };

  // ✅ CALCULER LA LARGEUR DE LA SIDEBAR EN FONCTION DU SETTING
  const getSidebarWidth = () => {
    const widthMap = {
      'small': '30%',
      'medium': '35%',
      'large': '40%'
    };
    return widthMap[layout.sidebarWidth] || '35%';
  };

  // ✅ CALCULER L'ESPACEMENT EN FONCTION DU SETTING
  const getSpacing = () => {
    const spacingMap = {
      'compact': { section: 'mb-3', entry: 'space-y-2' },
      'normal': { section: 'mb-4', entry: 'space-y-4' },
      'spacious': { section: 'mb-6', entry: 'space-y-6' }
    };
    return spacingMap[layout.spacing] || spacingMap.normal;
  };

  // ✅ CALCULER LES MARGES EN FONCTION DU SETTING
  const getMargins = () => {
    const marginMap = {
      'narrow': { x: 'px-6', y: 'py-8' },
      'normal': { x: 'px-8', y: 'py-10' },
      'wide': { x: 'px-10', y: 'py-12' }
    };
    return marginMap[layout.margins] || marginMap.normal;
  };

  // ✅ FONCTION POUR OBTENIR LE SÉPARATEUR
  const renderDivider = () => {
    switch (sectionSettings.dividerStyle) {
      case 'none':
        return null;
      case 'line':
        return <div className="border-b-2 border-gray-300 pb-3 mb-4"></div>;
      case 'dotted':
        return <div className="border-b-2 border-dotted border-gray-300 pb-3 mb-4"></div>;
      case 'double':
        return <div className="pb-3 mb-4"><div className="border-b border-gray-300 mb-1"></div><div className="border-b border-gray-300"></div></div>;
      case 'thick':
        return <div className="border-b-4 border-gray-300 pb-3 mb-4"></div>;
      default:
        return <div className="border-b-2 border-gray-300 pb-3 mb-4"></div>;
    }
  };

  const sidebarWidth = getSidebarWidth();
  const spacing = getSpacing();
  const margins = getMargins();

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
      
      // ✅ PRÉPARER LES SECTIONS EN TENANT COMPTE DE L'ORDRE ET DE LA VISIBILITÉ
      const sections = prepareSections(cvData);
      
      // ✅ FILTRER LES SECTIONS VISIBLES
      const visibleSections = sections.filter(section => 
        sectionSettings.visibility[section.type] !== false
      );
      
      // ✅ RÉORGANISER SELON L'ORDRE DÉFINI
      const orderedSections = [];
      sectionSettings.order.forEach(sectionType => {
        const section = visibleSections.find(s => s.type === sectionType);
        if (section) {
          orderedSections.push(section);
        }
      });
      
      // Ajouter les sections non listées à la fin
      visibleSections.forEach(section => {
        if (!sectionSettings.order.includes(section.type)) {
          orderedSections.push(section);
        }
      });
      
      if (orderedSections.length === 0) {
        setPages([{
          sidebar: [],
          mainColumn: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(orderedSections);
      
      if (paginatedPages.length === 0) {
        setPages([{
          sidebar: [],
          mainColumn: [],
          isFirstPage: true
        }]);
      } else {
        setPages(paginatedPages);
      }
    } catch (error) {
      console.error('❌ Atlantic Blue - Error:', error);
      setPages([{
        sidebar: [],
        mainColumn: [],
        isFirstPage: true
      }]);
    }
  }, [
    personalData, profileData, educationData, experienceData,
    skillsData, projectsData, certificatesData, interestsData, languagesData,
    sectionSettings // ✅ Ajouter sectionSettings comme dépendance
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

  // ✅ FONCTION POUR OBTENIR L'ICÔNE DE SECTION
  const getSectionIcon = (type) => {
    if (!sectionSettings.showIcons) return null;
    
    const iconMap = {
      profile: <Award size={18} className="text-white" />,
      experience: <Briefcase size={18} className="text-white" />,
      education: <GraduationCap size={18} className="text-white" />,
      skills: <Lightbulb size={18} className="text-white" />,
      projects: <FolderOpen size={18} className="text-white" />,
      certificates: <Award size={18} className="text-white" />,
      languages: <Globe size={18} className="text-white" />,
      interests: <Heart size={18} className="text-white" />
    };
    
    return iconMap[type] || null;
  };

  const renderSidebarSection = (section) => {
    const icon = getSectionIcon(section.type);
    
    switch (section.type) {
      case 'profile':
        return (
          <div key={section.type} className={`${spacing.section} break-inside-avoid`}>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              {icon}
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {section.heading}
              </h3>
            </div>
            <div className="text-xs space-y-2.5 text-white/95 leading-relaxed">
              {section.entries.map((entry, index) => (
                <div key={entry.id || index} className="text-justify whitespace-pre-line">
                  {renderHTML(entry.text)}
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'languages':
        return (
          <div key={section.type} className={`${spacing.section} break-inside-avoid`}>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              {icon}
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {section.heading}
              </h3>
            </div>
            <div className="space-y-4">
              {section.entries.map((entry, index) => (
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
        );
      
      case 'certificates':
        return (
          <div key={section.type} className={`${spacing.section} break-inside-avoid`}>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              {icon}
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {section.heading}
              </h3>
            </div>
            <div className="space-y-3.5 text-xs text-white/95">
              {section.entries.map((entry, index) => (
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
        );
      
      case 'interests':
        return (
          <div key={section.type} className="break-inside-avoid">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              {icon}
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {section.heading}
              </h3>
            </div>
            <div className="space-y-2.5">
              {section.entries.map((entry, index) => (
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
        );
      
      default:
        return null;
    }
  };

  const renderSidebar = (sidebarSections) => {
    return (
      <div className={`${margins.x} ${margins.y} flex-1`}>
        {/* Photo & Name Section */}
        <div className={`${spacing.section} text-center break-inside-avoid`}>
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
          
          <h1 
            className="font-bold text-white mb-2 leading-tight"
            style={{ fontSize: `${typography.heading_size}pt` }}
          >
            {personalData?.fullName || 'Your Name'}
          </h1>
          <p 
            className="text-white/90 font-light tracking-wide"
            style={{ fontSize: `${typography.body_size}pt` }}
          >
            {personalData?.professionalTitle || 'Professional Title'}
          </p>
        </div>

        {/* CONTACT SECTION */}
        <div className={`${spacing.section} break-inside-avoid`}>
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

        {/* Dynamic sidebar sections */}
        {sidebarSections.map(section => renderSidebarSection(section))}
      </div>
    );
  };

  const renderMainColumnSection = (section) => {
    const icon = getSectionIcon(section.type);
    
    return (
      <section key={section.sectionId || `${section.type}-${section.entries[0]?.id}`} className={`${spacing.section} break-inside-avoid`}>
        {section.heading && (
          <>
            <div className="flex items-center gap-3 mb-4">
              {icon && <div className="p-2 rounded" style={{ backgroundColor: colors.primary }}>{icon}</div>}
              <h2 className="text-base font-bold uppercase tracking-wider" style={{ color: colors.primary }}>
                {section.heading}
              </h2>
            </div>
            {renderDivider()}
          </>
        )}
        <div className={spacing.entry}>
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
              <h3 className="text-sm font-bold mb-1" style={{ color: colors.text }}>{entry.employer}</h3>
              <div className="flex justify-between items-start mb-2">
                <p className="text-xs font-semibold" style={{ color: colors.text }}>{entry.job_title || entry.jobTitle}</p>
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
              <h3 className="text-sm font-bold" style={{ color: colors.text }}>{entry.degree}</h3>
              <p className="text-xs font-semibold mt-1" style={{ color: colors.text }}>{entry.school}</p>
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
                <h3 className="text-sm font-bold" style={{ color: colors.text }}>{entry.project_title || entry.projectTitle}</h3>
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
              <span className="font-semibold" style={{ color: colors.text }}>{entry.skill}</span>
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
    <div className="cv-template-root space-y-8">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&family=Karla:wght@400;600;700&family=Mulish:wght@400;600;700&family=Work+Sans:wght@400;600;700&family=Open+Sans:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&family=Lato:wght@400;700&family=Titillium+Web:wght@400;600;700&family=Barlow:wght@400;600;700&family=Jost:wght@400;600;700&family=Fira+Sans:wght@400;600;700&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;700&family=Asap:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap');
        
        .cv-page {
          --color-primary: ${colors.primary};
          --color-secondary: ${colors.secondary};
          --color-text: ${colors.text};
          --color-accent: ${colors.accent};
          font-family: ${bodyFontFamily};
          font-size: ${typography.body_size}pt;
          line-height: ${typography.line_height};
          color: ${colors.text};
        }
        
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
          <div 
            className="text-white flex flex-col" 
            style={{ 
              backgroundColor: colors.primary,
              width: sidebarWidth
            }}
          >
            {page.isFirstPage ? (
              renderSidebar(page.sidebar)
            ) : (
              page.sidebar && page.sidebar.length > 0 ? (
                <div className={`${margins.x} ${margins.y} flex-1`}>
                  {page.sidebar.map(section => renderSidebarSection(section))}
                </div>
              ) : (
                <div className={`${margins.x} ${margins.y}`} />
              )
            )}
          </div>

          <div 
            className="bg-white" 
            style={{ 
              width: `calc(100% - ${sidebarWidth})`
            }}
          >
            <div className={`${margins.x} ${margins.y}`}>
              {page.mainColumn && page.mainColumn.map(section => renderMainColumnSection(section))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AtlanticBlueTemplate;