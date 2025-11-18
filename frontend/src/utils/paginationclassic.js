// src/utils/paginationClassic.js

// A4 dimensions in pixels at 96 DPI
export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

// Classic template configuration
const CLASSIC_CONFIG = {
  headerHeight: 120,  // ✅ Hauteur du header
  topMargin: 48,      // ✅ Réduit de 64 à 48
  bottomMargin: 48,   // ✅ Réduit de 64 à 48
  leftMargin: 48,     // ✅ Réduit de 64 à 48
  rightMargin: 48,    // ✅ Réduit de 64 à 48
  borderWidth: 0,
  sectionSpacing: 16,
  safeZoneTop: 10,    // ✅ Réduit de 20 à 10
  safeZoneBottom: 10, // ✅ Réduit de 20 à 10
};

export function getFirstPageContentHeight() {
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (CLASSIC_CONFIG.borderWidth * 2);
  height -= (CLASSIC_CONFIG.topMargin + CLASSIC_CONFIG.bottomMargin);
  height -= CLASSIC_CONFIG.headerHeight;
  height -= (CLASSIC_CONFIG.safeZoneTop + CLASSIC_CONFIG.safeZoneBottom);
  return height;
}

export function getContinuationPageContentHeight() {
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (CLASSIC_CONFIG.borderWidth * 2);
  height -= (CLASSIC_CONFIG.topMargin + CLASSIC_CONFIG.bottomMargin);
  height -= (CLASSIC_CONFIG.safeZoneTop + CLASSIC_CONFIG.safeZoneBottom);
  return height;
}

export function estimateEntryHeight(entry, sectionType) {
  let height = 0;
  
  switch (sectionType) {
    case 'profile':
      const textLength = entry.text?.replace(/<[^>]*>/g, '').length || 0;
      const lines = Math.ceil(textLength / 130);
      height = lines * 13 + 6;
      break;
      
    case 'experience':
    case 'education':
      height = 32;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 100);
        height += descLines * 10;
      }
      height += 6;
      break;
      
    case 'projects':
      height = 32;
      if (entry.subtitle) height += 10;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 100);
        height += descLines * 10;
      }
      height += 6;
      break;
      
    case 'skills':
      height = 26;
      if (entry.information) height += 12;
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
  return 45;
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
  
  // Skills - full width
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
  
  // Certificates - full width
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
  
  // Languages - sidebar left (two column layout)
  if (cvData.languagesData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.languagesData.entries.filter(e => e.visible),
      cvData.languagesData.entries_order
    );
    sections.push({
      type: 'languages',
      heading: cvData.languagesData.heading || 'LANGUAGES',
      entries: orderedEntries,
      layout: 'sidebar-left'
    });
  }
  
  // Interests - sidebar right (two column layout)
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
  
  let currentHeight = 0;
  let maxHeight = firstPageHeight;
  
  const startNewPage = () => {
    pages.push(currentPage);
    currentPage = {
      fullWidth: [],
      sidebarLeft: [],
      sidebarRight: [],
      isFirstPage: false
    };
    currentHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  // Process full-width sections
  let sectionCounter = 0;
  
  fullWidthSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let isFirstChunkOfThisSection = true;
    
    section.entries.forEach((entry) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const needsHeading = isFirstChunkOfThisSection;
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      if (currentHeight + heightNeeded > maxHeight) {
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
      currentHeight += (needsHeading ? headingHeight : 0) + entryHeight;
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
  
  // Track heights for sidebar columns
  let sidebarLeftHeight = currentHeight;
  let sidebarRightHeight = currentHeight;
  
  // Process sidebar left sections
  let leftIndex = 0, leftEntryIndex = 0;
  
  while (leftIndex < sidebarLeftSections.length) {
    const section = sidebarLeftSections[leftIndex];
    
    if (leftEntryIndex >= section.entries.length) {
      leftIndex++;
      leftEntryIndex = 0;
      continue;
    }
    
    const needsHeading = leftEntryIndex === 0;
    const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
    const entry = section.entries[leftEntryIndex];
    const entryHeight = estimateEntryHeight(entry, section.type);
    const heightNeeded = headingHeight + entryHeight;
    
    if (sidebarLeftHeight + heightNeeded > maxHeight) {
      startNewPage();
      sidebarLeftHeight = 0;
      sidebarRightHeight = 0;
      currentHeight = 0;
      continue;
    }
    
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
  }
  
  // Process sidebar right sections
  let rightIndex = 0, rightEntryIndex = 0;
  
  while (rightIndex < sidebarRightSections.length) {
    const section = sidebarRightSections[rightIndex];
    
    if (rightEntryIndex >= section.entries.length) {
      rightIndex++;
      rightEntryIndex = 0;
      continue;
    }
    
    const needsHeading = rightEntryIndex === 0;
    const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
    const entry = section.entries[rightEntryIndex];
    const entryHeight = estimateEntryHeight(entry, section.type);
    const heightNeeded = headingHeight + entryHeight;
    
    if (sidebarRightHeight + heightNeeded > maxHeight) {
      startNewPage();
      sidebarLeftHeight = 0;
      sidebarRightHeight = 0;
      currentHeight = 0;
      continue;
    }
    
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
  }
  
  // Add final page if it has content
  if (currentPage.fullWidth.length > 0 || 
      currentPage.sidebarLeft.length > 0 || 
      currentPage.sidebarRight.length > 0) {
    pages.push(currentPage);
  }
  
  return pages;
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
}