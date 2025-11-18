// src/utils/paginationflower.js - FLOWER TEMPLATE PAGINATION (UPDATED)

export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

export const FLOWER_CONFIG = {
  headerHeight: 165, // Further reduced
  topMargin: 40,
  bottomMargin: 40,
  leftMargin: 40,
  rightMargin: 40,
  contentPadding: 48,
  borderWidth: 0,
  sectionSpacing: 8, // Much tighter
  safeZoneTop: 5,
  safeZoneBottom: 5,
  projectsSectionPushToPage2: true, // Force projects to start on page 2
};

export function getFirstPageContentHeight() {
  const config = FLOWER_CONFIG;
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.topMargin + config.bottomMargin);
  height -= (config.contentPadding * 2);
  height -= config.headerHeight;
  height -= (config.safeZoneTop + config.safeZoneBottom);
  return height;
}

export function getContinuationPageContentHeight() {
  const config = FLOWER_CONFIG;
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.topMargin + config.bottomMargin);
  height -= (config.contentPadding * 2);
  height -= (config.safeZoneTop + config.safeZoneBottom);
  return height;
}

export function estimateEntryHeight(entry, sectionType) {
  let height = 0;
  
  switch (sectionType) {
    case 'profile':
      const textLength = entry.text?.replace(/<[^>]*>/g, '').length || 0;
      const lines = Math.ceil(textLength / 115);
      height = lines * 15 + 4;
      break;
      
    case 'experience':
    case 'education':
      height = 38; // Much more compact
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 90);
        height += descLines * 10;
      }
      height += 8; // Minimal margin
      break;
      
    case 'projects':
      height = 35;
      if (entry.subtitle) height += 10;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 90);
        height += descLines * 10;
      }
      height += 8;
      break;
      
    case 'skills':
      height = 20; // Very compact
      if (entry.information) height += 8;
      break;
      
    case 'languages':
      height = 24;
      break;
      
    case 'certificates':
      height = 28;
      if (entry.additional_info) height += 10;
      break;
      
    case 'interests':
      height = 18;
      break;
      
    default:
      height = 30;
  }
  
  return height;
}

export function getSectionHeadingHeight() {
  return 35; // Much more compact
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
  
  // Profile - full width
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
  
  // Experience - full width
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
  
  // Education - full width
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
  
  // Projects - full width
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
  
  // Skills - full width (single grid)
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
  
  // Certificates - full width (single grid)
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
  
  // Languages - LEFT sidebar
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
  
  // Interests - RIGHT sidebar
  if (cvData.interestsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.interestsData.entries.filter(e => e.visible),
      cvData.interestsData.entries_order
    );
    sections.push({
      type: 'interests',
      heading: cvData.interestsData.heading || 'INTERESTS',
      entries: orderedEntries,
      layout: 'sidebar-right'
    });
  }
  
  return sections;
}

