// src/components/templates/CobaltEdgeTemplate.js - WITH SECTION CUSTOMIZER INTEGRATION
import React, { useState, useEffect, useMemo } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart, User, Briefcase, GraduationCap, Wrench, FolderOpen, Award, Languages as LanguagesIcon } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationcobaltedge';

const DEFAULT_SECTION_SETTINGS = {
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

  // ✅ EXTRAIRE LES COULEURS PERSONNALISÉES
  const colors = customizeSettings?.colors || {
    primary: '#0f4c75',
    secondary: '#ffffff',
    text: '#333333',
    accent: '#3498db'
  };

  // ✅ EXTRAIRE LES SETTINGS DE LAYOUT
  const layout = customizeSettings?.layout || {
    type: 'full-width',
    sidebarWidth: 'medium',
    spacing: 'normal',
    margins: 'normal'
  };

  // ✅ EXTRAIRE LES SETTINGS DE SECTIONS
  const sectionSettingsSignature = JSON.stringify(customizeSettings?.sections || {});
  const sectionSettings = useMemo(() => {
    let config = {};
    try {
      config = sectionSettingsSignature ? JSON.parse(sectionSettingsSignature) : {};
    } catch (error) {
      console.warn('CobaltEdge: failed to parse section settings, using defaults.', error);
    }
    return {
      ...DEFAULT_SECTION_SETTINGS,
      ...config,
      order: config.order || DEFAULT_SECTION_SETTINGS.order,
      visibility: {
        ...DEFAULT_SECTION_SETTINGS.visibility,
        ...(config.visibility || {})
      }
    };
  }, [sectionSettingsSignature]);

const getSpacing = () => {
  const spacingMap = {
    'compact': { 
      section: 'mb-2',      // Réduit
      entry: 'space-y-1',
      grid: 'gap-y-1' 
    },
    'normal': { 
      section: 'mb-3',      // Réduit de mb-4 → mb-3
      entry: 'space-y-1.5', // Réduit de space-y-2 → space-y-1.5
      grid: 'gap-y-1.5'     // Réduit
    },
    'spacious': { 
      section: 'mb-5',      // Réduit de mb-6 → mb-5
      entry: 'space-y-2',   // Réduit
      grid: 'gap-y-2'       // Réduit
    }
  };
  return spacingMap[layout.spacing] || spacingMap.normal;
};

  // ✅ CALCULER LES MARGES EN FONCTION DU SETTING
  const getMargins = () => {
    const marginMap = {
      'narrow': { header: 'px-10 py-6', content: 'px-10 py-6' },
      'normal': { header: 'px-12 py-8', content: 'px-12 py-8' },
      'wide': { header: 'px-14 py-10', content: 'px-14 py-10' }
    };
    return marginMap[layout.margins] || marginMap.normal;
  };

  // ✅ FONCTION POUR OBTENIR LE SÉPARATEUR
 const renderDivider = () => {
  switch (sectionSettings.dividerStyle) {
    case 'none':
      return null;
    case 'line':
      return (
        <div className="pb-1" style={{  // Changé de pb-2 → pb-1
          borderBottom: `2px solid ${colors.primary}`,
          marginBottom: '6px'  // Réduit de 8px/12px/16px → 6px
        }}></div>
      );
    case 'dotted':
      return (
        <div className="pb-1" style={{ 
          borderBottom: `2px dotted ${colors.primary}`,
          marginBottom: '6px'
        }}></div>
      );
    case 'double':
      return (
        <div className="pb-1" style={{ 
          marginBottom: '6px'
        }}>
          <div className="mb-0.5" style={{ borderBottom: `1px solid ${colors.primary}` }}></div>
          <div style={{ borderBottom: `1px solid ${colors.primary}` }}></div>
        </div>
      );
    case 'thick':
      return (
        <div className="pb-1" style={{ 
          borderBottom: `4px solid ${colors.primary}`,
          marginBottom: '6px'
        }}></div>
      );
    default:
      return (
        <div className="pb-1" style={{ 
          borderBottom: `2px solid ${colors.primary}`,
          marginBottom: '6px'
        }}></div>
      );
  }
};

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
      
      // ✅ PRÉPARER LES SECTIONS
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
          fullWidth: [],
          mainColumn: [],
          sidebar: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(orderedSections);
      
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
    skillsData, projectsData, certificatesData, interestsData, languagesData,
    sectionSettings // ✅ Ajouter sectionSettings comme dépendance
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

  // ✅ FONCTION POUR OBTENIR L'ICÔNE DE SECTION
  const getSectionIcon = (type) => {
    if (!sectionSettings.showIcons) return null;
    
    const iconMap = {
      profile: <User size={18} style={{ color: colors.primary }} />,
      experience: <Briefcase size={18} style={{ color: colors.primary }} />,
      education: <GraduationCap size={18} style={{ color: colors.primary }} />,
      skills: <Wrench size={18} style={{ color: colors.primary }} />,
      projects: <FolderOpen size={18} style={{ color: colors.primary }} />,
      certificates: <Award size={18} style={{ color: colors.primary }} />,
      languages: <LanguagesIcon size={18} style={{ color: colors.primary }} />,
      interests: <Heart size={18} style={{ color: colors.primary }} />
    };
    
    return iconMap[type] || null;
  };

  const renderHeader = () => {
    return (
      <div className={`text-white ${margins.header}`} style={{ backgroundColor: colors.primary }}>
        <div className="flex items-start justify-between gap-8">
          {/* Left: Name and contact */}
          <div className="flex-1">
            <h1 
              className="font-bold"
              style={{ 
                fontSize: `${typography.heading_size * 1.5}pt`,
                marginBottom: `${spacing.item === 'mb-1' ? '4px' : spacing.item === 'mb-3' ? '8px' : '12px'}`
              }}
            >
              {personalData?.fullName || 'Your Name'}
            </h1>
            <p 
              className="italic"
              style={{ 
                fontSize: `${typography.body_size * 1.2}pt`,
                color: 'rgba(255, 255, 255, 0.8)',
                marginBottom: `${spacing.item === 'mb-1' ? '12px' : spacing.item === 'mb-3' ? '16px' : '20px'}`
              }}
            >
              {personalData?.professionalTitle || 'Professional Title'}
            </p>
            
            {/* Contact info - grid layout */}
            <div className={`grid grid-cols-2 gap-x-6 ${spacing.grid} text-sm`}>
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
    const sectionKey = section.sectionId || `${section.type}-p${pageIndex}-s${sectionIndex}`;
    const icon = getSectionIcon(section.type);
    
    return (
      <section key={sectionKey} className={`${spacing.section} break-inside-avoid`}>
         {section.heading && (
          <>
            <div className="flex items-center gap-2 mb-1">
              {icon}
              <h2 
                className="text-base font-bold"
                style={{ color: colors.primary }}
              >
                {section.heading}
              </h2>
            </div>
            {renderDivider()}
            
          </>
        )}
        <div className={section.type === 'languages' ? `grid grid-cols-2 gap-x-12 ${spacing.grid}` : spacing.entry}>
          {section.entries.map((entry) => renderEntry(section.type, entry))}
        </div>
      </section>
    );
  };

  const renderEntry = (type, entry) => {
    switch (type) {
      case 'profile':
        return (
          <div key={entry.id} className="text-sm leading-relaxed break-inside-avoid" style={{ color: colors.text }}>
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold" style={{ color: colors.primary }}>
                {entry.job_title || entry.jobTitle}
              </h3>
              <span className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>
                {formatDate(entry.start_date || entry.startDate)} – {entry.is_current || entry.isCurrent ? formatDate(new Date()) : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p className="text-sm italic mb-1" style={{ color: colors.text }}>
              {entry.employer}
            </p>
            {entry.location && (
              <span className="text-xs" style={{ color: colors.text }}>{entry.location}</span>
            )}
            {entry.description && (
              <div className="text-xs leading-relaxed mt-2" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold" style={{ color: colors.primary }}>{entry.degree}</h3>
              <span className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>
                {formatDate(entry.start_date || entry.startDate)} – {entry.is_current || entry.isCurrent ? formatDate(new Date()) : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p className="text-sm italic mb-1" style={{ color: colors.text }}>{entry.school}</p>
            {entry.location && (
              <span className="text-xs" style={{ color: colors.text }}>{entry.location}</span>
            )}
            {entry.description && (
              <div className="text-xs leading-relaxed mt-2" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div key={entry.id} className="break-inside-avoid">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold" style={{ color: colors.primary }}>
                {entry.project_title || entry.projectTitle}
              </h3>
              {(entry.start_date || entry.startDate) && (
                <span className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>
                  {formatDate(entry.start_date || entry.startDate)} – {entry.is_ongoing || entry.isOngoing ? formatDate(new Date()) : formatDate(entry.end_date || entry.endDate)}
                </span>
              )}
            </div>
            {entry.subtitle && (
              <p className="text-xs italic mb-1" style={{ color: colors.text }}>{entry.subtitle}</p>
            )}
            {entry.description && (
              <div className="text-xs leading-relaxed" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div key={entry.id} className="flex justify-between items-start break-inside-avoid">
            <span className="text-sm font-bold" style={{ color: colors.primary }}>{entry.language}</span>
            <span className="text-sm" style={{ color: colors.text }}>
              {entry.language_level_display || entry.languageLevel || 'Not specified'}
            </span>
          </div>
        );
      
      case 'skills':
        return (
          <div key={entry.id} className="text-sm break-inside-avoid flex items-start gap-2">
            <span style={{ color: colors.accent }}>•</span>
            <div style={{ color: colors.text }}>
              <span className="font-medium">{entry.skill}</span>
              {entry.information && (
                <span> - {entry.information.replace(/<[^>]*>/g, '')}</span>
              )}
            </div>
          </div>
        );
      
      case 'certificates':
        return (
          <div key={entry.id} className="break-inside-avoid flex items-start gap-2">
            <span className="text-sm" style={{ color: colors.accent }}>•</span>
            <div>
              <p className="text-sm font-bold" style={{ color: colors.primary }}>{entry.certificate}</p>
              {entry.additional_info && (
                <p className="text-xs mt-0.5" style={{ color: colors.text }}>
                  {entry.additional_info.replace(/<[^>]*>/g, '')}
                </p>
              )}
            </div>
          </div>
        );
      
      case 'interests':
        return (
          <div key={entry.id} className="text-sm break-inside-avoid flex items-start gap-2">
            <span style={{ color: colors.accent }}>•</span>
            <span style={{ color: colors.text }}>{entry.interest}</span>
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
        
        .cv-page h1, .cv-page h2, .cv-page h3, .cv-page h4, .cv-page h5, .cv-page h6 {
          font-family: ${headingFontFamily};
        }
        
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
          className="cv-page cobalt-edge-template w-full"
          style={{ 
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm',
            backgroundColor: colors.secondary
          }}
        >
          {page.isFirstPage && renderHeader()}
          
          <div className={margins.content}>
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