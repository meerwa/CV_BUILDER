// src/components/templates/ClassicTemplate.js - WITH SECTION CUSTOMIZER INTEGRATION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart, User, Briefcase, GraduationCap, Wrench, FolderOpen, Award, Languages as LanguagesIcon } from 'lucide-react';
import { 
  A4_DIMENSIONS, 
  prepareSections, 
  paginateSections,
  formatDate 
} from '../../utils/paginationclassic';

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
    primary: '#000000',
    secondary: '#ffffff',
    text: '#333333',
    accent: '#ff69b4'
  };

  // ✅ EXTRAIRE LES SETTINGS DE LAYOUT
  const layout = customizeSettings?.layout || {
    type: 'full-width',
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
      'compact': { section: 'mb-4', entry: 'space-y-2', item: 'mb-2' },
      'normal': { section: 'mb-6', entry: 'space-y-4', item: 'mb-3' },
      'spacious': { section: 'mb-8', entry: 'space-y-6', item: 'mb-4' }
    };
    return spacingMap[layout.spacing] || spacingMap.normal;
  };

  // ✅ CALCULER LES MARGES EN FONCTION DU SETTING
  const getMargins = () => {
    const marginMap = {
      'narrow': 'p-12',
      'normal': 'p-16',
      'wide': 'p-20'
    };
    return marginMap[layout.margins] || 'p-16';
  };

  // ✅ FONCTION POUR OBTENIR LE SÉPARATEUR
  const renderDivider = () => {
    switch (sectionSettings.dividerStyle) {
      case 'none':
        return null;
      case 'line':
        return (
          <div className="border-b-2 pb-2" style={{ borderColor: colors.primary, marginBottom: `${spacing.item === 'mb-2' ? '8px' : spacing.item === 'mb-3' ? '12px' : '16px'}` }}></div>
        );
      case 'dotted':
        return (
          <div className="border-b-2 border-dotted pb-2" style={{ borderColor: colors.primary, marginBottom: `${spacing.item === 'mb-2' ? '8px' : spacing.item === 'mb-3' ? '12px' : '16px'}` }}></div>
        );
      case 'double':
        return (
          <div className="pb-2" style={{ marginBottom: `${spacing.item === 'mb-2' ? '8px' : spacing.item === 'mb-3' ? '12px' : '16px'}` }}>
            <div className="border-b mb-1" style={{ borderColor: colors.primary }}></div>
            <div className="border-b" style={{ borderColor: colors.primary }}></div>
          </div>
        );
      case 'thick':
        return (
          <div className="border-b-4 pb-2" style={{ borderColor: colors.primary, marginBottom: `${spacing.item === 'mb-2' ? '8px' : spacing.item === 'mb-3' ? '12px' : '16px'}` }}></div>
        );
      default:
        return (
          <div className="border-b-2 pb-2" style={{ borderColor: colors.primary, marginBottom: `${spacing.item === 'mb-2' ? '8px' : spacing.item === 'mb-3' ? '12px' : '16px'}` }}></div>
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
          sidebarLeft: [],
          sidebarRight: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(orderedSections);
      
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
      console.error('❌ Classic - Error:', error);
      setPages([{
        fullWidth: [],
        sidebarLeft: [],
        sidebarRight: [],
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
        className={`w-2 h-2 rounded-full`}
        style={{ backgroundColor: i < dots ? colors.primary : '#e5e7eb' }}
      />
    ));
  };

  const getFieldIcon = (field) => {
    const iconMap = {
      email: <Mail size={13} style={{ color: colors.text }} />,
      phone: <Phone size={13} style={{ color: colors.text }} />,
      location: <MapPin size={13} style={{ color: colors.text }} />,
      linkedin: <Linkedin size={13} style={{ color: colors.text }} />,
      website: <Globe size={13} style={{ color: colors.text }} />,
      github: <Github size={13} style={{ color: colors.text }} />,
      nationality: <Flag size={13} style={{ color: colors.text }} />,
      dateOfBirth: <Calendar size={13} style={{ color: colors.text }} />,
      drivingLicense: <Car size={13} style={{ color: colors.text }} />,
      disability: <Heart size={13} style={{ color: colors.text }} />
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
      profile: <User size={16} style={{ color: colors.primary }} />,
      experience: <Briefcase size={16} style={{ color: colors.primary }} />,
      education: <GraduationCap size={16} style={{ color: colors.primary }} />,
      skills: <Wrench size={16} style={{ color: colors.primary }} />,
      projects: <FolderOpen size={16} style={{ color: colors.primary }} />,
      certificates: <Award size={16} style={{ color: colors.primary }} />,
      languages: <LanguagesIcon size={16} style={{ color: colors.primary }} />,
      interests: <Heart size={16} style={{ color: colors.primary }} />
    };
    
    return iconMap[type] || null;
  };

  const renderHeader = () => {
    return (
      <div className={`text-center ${spacing.section} break-inside-avoid`}>
        <h1 
          className="font-bold tracking-tight"
          style={{ 
            fontFamily: headingFontFamily,
            fontSize: `${typography.heading_size * 1.8}pt`,
            color: colors.primary,
            marginBottom: `${spacing.item === 'mb-2' ? '8px' : spacing.item === 'mb-3' ? '12px' : '16px'}`
          }}
        >
          {personalData?.fullName || 'Your Name'}
        </h1>
        <p 
          className="italic"
          style={{ 
            fontFamily: bodyFontFamily,
            fontSize: `${typography.body_size * 1.1}pt`,
            color: colors.text,
            marginBottom: `${spacing.item === 'mb-2' ? '16px' : spacing.item === 'mb-3' ? '20px' : '24px'}`
          }}
        >
          {personalData?.professionalTitle || 'Professional Title'}
        </p>
        
        <div className="flex items-center justify-center gap-6 flex-wrap" style={{ fontSize: `${typography.body_size}pt` }}>
          {fieldsOrder.map(field => {
            const value = getFieldValue(field);
            const url = getFieldUrl(field);
            const icon = getFieldIcon(field);
            if (!value) return null;
            
            return (
              <div key={field} className="flex items-center gap-2">
                {icon}
                {url ? (
                  <a href={url} className="hover:underline" style={{ color: colors.text }}>{value}</a>
                ) : (
                  <span style={{ color: colors.text }}>{value}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSection = (section) => {
    const icon = getSectionIcon(section.type);
    
    return (
      <section key={section.sectionId || `${section.type}-${section.entries[0]?.id}`} className={`${spacing.section} break-inside-avoid`}>
        {section.heading && (
          <>
            <div className="flex items-center gap-2">
              {icon}
              <h2 
                className="text-sm font-bold uppercase tracking-wider"
                style={{ color: colors.primary }}
              >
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
      case 'profile':
        return (
          <div className="leading-relaxed" style={{ textAlign: 'justify', fontSize: `${typography.body_size}pt`, color: colors.text }}>
            {renderHTML(entry.text)}
          </div>
        );

      case 'experience':
        return (
          <div>
            <div className="mb-2">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-sm font-bold" style={{ color: colors.primary }}>{entry.job_title || entry.jobTitle}</h3>
                <span className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>
                  {formatDate(entry.start_date)} - {entry.is_current || entry.isCurrent ? formatDate(new Date()) : formatDate(entry.end_date)}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <p className="text-xs italic" style={{ color: colors.text }}>
                  {entry.employer}
                </p>
                {entry.location && (
                  <p className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>{entry.location}</p>
                )}
              </div>
            </div>
            {entry.description && (
              <div className="text-xs leading-relaxed" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold" style={{ color: colors.primary }}>{entry.degree}</h3>
              <span className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>
                {formatDate(entry.start_date)} - {entry.is_current ? formatDate(new Date()) : formatDate(entry.end_date)}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <p className="text-xs italic" style={{ color: colors.text }}>
                {entry.school}
              </p>
              {entry.location && (
                <p className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>{entry.location}</p>
              )}
            </div>
            {entry.description && (
              <div className="text-xs leading-relaxed mt-2" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-sm font-bold" style={{ color: colors.primary }}>{entry.project_title || entry.projectTitle}</h3>
              {(entry.start_date || entry.end_date) && (
                <span className="text-xs whitespace-nowrap ml-4" style={{ color: colors.text }}>
                  {formatDate(entry.start_date)} - {entry.is_ongoing ? 'Ongoing' : formatDate(entry.end_date)}
                </span>
              )}
            </div>
            {entry.subtitle && (
              <p className="text-xs italic mb-2 whitespace-pre-line" style={{ color: colors.text }}>
                {renderHTML(entry.subtitle)}
              </p>
            )}
            {entry.description && (
              <div className="text-xs leading-relaxed" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'skills':
        return (
          <div className="flex items-start gap-2 text-xs">
            <span className="mt-1" style={{ color: colors.accent }}>•</span>
            <span className="flex-1" style={{ color: colors.text }}>
              <span className="font-semibold">{entry.skill}</span>
              {entry.information && (
                <span> - {renderHTML(entry.information)}</span>
              )}
            </span>
          </div>
        );
      
      case 'languages':
        return (
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: colors.text }}>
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
            <h3 className="text-xs font-bold" style={{ color: colors.primary }}>
              {entry.certificate}
            </h3>
            {entry.additional_info && (
              <div className="text-xs italic mt-0.5" style={{ color: colors.text }}>
                {renderHTML(entry.additional_info)}
              </div>
            )}
          </div>
        );
      
      case 'interests':
        return (
          <span className="text-xs" style={{ color: colors.text }}>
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
        .rendered-html-content ul li, .rendered-html-content ol li {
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
          className="cv-page w-full font-sans"
          style={{ 
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm',
            backgroundColor: colors.secondary
          }}
        >
          <div className={margins}>
            {page.isFirstPage && renderHeader()}

            <div className={spacing.entry}>
              {page.fullWidth && page.fullWidth.map(section => renderSection(section))}
              
              {(page.sidebarLeft?.length > 0 || page.sidebarRight?.length > 0) && (
                <div className={`grid grid-cols-2 ${spacing.section === 'mb-4' ? 'gap-6' : spacing.section === 'mb-6' ? 'gap-8' : 'gap-10'}`}>
                  <div className={spacing.entry}>
                    {page.sidebarLeft && page.sidebarLeft.map(section => renderSection(section))}
                  </div>
                  <div className={spacing.entry}>
                    {page.sidebarRight && page.sidebarRight.map(section => {
                      if (section.type === 'interests') {
                        const icon = getSectionIcon(section.type);
                        return (
                          <section key={section.sectionId || `${section.type}-${section.entries[0]?.id}`} className={`${spacing.section} break-inside-avoid`}>
                            {section.heading && (
                              <>
                                <div className="flex items-center gap-2">
                                  {icon}
                                  <h2 
                                    className="text-sm font-bold uppercase tracking-wider"
                                    style={{ color: colors.primary }}
                                  >
                                    {section.heading}
                                  </h2>
                                </div>
                                {renderDivider()}
                              </>
                            )}
                            <div className="flex flex-wrap gap-3">
                              {section.entries.map((entry, idx) => (
                                <React.Fragment key={entry.id}>
                                  {renderEntry(section.type, entry)}
                                  {idx < section.entries.length - 1 && <span style={{ color: colors.accent }}>•</span>}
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