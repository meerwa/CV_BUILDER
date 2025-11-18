// src/utils/paginationcobaltedge.js - FIXED VERSION

// A4 dimensions in pixels at 96 DPI
export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

// Cobalt Edge template configuration
// Cobalt Edge template configuration
export const COBALT_EDGE_CONFIG = {
  headerHeight: 180,      // Réduit de 200 → 180
  topMargin: 0,
  bottomMargin: 0,
  leftMargin: 48,
  rightMargin: 48,
  borderWidth: 0,
  sectionSpacing: 12,     // Réduit de 24 → 12
  safeZoneTop: 20,        // Réduit de 32 → 20
  safeZoneBottom: 20,     // Réduit de 32 → 20
};

export function getFirstPageContentHeight() {
  const config = COBALT_EDGE_CONFIG;
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= config.headerHeight;
  height -= (config.safeZoneTop + config.safeZoneBottom);
  return height;
}

export function getContinuationPageContentHeight() {
  const config = COBALT_EDGE_CONFIG;
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.safeZoneTop + config.safeZoneBottom);
  return height;
}

export function estimateEntryHeight(entry, sectionType) {
  switch (sectionType) {
    case 'profile':
      const len = (entry.text || '').replace(/<[^>]*>/g, '').length;
      return Math.ceil(len / 100) * 16 + 10;  // Plus compact

    case 'experience':
    case 'education':
    case 'projects':
      let h = 55;  // Réduit de 78 → 55
      if (entry.description) {
        const lines = Math.ceil(entry.description.replace(/<[^>]*>/g, '').length / 90);
        h += lines * 14;  // Réduit de 17 → 14
      }
      return h + 10;  // Réduit de 20 → 10

    case 'skills':
    case 'languages':
    case 'certificates':
    case 'interests':
      return 24;  // Réduit de 36 → 24

    default:
      return 50;  // Réduit de 80 → 50
  }
}

export function getSectionHeadingHeight() {
  return 38;  // Réduit de 56 → 38
}
function getOrderedEntries(entries, entriesOrder) {
  if (!entries || entries.length === 0) return [];
  if (!entriesOrder || entriesOrder.length === 0) return entries;
  
  const entriesMap = {};
  entries.forEach(entry => {
    entriesMap[entry.id] = entry;
  });
  
  const ordered = entriesOrder
    .map(id => entriesMap[id])
    .filter(entry => entry !== undefined);
  
  const orderedIds = new Set(entriesOrder);
  const remaining = entries.filter(entry => !orderedIds.has(entry.id));
  
  return [...ordered, ...remaining];
}

export function prepareSections(cvData) {
  const sections = [];
  
  if (cvData.profileData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.profileData.entries.filter(e => e.visible),
      cvData.profileData.entries_order
    );
    
    sections.push({
      type: 'profile',
      heading: cvData.profileData.heading || 'PROFILE',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  if (cvData.experienceData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.experienceData.entries.filter(e => e.visible),
      cvData.experienceData.entries_order
    );
    sections.push({
      type: 'experience',
      heading: cvData.experienceData.heading || 'PROFESSIONAL EXPERIENCE',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  if (cvData.educationData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.educationData.entries.filter(e => e.visible),
      cvData.educationData.entries_order
    );
    sections.push({
      type: 'education',
      heading: cvData.educationData.heading || 'EDUCATION',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  if (cvData.projectsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.projectsData.entries.filter(e => e.visible),
      cvData.projectsData.entries_order
    );
    sections.push({
      type: 'projects',
      heading: cvData.projectsData.heading || 'PROJECTS',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  if (cvData.skillsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.skillsData.entries.filter(e => e.visible),
      cvData.skillsData.entries_order
    );
    sections.push({
      type: 'skills',
      heading: cvData.skillsData.heading || 'SKILLS',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  // Dans paginationflower.js, remplacer la section Languages par :

// Languages - LEFT sidebar
if (cvData.languagesData?.entries?.some(e => e.visible)) {
  const languageLevelMap = {
    'basic': 'Basic',
    'conversational': 'Conversational',
    'proficient': 'Proficient',
    'fluent': 'Fluent',
    'native': 'Native/Bilingual'
  };
  
  const orderedEntries = getOrderedEntries(
    cvData.languagesData.entries.filter(e => e.visible),
    cvData.languagesData.entries_order
  ).map(entry => ({
    ...entry,
    language_level_display: entry.language_level 
      ? (languageLevelMap[entry.language_level] || entry.language_level)
      : null
  }));
  
  sections.push({
    type: 'languages',
    heading: cvData.languagesData.heading || 'LANGUAGES',
    entries: orderedEntries,
    layout: 'sidebar-left'
  });
}
  
  if (cvData.certificatesData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.certificatesData.entries.filter(e => e.visible),
      cvData.certificatesData.entries_order
    );
    sections.push({
      type: 'certificates',
      heading: cvData.certificatesData.heading || 'CERTIFICATES',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  if (cvData.interestsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.interestsData.entries.filter(e => e.visible),
      cvData.interestsData.entries_order
    );
    sections.push({
      type: 'interests',
      heading: cvData.interestsData.heading || 'INTERESTS',
      entries: orderedEntries,
      layout: 'full-width'
    });
  }
  
  return sections;
}

export function paginateSections(sections) {
  const pages = [];
  const firstPageHeight = getFirstPageContentHeight();
  const continuationPageHeight = getContinuationPageContentHeight();
  
  const fullWidthSections = sections;
  
  let currentPage = {
    fullWidth: [],
    mainColumn: [],
    sidebar: [],
    isFirstPage: true
  };
  
  let currentHeight = 0;
  let maxHeight = firstPageHeight;
  let sectionCounter = 0;
  
  const startNewPage = () => {
    pages.push(currentPage);
    currentPage = {
      fullWidth: [],
      mainColumn: [],
      sidebar: [],
      isFirstPage: false
    };
    currentHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  // Process all sections
  fullWidthSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let isFirstChunkOfThisSection = true; // Track if this is the FIRST chunk of THIS section
    
    section.entries.forEach((entry) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const needsHeading = isFirstChunkOfThisSection;
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      // If this entry doesn't fit, save current chunk and start new page
      if (currentHeight + heightNeeded > maxHeight) {
        // Save current accumulated entries if any
        if (currentSectionEntries.length > 0) {
          currentPage.fullWidth.push({
            type: section.type,
            heading: isFirstChunkOfThisSection ? section.heading : null,
            entries: currentSectionEntries,
            sectionId: `${section.type}-${sectionCounter++}`
          });
          isFirstChunkOfThisSection = false; // Subsequent chunks don't get heading
        }
        
        // Start new page
        startNewPage();
        
        // Reset for new page
        currentSectionEntries = [];
      }
      
      // Add entry to current chunk
      currentSectionEntries.push(entry);
      currentHeight += (needsHeading ? headingHeight : 0) + entryHeight;
    });
    
    // Add remaining entries for this section
    if (currentSectionEntries.length > 0) {
      currentPage.fullWidth.push({
        type: section.type,
        heading: isFirstChunkOfThisSection ? section.heading : null,
        entries: currentSectionEntries,
        sectionId: `${section.type}-${sectionCounter++}`
      });
    }
  });
  
  // Add the last page if it has content
  if (currentPage.fullWidth.length > 0 || currentPage.mainColumn.length > 0 || currentPage.sidebar.length > 0) {
    pages.push(currentPage);
  }
  
  return pages;
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
}