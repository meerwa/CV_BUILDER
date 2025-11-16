// src/components/templates/PowderBlushTemplate.js - UPDATED WITH CUSTOM COLORS
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationpowderblush';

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
  customizeSettings, 
  fieldsOrder = ['email', 'phone', 'location', 'linkedin', 'website', 'github']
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

  // ✅ EXTRAIRE LES COULEURS PERSONNALISÉES
  // Si customizeSettings.colors existe, utiliser les couleurs personnalisées
  // Sinon, garder les couleurs hardcodées originales du template
  const colors = customizeSettings?.colors ? {
    primary: customizeSettings.colors.primary,
    secondary: customizeSettings.colors.secondary,
    text: customizeSettings.colors.text,
    accent: customizeSettings.colors.accent
  } : null;

  // ✅ EXTRAIRE LES SETTINGS DE LAYOUT
  const layout = customizeSettings?.layout || {
    type: 'two-column',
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

  // ✅ CALCULER L'ESPACEMENT EN FONCTION DU SETTING
  const getSpacing = () => {
    const spacingMap = {
      'compact': { section: 'mb-2', entry: 'space-y-1', item: 'mb-1', header: 'mb-2' },
      'normal': { section: 'mb-3', entry: 'space-y-1.5', item: 'mb-1.5', header: 'mb-3' },
      'spacious': { section: 'mb-4', entry: 'space-y-2', item: 'mb-2', header: 'mb-4' }
    };
    return spacingMap[layout.spacing] || spacingMap.normal;
  };

  // ✅ CALCULER LES MARGES EN FONCTION DU SETTING
  const getMargins = () => {
    const marginMap = {
      'narrow': { border: '8px', padding: 'p-8', top: '40px', bottom: '40px' },
      'normal': { border: '12px', padding: 'p-10', top: '50px', bottom: '50px' },
      'wide': { border: '16px', padding: 'p-12', top: '60px', bottom: '60px' }
    };
    return marginMap[layout.margins] || marginMap.normal;
  };

  // ✅ FONCTION POUR OBTENIR LE SÉPARATEUR
  const renderDivider = () => {
    const primaryColor = colors ? colors.primary : '#e8b4bc';
    
    switch (sectionSettings.dividerStyle) {
      case 'none':
        return null;
      case 'line':
        return (
          <div 
            className="pb-2 border-b-2"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      case 'dotted':
        return (
          <div 
            className="pb-2 border-b-2 border-dotted"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      case 'double':
        return (
          <div 
            className="pb-2"
            style={{ marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}` }}
          >
            <div className="mb-1 border-b" style={{ borderColor: primaryColor }}></div>
            <div className="border-b" style={{ borderColor: primaryColor }}></div>
          </div>
        );
      case 'thick':
        return (
          <div 
            className="pb-2 border-b-4"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      default:
        return (
          <div 
            className="pb-2 border-b-2"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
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
        setPages([]);
        return;
      }
      
      const paginatedPages = paginateSections(orderedSections);
      setPages(paginatedPages || []);
    } catch (error) {
      console.error('❌ PowderBlush - Error:', error);
      setPages([]);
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

  const getFieldIcon = (field) => {
    const iconColor = colors ? colors.primary : '#e8b4bc';
    const icons = {
      email: <Mail size={12} style={{ color: iconColor }} />,
      phone: <Phone size={12} style={{ color: iconColor }} />,
      location: <MapPin size={12} style={{ color: iconColor }} />,
      linkedin: <Linkedin size={12} style={{ color: iconColor }} />,
      website: <Globe size={12} style={{ color: iconColor }} />,
      github: <Github size={12} style={{ color: iconColor }} />,
      nationality: <Flag size={12} style={{ color: iconColor }} />,
      dateOfBirth: <Calendar size={12} style={{ color: iconColor }} />,
      drivingLicense: <Car size={12} style={{ color: iconColor }} />,
      disability: <Heart size={12} style={{ color: iconColor }} />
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
    const borderColor = colors ? colors.primary : '#e8b4bc';
    const textColor = colors ? colors.text : '#1f2937';
    const subtitleColor = colors ? colors.text : '#4b5563';
    
    return (
      <div className="flex items-start gap-6 mb-3">
        {personalData?.photo && (
          <div className="flex-shrink-0">
            <img 
              src={personalData.photo} 
              alt={personalData.fullName}
              className="w-28 h-28 rounded-full object-cover border-4"
              style={{ borderColor }}
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h1 
            className="font-bold mb-1 break-words"
            style={{ 
              fontSize: `${typography.heading_size * 1.8}pt`,
              color: textColor
            }}
          >
            {personalData?.fullName || 'Your Name'}
          </h1>
          <h2 
            className="mb-2 break-words"
            style={{ 
              fontSize: `${typography.body_size * 1.3}pt`,
              color: colors ? `${textColor}b3` : subtitleColor
            }}
          >
            {personalData?.professionalTitle || 'Your Professional Title'}
          </h2>
          
          <div 
            className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs"
            style={{ color: colors ? textColor : '#374151' }}
          >
            {fieldsOrder.map(field => {
              const value = getFieldValue(field);
              const url = getFieldUrl(field);
              if (!value) return null;
              
              return (
                <div key={field} className="flex items-center gap-2 min-w-0">
                  <span className="flex-shrink-0">
                    {getFieldIcon(field)}
                  </span>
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

  const renderSection = (section) => {
    const borderColor = colors ? colors.primary : '#e8b4bc';
    const titleColor = colors ? colors.text : '#1f2937';
    
    return (
      <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-3 break-inside-avoid">
        {section.heading && (
          <h3 
            className="text-base font-bold mb-1.5 pb-2 border-b-2 uppercase tracking-wide"
            style={{ 
              color: titleColor,
              borderColor
            }}
          >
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
    const primaryColor = colors ? colors.primary : '#e8b4bc';
    const textColor = colors ? colors.text : '#374151';
    const secondaryTextColor = colors ? colors.text : '#6b7280';
    
    switch (type) {
      case 'profile':
        return (
          <div 
            className="text-sm leading-relaxed break-words"
            style={{ color: textColor }}
          >
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div>
            <div className="flex justify-between items-start gap-4 mb-1">
              <h4 
                className="font-bold text-sm break-words flex-1" 
                style={{ 
                  wordBreak: 'break-word', 
                  maxWidth: '65%',
                  color: primaryColor
                }}
              >
                {entry.job_title || entry.jobTitle}
              </h4>
              <span 
                className="text-xs whitespace-nowrap flex-shrink-0"
                style={{ color: secondaryTextColor }}
              >
                {formatDate(entry.start_date || entry.startDate)} - {entry.is_current || entry.isCurrent ? 'Present' : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p 
              className="text-sm font-medium break-words"
              style={{ color: textColor }}
            >
              {entry.employer} {entry.location && `• ${entry.location}`}
            </p>
            {entry.description && (
              <div 
                className="text-xs leading-relaxed mt-2 break-words" 
                style={{ 
                  wordBreak: 'break-word', 
                  overflowWrap: 'anywhere', 
                  hyphens: 'auto',
                  color: secondaryTextColor
                }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div>
            <div className="flex justify-between items-start gap-4 mb-1">
              <h4 
                className="font-bold text-sm break-words flex-1"
                style={{ color: primaryColor }}
              >
                {entry.degree}
              </h4>
              <span 
                className="text-xs whitespace-nowrap flex-shrink-0"
                style={{ color: secondaryTextColor }}
              >
                {entry.start_date && formatDate(entry.start_date)} {entry.start_date && '-'} {entry.is_current ? 'Present' : entry.end_date ? formatDate(entry.end_date) : ''}
              </span>
            </div>
            <p 
              className="text-sm break-words"
              style={{ color: textColor }}
            >
              {entry.school}
            </p>
            {entry.description && (
              <div 
                className="text-xs mt-2 break-words pr-2"
                style={{ color: secondaryTextColor }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div className="break-words" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
            <h4 
              className="font-bold text-sm"
              style={{ color: primaryColor }}
            >
              {entry.project_title || entry.projectTitle}
            </h4>
            {entry.subtitle && (
              <p 
                className="text-sm"
                style={{ color: textColor }}
              >
                {entry.subtitle}
              </p>
            )}
            {entry.description && (
              <div 
                className="text-xs mt-2 pr-2"
                style={{ color: secondaryTextColor }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'skills':
        return (
          <div>
            <p 
              className="text-sm font-semibold break-words"
              style={{ color: textColor }}
            >
              {entry.skill}
            </p>
            {entry.information && (
              <div 
                className="text-xs break-words"
                style={{ color: secondaryTextColor }}
              >
                {renderHTML(entry.information)}
              </div>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div className="flex justify-between items-start gap-2">
            <span 
              className="text-sm font-medium break-words"
              style={{ color: textColor }}
            >
              {entry.language}
            </span>
            <span 
              className="text-xs whitespace-nowrap flex-shrink-0"
              style={{ color: secondaryTextColor }}
            >
              {entry.language_level_display || entry.languageLevel}
            </span>
          </div>
        );
      
      case 'certificates':
        return (
          <div>
            <p 
              className="text-sm font-semibold break-words"
              style={{ color: textColor }}
            >
              {entry.certificate}
            </p>
            {entry.additional_info && (
              <div 
                className="text-xs break-words"
                style={{ color: secondaryTextColor }}
              >
                {renderHTML(entry.additional_info)}
              </div>
            )}
          </div>
        );
      
      case 'interests':
        return (
          <span 
            className="inline-block px-3 py-1 rounded-full text-xs font-medium break-words mr-2 mb-2"
            style={{ 
              backgroundColor: colors ? `${primaryColor}33` : 'rgba(232, 180, 188, 0.2)',
              color: textColor
            }}
          >
            {entry.interest}
          </span>
        );
      
      default:
        return null;
    }
  };

  if (pages.length === 0) {
    // Créer une page vide par défaut avec le header
    const borderColor = colors ? colors.primary : '#e8b4bc';
    const bgColor = colors ? colors.secondary : '#ffffff';
    
    return (
      <div className="space-y-8">
        <style>{`
          /* ✅ IMPORT GOOGLE FONTS DYNAMIQUEMENT */
          @import url('https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&family=Karla:wght@400;600;700&family=Mulish:wght@400;600;700&family=Work+Sans:wght@400;600;700&family=Open+Sans:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&family=Lato:wght@400;700&family=Titillium+Web:wght@400;600;700&family=Barlow:wght@400;600;700&family=Jost:wght@400;600;700&family=Fira+Sans:wght@400;600;700&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;700&family=Asap:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap');
          
          ${colors ? `
          /* ✅ VARIABLES DE COULEURS */
          .cv-page {
            --color-primary: ${colors.primary};
            --color-secondary: ${colors.secondary};
            --color-text: ${colors.text};
            --color-accent: ${colors.accent};
          }
          ` : ''}
          
          .cv-page {
            font-family: ${bodyFontFamily};
            font-size: ${typography.body_size}pt;
            line-height: ${typography.line_height};
          }
          
          .cv-page h1,
          .cv-page h2,
          .cv-page h3,
          .cv-page h4,
          .cv-page h5,
          .cv-page h6 {
            font-family: ${headingFontFamily};
          }
        `}</style>
        
        <div
          className="cv-page w-full font-sans relative overflow-hidden"
          style={{ 
            border: `12px solid ${borderColor}`,
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm',
            backgroundColor: bgColor
          }}
        >
          <div className="p-10 h-full flex flex-col" style={{ paddingTop: '50px', paddingBottom: '50px' }}>
            {renderHeader()}
            <div className="flex-1 flex items-center justify-center">
              <p className="text-gray-400 italic">Add content to your resume to see it here...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <style>{`
        /* ✅ IMPORT GOOGLE FONTS DYNAMIQUEMENT */
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&family=Karla:wght@400;600;700&family=Mulish:wght@400;600;700&family=Work+Sans:wght@400;600;700&family=Open+Sans:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&family=Lato:wght@400;700&family=Titillium+Web:wght@400;600;700&family=Barlow:wght@400;600;700&family=Jost:wght@400;600;700&family=Fira+Sans:wght@400;600;700&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;700&family=Asap:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap');
        
        ${colors ? `
        /* ✅ VARIABLES DE COULEURS */
        .cv-page {
          --color-primary: ${colors.primary};
          --color-secondary: ${colors.secondary};
          --color-text: ${colors.text};
          --color-accent: ${colors.accent};
        }
        ` : ''}
        
        /* ✅ APPLIQUER LES POLICES PERSONNALISÉES */
        .cv-page {
          font-family: ${bodyFontFamily};
          font-size: ${typography.body_size}pt;
          line-height: ${typography.line_height};
        }
        
        .cv-page h1,
        .cv-page h2,
        .cv-page h3,
        .cv-page h4,
        .cv-page h5,
        .cv-page h6 {
          font-family: ${headingFontFamily};
        }
        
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
      
      {pages.map((page, pageIndex) => {
        const borderColor = colors ? colors.primary : '#e8b4bc';
        const bgColor = colors ? colors.secondary : '#ffffff';
        
        return (
          <div
            key={pageIndex}
            className="cv-page w-full font-sans relative overflow-hidden"
            style={{ 
              border: `12px solid ${borderColor}`,
              height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
              width: `${A4_DIMENSIONS.WIDTH_PX}px`,
              maxWidth: '21cm',
              backgroundColor: bgColor
            }}
          >
            <div className="p-10 h-full flex flex-col overflow-hidden" style={{ paddingTop: '50px', paddingBottom: '50px' }}>
              {page.isFirstPage && renderHeader()}

              {page.fullWidth && page.fullWidth.length > 0 && (
                <div className="mb-3">
                  {page.fullWidth.map(section => renderSection(section))}
                </div>
              )}

              {(page.mainColumn?.length > 0 || page.sidebar?.length > 0) && (
                <div className="grid grid-cols-[1.8fr_1fr] gap-8 flex-1 overflow-hidden">
                  <div className="space-y-3 min-w-0 overflow-hidden">
                    {page.mainColumn && page.mainColumn.map(section => renderSection(section))}
                  </div>

                  <div className="space-y-3 min-w-0 overflow-hidden">
                    {page.sidebar && page.sidebar.map(section => {
                      const borderColor = colors ? colors.primary : '#e8b4bc';
                      const titleColor = colors ? colors.text : '#1f2937';
                      
                      if (section.type === 'interests') {
                        return (
                          <section key={`${section.type}-${section.entries[0]?.id}`} className="mb-3">
                            <h3 
                              className="text-base font-bold mb-1.5 pb-2 border-b-2 uppercase tracking-wide"
                              style={{ 
                                color: titleColor,
                                borderColor
                              }}
                            >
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
        );
      })}
    </div>
  );
}

export default PowderBlushTemplate;