export function paginateSections(sections) {
  const pages = [];
  const firstPageHeight = getFirstPageContentHeight();
  const continuationPageHeight = getContinuationPageContentHeight();
  
  const fullWidthSections = sections.filter(s => s.layout === 'full-width');
  const sidebarLeftSections = sections.filter(s => s.layout === 'sidebar-left');
  const sidebarRightSections = sections.filter(s => s.layout === 'sidebar-right');
  
  let currentPage = {
    fullWidth: [],
    sidebarLeft: [],
    sidebarRight: [],
    isFirstPage: true
  };
  
  let mainColumnHeight = 0;
  let sidebarLeftHeight = 0;
  let sidebarRightHeight = 0;
  let maxHeight = firstPageHeight;
  let sectionCounter = 0;
  
  const startNewPage = () => {
    pages.push(currentPage);
    currentPage = {
      fullWidth: [],
      sidebarLeft: [],
      sidebarRight: [],
      isFirstPage: false
    };
    mainColumnHeight = 0;
    sidebarLeftHeight = 0;
    sidebarRightHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  // Process full-width sections
  fullWidthSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let isFirstChunkOfThisSection = true;
    
    // Force Projects section to start on page 2
    if (section.type === 'projects' && currentPage.isFirstPage && currentPage.fullWidth.length > 0) {
      console.log('🔄 Forcing Projects section to start on page 2');
      startNewPage();
    }
    
    section.entries.forEach((entry) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const needsHeading = isFirstChunkOfThisSection;
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      if (mainColumnHeight + heightNeeded > maxHeight) {
        if (currentSectionEntries.length > 0) {
          currentPage.fullWidth.push({
            type: section.type,
            heading: isFirstChunkOfThisSection ? section.heading : null,
            entries: currentSectionEntries,
            sectionId: `${section.type}-${sectionCounter++}`
          });
          isFirstChunkOfThisSection = false;
        }
        
        startNewPage();
        currentSectionEntries = [];
      }
      
      currentSectionEntries.push(entry);
      mainColumnHeight += (needsHeading ? headingHeight : 0) + entryHeight;
    });
    
    if (currentSectionEntries.length > 0) {
      currentPage.fullWidth.push({
        type: section.type,
        heading: isFirstChunkOfThisSection ? section.heading : null,
        entries: currentSectionEntries,
        sectionId: `${section.type}-${sectionCounter++}`
      });
    }
  });
  
  // Sync sidebar heights with main column
  sidebarLeftHeight = mainColumnHeight;
  sidebarRightHeight = mainColumnHeight;
  
  // Process sidebar columns
  let leftIndex = 0, leftEntryIndex = 0;
  let rightIndex = 0, rightEntryIndex = 0;
  
  const hasMore = () => {
    return leftIndex < sidebarLeftSections.length || rightIndex < sidebarRightSections.length;
  };
  
  while (hasMore()) {
    let somethingAdded = false;
    
    // Try left column
    if (leftIndex < sidebarLeftSections.length) {
      const section = sidebarLeftSections[leftIndex];
      
      if (leftEntryIndex < section.entries.length) {
        const needsHeading = leftEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[leftEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        if (sidebarLeftHeight + heightNeeded <= maxHeight) {
          let pageSection = currentPage.sidebarLeft.find(s => s.type === section.type);
          if (!pageSection) {
            pageSection = { 
              type: section.type,
              heading: needsHeading ? section.heading : null, 
              entries: [] 
            };
            currentPage.sidebarLeft.push(pageSection);
          }
          pageSection.entries.push(entry);
          sidebarLeftHeight += heightNeeded;
          leftEntryIndex++;
          somethingAdded = true;
          
          if (leftEntryIndex >= section.entries.length) {
            leftIndex++;
            leftEntryIndex = 0;
          }
        }
      } else {
        leftIndex++;
        leftEntryIndex = 0;
      }
    }
    
    // Try right column
    if (rightIndex < sidebarRightSections.length) {
      const section = sidebarRightSections[rightIndex];
      
      if (rightEntryIndex < section.entries.length) {
        const needsHeading = rightEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[rightEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        if (sidebarRightHeight + heightNeeded <= maxHeight) {
          let pageSection = currentPage.sidebarRight.find(s => s.type === section.type);
          if (!pageSection) {
            pageSection = { 
              type: section.type,
              heading: needsHeading ? section.heading : null, 
              entries: [] 
            };
            currentPage.sidebarRight.push(pageSection);
          }
          pageSection.entries.push(entry);
          sidebarRightHeight += heightNeeded;
          rightEntryIndex++;
          somethingAdded = true;
          
          if (rightEntryIndex >= section.entries.length) {
            rightIndex++;
            rightEntryIndex = 0;
          }
        }
      } else {
        rightIndex++;
        rightEntryIndex = 0;
      }
    }
    
    if (!somethingAdded && hasMore()) {
      startNewPage();
      sidebarLeftHeight = 0;
      sidebarRightHeight = 0;
    }
  }
  
  if (currentPage.fullWidth.length > 0 || currentPage.sidebarLeft.length > 0 || currentPage.sidebarRight.length > 0) {
    pages.push(currentPage);
  }
  
  return pages;
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
}