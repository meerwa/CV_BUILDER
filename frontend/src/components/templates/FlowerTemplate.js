// src/components/templates/FlowerTemplate.js - FULL LAYOUT INTEGRATION
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Flag, Calendar, Car, Heart, User, Briefcase, GraduationCap, FolderOpen, Wrench, Languages, Award } from 'lucide-react';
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

  // ✅ EXTRAIRE LES COULEURS PERSONNALISÉES
  const colors = customizeSettings?.colors ? {
    primary: customizeSettings.colors.primary,
    secondary: customizeSettings.colors.secondary,
    text: customizeSettings.colors.text,
    accent: customizeSettings.colors.accent
  } : null;

  // ✅ EXTRAIRE LES SETTINGS DE LAYOUT
  const layout = customizeSettings?.layout || {
    type: 'single-column',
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
    showIcons: true
  };

  // ✅ CALCULER L'ESPACEMENT EN FONCTION DU SETTING
  const getSpacing = () => {
    const spacingMap = {
      'compact': { section: 'mb-2', entry: 'space-y-1.5', item: 'mb-1', header: 'mb-2' },
      'normal': { section: 'mb-2.5', entry: 'space-y-2', item: 'mb-1.5', header: 'mb-2.5' },
      'spacious': { section: 'mb-3', entry: 'space-y-2.5', item: 'mb-2', header: 'mb-3' }
    };
    return spacingMap[layout.spacing] || spacingMap.normal;
  };

  // ✅ CALCULER LES MARGES EN FONCTION DU SETTING
  const getMargins = () => {
    const marginMap = {
      'narrow': { outer: '20px', inner: 'p-8' },
      'normal': { outer: '40px', inner: 'p-12' },
      'wide': { outer: '50px', inner: 'p-14' }
    };
    return marginMap[layout.margins] || marginMap.normal;
  };

  // ✅ CALCULER LA LARGEUR DE LA SIDEBAR
  const getSidebarWidth = () => {
    const widthMap = {
      'small': '28%',
      'medium': '33%',
      'large': '40%'
    };
    return widthMap[layout.sidebarWidth] || '33%';
  };

  // ✅ FONCTION POUR OBTENIR LE SÉPARATEUR
  const renderDivider = () => {
    const primaryColor = colors ? colors.primary : '#5a7c5e';
    const spacing = getSpacing();
    
    switch (sectionSettings.dividerStyle) {
      case 'none':
        return null;
      case 'line':
        return (
          <div 
            className="border-b-2"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      case 'dotted':
        return (
          <div 
            className="border-b-2 border-dotted"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      case 'double':
        return (
          <div style={{ marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}` }}>
            <div className="mb-1 border-b" style={{ borderColor: primaryColor }}></div>
            <div className="border-b" style={{ borderColor: primaryColor }}></div>
          </div>
        );
      case 'thick':
        return (
          <div 
            className="border-b-4"
            style={{ 
              borderColor: primaryColor,
              marginBottom: `${spacing.item === 'mb-1' ? '8px' : spacing.item === 'mb-1.5' ? '10px' : '12px'}`
            }}
          ></div>
        );
      default:
        return (
          <div 
            className="border-b-2"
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
  const sidebarWidth = getSidebarWidth();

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
          sidebar: [],
          mainColumn: [],
          isFirstPage: true
        }]);
        return;
      }
      
      const paginatedPages = paginateSections(orderedSections);
      
      if (paginatedPages.length === 0) {
        setPages([{
          fullWidth: [],
          sidebar: [],
          mainColumn: [],
          isFirstPage: true
        }]);
      } else {
        setPages(paginatedPages);
      }
    } catch (error) {
      console.error('❌ Flower - Error:', error);
      setPages([{
        fullWidth: [],
        sidebar: [],
        mainColumn: [],
        isFirstPage: true
      }]);
    }
  }, [
    personalData, profileData, educationData, experienceData,
    skillsData, projectsData, certificatesData, interestsData, languagesData,
    sectionSettings, layout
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
    const primaryColor = colors ? colors.primary : '#5a7c5e';
    const iconMap = {
      email: <Mail size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      phone: <Phone size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      location: <MapPin size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      linkedin: <Linkedin size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      website: <Globe size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      github: <Github size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      nationality: <Flag size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      dateOfBirth: <Calendar size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      drivingLicense: <Car size={12} strokeWidth={2.5} style={{ color: primaryColor }} />,
      disability: <Heart size={12} strokeWidth={2.5} style={{ color: primaryColor }} />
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
          <h1 
            className="font-bold mb-0.5"
            style={{ 
              fontSize: `${typography.heading_size * 1.3}pt`,
              color: colors?.primary
            }}
          >
            {personalData?.fullName || 'Your Name'}
          </h1>
          <p 
            className="italic mb-2"
            style={{ 
              fontSize: `${typography.body_size * 1.1}pt`,
              color: colors?.text
            }}
          >
            {personalData?.professionalTitle || 'Professional Title'}
          </p>
          
          {/* Contact info - grid */}
          <div 
            className="grid grid-cols-2 gap-x-5 gap-y-0.5 text-xs"
            style={{ color: colors?.text }}
          >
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
    if (!sectionSettings.showIcons) return null;
    
    const primaryColor = colors ? colors.primary : '#5a7c5e';
    const iconMap = {
      profile: <User size={16} style={{ color: primaryColor }} />,
      experience: <Briefcase size={16} style={{ color: primaryColor }} />,
      education: <GraduationCap size={16} style={{ color: primaryColor }} />,
      languages: <Languages size={16} style={{ color: primaryColor }} />,
      skills: <Wrench size={16} style={{ color: primaryColor }} />,
      certificates: <Award size={16} style={{ color: primaryColor }} />,
      projects: <FolderOpen size={16} style={{ color: primaryColor }} />,
      interests: <Heart size={16} style={{ color: primaryColor }} />
    };
    return iconMap[type] || <User size={16} style={{ color: primaryColor }} />;
  };

  const renderSection = (section, pageIndex, sectionIndex) => {
    const sectionKey = section.sectionId || `${section.type}-p${pageIndex}-s${sectionIndex}`;
    const primaryColor = colors ? colors.primary : '#5a7c5e';
    
    return (
      <section key={sectionKey} className={`${spacing.section} break-inside-avoid`}>
        {section.heading && (
          <div 
            className="flex items-center gap-2 mb-1.5 pb-1 border-b-2"
            style={{ borderColor: primaryColor }}
          >
            {getSectionIcon(section.type)}
            <h2 
              className="text-sm font-bold uppercase tracking-wide"
              style={{ color: primaryColor }}
            >
              {section.heading}
            </h2>
          </div>
        )}
        <div className={spacing.entry}>
          {section.entries.map((entry) => renderEntry(section.type, entry))}
        </div>
      </section>
    );
  };

  const renderEntry = (type, entry) => {
    const primaryColor = colors ? colors.primary : '#5a7c5e';
    const textColor = colors ? colors.text : '#374151';
    const accentColor = colors ? colors.accent : '#7a9a7e';
    
    switch (type) {
      case 'profile':
        return (
          <div 
            key={entry.id} 
            className="text-sm leading-relaxed text-justify break-inside-avoid"
            style={{ color: textColor }}
          >
            {renderHTML(entry.text)}
          </div>
        );
      
      case 'experience':
        return (
          <div key={entry.id} className={`break-inside-avoid ${spacing.item}`}>
            <div className="flex justify-between items-start mb-0.5">
              <h3 
                className="text-sm font-bold flex-1"
                style={{ color: primaryColor }}
              >
                {entry.job_title || entry.jobTitle}
              </h3>
              <div className="text-right ml-4">
                <span 
                  className="text-xs whitespace-nowrap block"
                  style={{ color: textColor }}
                >
                  {formatDate(entry.start_date || entry.startDate)} – {entry.is_current || entry.isCurrent ? 'Present' : formatDate(entry.end_date || entry.endDate)}
                </span>
                {entry.location && (
                  <span 
                    className="text-xs whitespace-nowrap block"
                    style={{ color: textColor, opacity: 0.7 }}
                  >
                    {entry.location}
                  </span>
                )}
              </div>
            </div>
            <p 
              className="text-xs italic mb-0.5"
              style={{ color: textColor }}
            >
              {entry.employer}
            </p>
            {entry.description && (
              <div 
                className="text-xs leading-snug text-justify"
                style={{ color: textColor }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'education':
        return (
          <div key={entry.id} className={`break-inside-avoid ${spacing.item}`}>
            <div className="flex justify-between items-start mb-0.5">
              <h3 
                className="text-sm font-bold"
                style={{ color: primaryColor }}
              >
                {entry.degree}
              </h3>
              <span 
                className="text-xs whitespace-nowrap ml-4"
                style={{ color: textColor }}
              >
                {formatDate(entry.start_date || entry.startDate)} – {entry.is_current ? 'Present' : formatDate(entry.end_date || entry.endDate)}
              </span>
            </div>
            <p 
              className="text-xs italic"
              style={{ color: textColor }}
            >
              {entry.school}
            </p>
            {entry.location && (
              <p 
                className="text-xs"
                style={{ color: textColor, opacity: 0.7 }}
              >
                {entry.location}
              </p>
            )}
            {entry.description && (
              <div 
                className="text-xs leading-snug mt-0.5 text-justify"
                style={{ color: textColor }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div key={entry.id} className={`break-inside-avoid ${spacing.item}`}>
            <div className="flex justify-between items-baseline mb-0.5">
              <h3 
                className="text-sm font-bold"
                style={{ color: primaryColor }}
              >
                {entry.project_title || entry.projectTitle}
              </h3>
              {(entry.start_date || entry.startDate) && (
                <span 
                  className="text-xs whitespace-nowrap ml-4"
                  style={{ color: textColor }}
                >
                  {formatDate(entry.start_date || entry.startDate)} – {entry.is_ongoing || entry.isOngoing ? 'Present' : formatDate(entry.end_date || entry.endDate)}
                </span>
              )}
            </div>
            {entry.subtitle && (
              <p 
                className="text-xs italic mb-0.5"
                style={{ color: textColor }}
              >
                {entry.subtitle}
              </p>
            )}
            {entry.description && (
              <div 
                className="text-xs leading-snug"
                style={{ color: textColor }}
              >
                {renderHTML(entry.description)}
              </div>
            )}
          </div>
        );
      
      case 'languages':
        return (
          <div key={entry.id} className={`break-inside-avoid ${spacing.item}`}>
            <div className="flex items-center gap-2">
              <span 
                className="text-sm font-bold"
                style={{ color: primaryColor }}
              >
                {entry.language}
              </span>
              <span style={{ color: accentColor }}>•</span>
              <span 
                className="text-xs"
                style={{ color: textColor }}
              >
                {entry.language_level_display || entry.languageLevel || 'Not specified'}
              </span>
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div key={entry.id} className={`break-inside-avoid ${spacing.item}`}>
            <div className="flex items-start gap-2">
              <span className="text-sm" style={{ color: accentColor }}>•</span>
              <div className="flex-1">
                <span 
                  className="text-sm"
                  style={{ color: textColor }}
                >
                  {entry.skill}
                </span>
                {entry.information && (
                  <span 
                    className="text-xs"
                    style={{ color: textColor, opacity: 0.8 }}
                  >
                    {' '}- {entry.information.replace(/<[^>]*>/g, '')}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      
      case 'certificates':
        return (
          <div key={entry.id} className={`text-sm break-inside-avoid flex items-start gap-2 ${spacing.item}`}>
            <span style={{ color: accentColor }}>•</span>
            <div>
              <span 
                className="font-medium"
                style={{ color: textColor }}
              >
                {entry.certificate}
              </span>
              {entry.additional_info && (
                <p 
                  className="text-xs mt-0.5"
                  style={{ color: textColor, opacity: 0.8 }}
                >
                  {entry.additional_info.replace(/<[^>]*>/g, '')}
                </p>
              )}
            </div>
          </div>
        );
      
      case 'interests':
        return (
          <div key={entry.id} className={`text-sm break-inside-avoid flex items-start gap-2 ${spacing.item}`}>
            <span style={{ color: accentColor }}>•</span>
            <span style={{ color: textColor }}>{entry.interest}</span>
          </div>
        );
      
      default:
        return null;
    }
  };

  // ✅ FONCTION POUR ORGANISER LES SECTIONS SELON LE LAYOUT
  const organizePageContent = (page) => {
    const result = {
      fullWidth: [],
      sidebar: [],
      mainColumn: []
    };

    if (!page.fullWidth) return result;

    // Sections toujours en full-width
    const fullWidthTypes = ['profile'];
    
    // Sections pour sidebar (si layout avec sidebar)
    const sidebarTypes = ['languages', 'interests', 'certificates'];

    page.fullWidth?.forEach(section => {
      if (fullWidthTypes.includes(section.type)) {
        result.fullWidth.push(section);
      } else if ((layout.type === 'sidebar-left' || layout.type === 'sidebar-right') && sidebarTypes.includes(section.type)) {
        result.sidebar.push(section);
      } else {
        result.mainColumn.push(section);
      }
    });

    return result;
  };

  if (pages.length === 0) {
    return (
      <div className="p-10 text-center">
        <div 
          className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300"
          style={{ borderTopColor: colors?.primary }}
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
          --color-primary: ${colors?.primary};
          --color-secondary: ${colors?.secondary};
          --color-text: ${colors?.text};
          --color-accent: ${colors?.accent};
        }
        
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
        
        .flower-page-wrapper {
          position: relative;
          width: ${A4_DIMENSIONS.WIDTH_PX}px;
          height: ${A4_DIMENSIONS.HEIGHT_PX}px;
          max-width: 21cm;
          background-image: url(${leavesBackground});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          padding: ${margins.outer};
        }
        
        .flower-content-wrapper {
          width: 100%;
          height: 100%;
          background-color: ${colors?.secondary};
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

      {pages.map((page, pageIndex) => {
        const organizedContent = organizePageContent(page);

        return (
          <div
            key={pageIndex}
            className="flower-page-wrapper"
          >
            <div className="flower-content-wrapper">
              <div className="cv-page flower-template w-full h-full">
                <div className={margins.inner}>
                  {page.isFirstPage && renderHeader()}
                  
                  {/* ✅ SINGLE COLUMN LAYOUT */}
                  {layout.type === 'single-column' && (
                    <div>
                      {organizedContent.fullWidth.map((section, idx) => 
                        renderSection(section, pageIndex, `fw-${idx}`)
                      )}
                      {organizedContent.mainColumn.map((section, idx) => 
                        renderSection(section, pageIndex, `mc-${idx}`)
                      )}
                      {organizedContent.sidebar.map((section, idx) => 
                        renderSection(section, pageIndex, `sb-${idx}`)
                      )}
                    </div>
                  )}

                  {/* ✅ TWO COLUMN LAYOUT */}
                  {layout.type === 'two-column' && (
                    <div>
                      {organizedContent.fullWidth.map((section, idx) => 
                        renderSection(section, pageIndex, `fw-${idx}`)
                      )}
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          {organizedContent.mainColumn.slice(0, Math.ceil(organizedContent.mainColumn.length / 2)).map((section, idx) => 
                            renderSection(section, pageIndex, `mc-l-${idx}`)
                          )}
                        </div>
                        <div>
                          {organizedContent.mainColumn.slice(Math.ceil(organizedContent.mainColumn.length / 2)).map((section, idx) => 
                            renderSection(section, pageIndex, `mc-r-${idx}`)
                          )}
                          {organizedContent.sidebar.map((section, idx) => 
                            renderSection(section, pageIndex, `sb-${idx}`)
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ✅ SIDEBAR LEFT LAYOUT */}
                  {layout.type === 'sidebar-left' && (
                    <div>
                      {organizedContent.fullWidth.map((section, idx) => 
                        renderSection(section, pageIndex, `fw-${idx}`)
                      )}
                      <div className="flex gap-6" style={{ display: 'flex' }}>
                        <div style={{ width: sidebarWidth }}>
                          {organizedContent.sidebar.map((section, idx) => 
                            renderSection(section, pageIndex, `sb-${idx}`)
                          )}
                        </div>
                        <div style={{ width: `calc(100% - ${sidebarWidth})` }}>
                          {organizedContent.mainColumn.map((section, idx) => 
                            renderSection(section, pageIndex, `mc-${idx}`)
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ✅ SIDEBAR RIGHT LAYOUT */}
                  {layout.type === 'sidebar-right' && (
                    <div>
                      {organizedContent.fullWidth.map((section, idx) => 
                        renderSection(section, pageIndex, `fw-${idx}`)
                      )}
                      <div className="flex gap-6" style={{ display: 'flex' }}>
                        <div style={{ width: `calc(100% - ${sidebarWidth})` }}>
                          {organizedContent.mainColumn.map((section, idx) => 
                            renderSection(section, pageIndex, `mc-${idx}`)
                          )}
                        </div>
                        <div style={{ width: sidebarWidth }}>
                          {organizedContent.sidebar.map((section, idx) => 
                            renderSection(section, pageIndex, `sb-${idx}`)
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FlowerTemplate;