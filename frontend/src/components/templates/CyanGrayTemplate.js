// src/components/templates/CyanGrayTemplate.js - WITH SECTION CUSTOMIZER INTEGRATION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart, User, Briefcase, GraduationCap, Wrench, FolderOpen, Award, Languages as LanguagesIcon } from 'lucide-react';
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
    primary: '#7fa8ad',
    secondary: '#ffffff',
    text: '#333333',
    accent: '#5a8a8f'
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
      'compact': { section: 'mb-2', entry: 'space-y-1', item: 'mb-1', header: 'mb-2' },
      'normal': { section: 'mb-3', entry: 'space-y-1.5', item: 'mb-1.5', header: 'mb-3' },
      'spacious': { section: 'mb-4', entry: 'space-y-2', item: 'mb-2', header: 'mb-4' }
    };
    return spacingMap[layout.spacing] || spacingMap.normal;
  };

  // ✅ CALCULER LES MARGES EN FONCTION DU SETTING
  const getMargins = () => {
    const marginMap = {
      'narrow': { padding: 'p-8', paddingY: 'py-40', border: '10px' },
      'normal': { padding: 'p-10', paddingY: 'py-50', border: '14px' },
      'wide': { padding: 'p-12', paddingY: 'py-60', border: '18px' }
    };
    return marginMap[layout.margins] || marginMap.normal;
  };

 // ✅ FONCTION POUR OBTENIR LE SÉPARATEUR - CORRECTION: largeur complète au lieu de w-1/2
  const renderDivider = () => {
    switch (sectionSettings.dividerStyle) {
      case 'none':
        return null;
      case 'line':
        return (
          <div 
            className="pb-1 border-b-2 w-full"
            style={{ 
              borderColor: colors.primary,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      case 'dotted':
        return (
          <div 
            className="pb-1 border-b-2 border-dotted w-full"
            style={{ 
              borderColor: colors.primary,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      case 'double':
        return (
          <div 
            className="pb-1 w-full"
            style={{ marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}` }}
          >
            <div className="mb-1 border-b" style={{ borderColor: colors.primary }}></div>
            <div className="border-b" style={{ borderColor: colors.primary }}></div>
          </div>
        );
      case 'thick':
        return (
          <div 
            className="pb-1 border-b-4 w-full"
            style={{ 
              borderColor: colors.primary,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      default:
        return (
          <div 
            className="pb-1 border-b-2 w-full"
            style={{ 
              borderColor: colors.primary,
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
      <div 
        className="w-5 h-5 flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: colors.primary }}
      >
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

  // ✅ FONCTION POUR OBTENIR L'ICÔNE DE SECTION
  const getSectionIcon = (type) => {
    if (!sectionSettings.showIcons) return null;
    
    const iconMap = {
      profile: <User size={14} style={{ color: colors.primary }} />,
      experience: <Briefcase size={14} style={{ color: colors.primary }} />,
      education: <GraduationCap size={14} style={{ color: colors.primary }} />,
      skills: <Wrench size={14} style={{ color: colors.primary }} />,
      projects: <FolderOpen size={14} style={{ color: colors.primary }} />,
      certificates: <Award size={14} style={{ color: colors.primary }} />,
      languages: <LanguagesIcon size={14} style={{ color: colors.primary }} />,
      interests: <Heart size={14} style={{ color: colors.primary }} />
    };
    
    return iconMap[type] || null;
  };

  const renderHeader = () => {
    const headerGap = spacing.header === 'mb-2' ? 'gap-y-1' : spacing.header === 'mb-3' ? 'gap-y-1.5' : 'gap-y-2';
    
    return (
      <div className={`flex items-start gap-6 ${spacing.header}`}>
        {personalData?.photo && (
          <div className="flex-shrink-0">
            <img 
              src={personalData.photo} 
              alt={personalData.fullName || 'Profile'}
              className="w-32 h-32 rounded-full object-cover border-4"
              style={{ borderColor: colors.primary }}
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h1 
            className={`font-bold ${spacing.item}`}
            style={{ 
              fontSize: `${typography.heading_size * 1.5}pt`,
              color: colors.primary
            }}
          >
            {personalData?.fullName || 'Your Name'}
          </h1>
          <h2 
            className={`italic ${spacing.item}`}
            style={{ 
              fontSize: `${typography.body_size * 1.3}pt`,
              color: colors.text
            }}
          >
            {personalData?.professionalTitle || 'Your Professional Title'}
          </h2>
          
          <div className={`grid grid-cols-2 gap-x-8 ${headerGap}`}>
            {fieldsOrder.map(field => {
              const value = getFieldValue(field);
              const url = getFieldUrl(field);
              if (!value) return null;
              
              return (
                <div key={field} className="flex items-center gap-2 min-w-0">
                  {getFieldIcon(field)}
                  {url ? (
                    <a href={url} className="text-sm hover:underline truncate" style={{ color: colors.text }}>
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm truncate" style={{ color: colors.text }}>{value}</span>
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
    const icon = getSectionIcon(section.type);
    
    return (
      <section key={sectionKey} className={`${spacing.section} break-inside-avoid`}>
        {section.heading && (
          <>
            <div className="flex items-center gap-2">
              {icon}
              <h3 
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: colors.primary }}
              >
                {section.heading}
              </h3>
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
          <div 
            className="text-sm leading-relaxed break-words" 
            style={{ 
              textAlign: 'justify', 
              wordSpacing: 'normal',
              color: colors.text
            }}
          >
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div className={spacing.item}>
            <div className="flex justify-between items-start mb-0.5 gap-2">
              <h4 
                className="font-bold text-sm flex-1 break-words leading-tight" 
                style={{ 
                  wordBreak: 'break-word', 
                  overflowWrap: 'break-word', 
                  maxWidth: '68%',
                  color: colors.primary
                }}
              >
                {entry.job_title || entry.jobTitle}
              </h4>
              <span className="text-xs whitespace-nowrap flex-shrink-0" style={{ maxWidth: '32%', color: colors.text }}>
                {entry.start_date && formatDate(entry.start_date)}{entry.start_date && (entry.end_date || entry.is_current || entry.isCurrent) && ' – '}{entry.is_current || entry.isCurrent ? 'Present' : entry.end_date ? formatDate(entry.end_date) : ''}{entry.location && ` | ${entry.location}`}
              </span>
            </div>
            <p className="text-xs italic mb-0.5 break-words" style={{ color: colors.text }}>{entry.employer}</p>
            {entry.description && (
              <div 
                className="text-xs leading-relaxed" 
                style={{ 
                  wordBreak: 'break-word', 
                  overflowWrap: 'anywhere', 
                  hyphens: 'auto',
                  color: colors.text
                }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div className={spacing.item}>
            <div className="flex justify-between items-start mb-0.5">
              <h4 
                className="font-bold text-sm flex-1 pr-4 break-words"
                style={{ color: colors.primary }}
              >
                {entry.degree}
              </h4>
              {(entry.start_date || entry.end_date) && (
                <span className="text-xs whitespace-nowrap flex-shrink-0" style={{ color: colors.text }}>
                  {entry.start_date && formatDate(entry.start_date)}{entry.start_date && (entry.end_date || entry.is_current) && ' – '}{entry.is_current ? 'Present' : entry.end_date ? formatDate(entry.end_date) : ''}{entry.location && ` | ${entry.location}`}
                </span>
              )}
            </div>
            <p className="text-xs italic" style={{ color: colors.text }}>{entry.school}</p>
            {entry.description && (
              <div className="text-xs mt-1 pr-2" style={{ color: colors.text }}>
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div 
            className={`${spacing.item} break-words`}
            style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
          >
            <h4 
              className="font-bold text-sm mb-0.5"
              style={{ color: colors.primary }}
            >
              {entry.project_title || entry.projectTitle}
            </h4>
            {entry.subtitle && (
              <p className="text-xs italic mb-0.5" style={{ color: colors.text }}>{entry.subtitle}</p>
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
          <div className={spacing.item}>
            <p className="font-bold text-xs mb-0.5" style={{ color: colors.primary }}>{entry.skill}</p>
            {entry.information && (
              <p className="text-xs leading-relaxed" style={{ color: colors.text }}>
                {entry.information.replace(/<[^>]*>/g, '').trim()}
              </p>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div className={spacing.item}>
            <p className="font-bold text-xs mb-0.5" style={{ color: colors.primary }}>{entry.language}</p>
            <p className="text-xs" style={{ color: colors.text }}>{entry.language_level_display || entry.languageLevel || 'Not specified'}</p>
          </div>
        );
      
      case 'certificates':
        return (
          <div className={spacing.item}>
            <p className="font-bold text-xs mb-0.5" style={{ color: colors.primary }}>{entry.certificate}</p>
            {entry.additional_info && (
              <p className="text-xs" style={{ color: colors.text }}>
                {entry.additional_info.replace(/<[^>]*>/g, '').trim()}
              </p>
            )}
          </div>
        );
      
      case 'interests':
        return (
          <div className="text-xs mb-1 flex items-start">
            <span className="mr-2" style={{ color: colors.accent }}>•</span>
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
        <div 
          className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300"
          style={{ borderTopColor: colors.primary }}
        ></div>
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
          className="cv-page w-full font-sans relative overflow-hidden"
          style={{ 
            border: `${margins.border} solid ${colors.primary}`,
            height: `${A4_DIMENSIONS.HEIGHT_PX}px`,
            width: `${A4_DIMENSIONS.WIDTH_PX}px`,
            maxWidth: '21cm',
            backgroundColor: colors.secondary
          }}
        >
          <div className={`${margins.padding} h-full flex flex-col overflow-hidden ${margins.paddingY}`}>
            {page.isFirstPage && renderHeader()}

            <div className={`${spacing.entry} flex-1 overflow-hidden`}>
              {page.fullWidth && page.fullWidth.map((section, sectionIndex) => 
                renderSection(section, pageIndex, `fw-${sectionIndex}`)
              )}
              
              {(page.sidebarLeft?.length > 0 || page.sidebarRight?.length > 0) && (
                <div className={`grid grid-cols-2 ${spacing.section === 'mb-2' ? 'gap-10' : spacing.section === 'mb-3' ? 'gap-12' : 'gap-14'}`}>
                  <div className={`${spacing.entry} min-w-0`}>
                    {page.sidebarLeft && page.sidebarLeft.map((section, sectionIndex) => 
                      renderSection(section, pageIndex, `sl-${sectionIndex}`)
                    )}
                  </div>
                  <div className={`${spacing.entry} min-w-0`}>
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