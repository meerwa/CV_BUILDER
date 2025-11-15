// src/utils/pagination.js - COMPLETE FIXED VERSION

// A4 dimensions in pixels at 96 DPI
export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

// Template configurations
export const TEMPLATE_CONFIGS = {
  'classic': {
    headerHeight: 180,
    topMargin: 64,
    bottomMargin: 64,
    leftMargin: 64,
    rightMargin: 64,
    borderWidth: 0,
    sectionSpacing: 16,
    safeZoneTop: 20,
    safeZoneBottom: 20,
  },
  'powder-blush': {
    headerHeight: 240,
    topMargin: 50,
    bottomMargin: 50,
    leftMargin: 50,
    rightMargin: 50,
    borderWidth: 12,
    sectionSpacing: 16,
    safeZoneTop: 20,
    safeZoneBottom: 30,
  },
  'atlantic-blue': {
    headerHeight: 260,
    topMargin: 60,
    bottomMargin: 60,
    leftMargin: 0,
    rightMargin: 0,
    borderWidth: 0,
    sectionSpacing: 18,
    safeZoneTop: 25,
    safeZoneBottom: 25,
  },
  'cyan-gray': {
    headerHeight: 190,
    topMargin: 50,
    bottomMargin: 50,
    leftMargin: 50,
    rightMargin: 50,
    borderWidth: 14,
    sectionSpacing: 16,
    safeZoneTop: 20,
    safeZoneBottom: 30,
  },
 'cobalt-edge': {
    headerHeight: 200,
    topMargin: 48,
    bottomMargin: 48,
    leftMargin: 0,
    rightMargin: 0,
    borderWidth: 0,
    sectionSpacing: 18,
    safeZoneTop: 20,
    safeZoneBottom: 20,
  },
  'flower': {
    headerHeight: 200,
    topMargin: 48,
    bottomMargin: 48,
    leftMargin: 0,
    rightMargin: 0,
    borderWidth: 0,
    sectionSpacing: 18,
    safeZoneTop: 20,
    safeZoneBottom: 20,
  }
};

export function getFirstPageContentHeight(template) {
  const config = TEMPLATE_CONFIGS[template] || TEMPLATE_CONFIGS['classic'];
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.borderWidth * 2);
  height -= (config.topMargin + config.bottomMargin);
  height -= config.headerHeight;
  height -= (config.safeZoneTop + config.safeZoneBottom);
  return height;
}

export function getContinuationPageContentHeight(template) {
  const config = TEMPLATE_CONFIGS[template] || TEMPLATE_CONFIGS['classic'];
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.borderWidth * 2);
  height -= (config.topMargin + config.bottomMargin);
  height -= (config.safeZoneTop + config.safeZoneBottom);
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
      height = 32; // Reduced from 40
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 100); // Increased from 80
        height += descLines * 10; // Reduced from 11
      }
      height += 6; // Reduced from 8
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
  
  if (cvData.educationData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.educationData.entries.filter(e => e.visible),
      cvData.educationData.entries_order
    );
    sections.push({
      type: 'education',
      heading: cvData.educationData.heading || 'EDUCATION',
      entries: orderedEntries,
      layout: 'full-width-cyan'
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
      layout: 'full-width-cyan'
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
      layout: 'sidebar-left-cyan'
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
      layout: 'sidebar-left-cyan'
    });
  }
  
  if (cvData.languagesData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.languagesData.entries.filter(e => e.visible),
      cvData.languagesData.entries_order
    );
    sections.push({
      type: 'languages',
      heading: cvData.languagesData.heading || 'LANGUAGES',
      entries: orderedEntries,
      layout: 'sidebar-right-cyan'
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
      layout: 'sidebar-right-cyan'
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
      layout: 'sidebar-right-cyan'
    });
  }
  
  return sections;
}

export function paginateSections(sections, template) {
  const pages = [];
  const firstPageHeight = getFirstPageContentHeight(template);
  const continuationPageHeight = getContinuationPageContentHeight(template);
  
  const processedSections = sections.map(section => {
    if (template === 'cyan-gray') {
      if (section.layout === 'full-width-cyan') {
        return { ...section, layout: 'full-width' };
      }
      if (section.layout === 'sidebar-left-cyan') {
        return { ...section, layout: 'sidebar-left' };
      }
      if (section.layout === 'sidebar-right-cyan') {
        return { ...section, layout: 'sidebar-right' };
      }
    } else {
      if (section.layout === 'full-width-cyan') {
        return { ...section, layout: 'main-column' };
      }
      if (section.layout === 'sidebar-left-cyan') {
        return { ...section, layout: 'sidebar' };
      }
      if (section.layout === 'sidebar-right-cyan') {
        return { ...section, layout: 'sidebar' };
      }
    }
    return section;
  });
  
  const fullWidthSections = processedSections.filter(s => s.layout === 'full-width');
  const mainColumnSections = processedSections.filter(s => s.layout === 'main-column');
  const sidebarSections = processedSections.filter(s => s.layout === 'sidebar');
  const sidebarLeftSections = processedSections.filter(s => s.layout === 'sidebar-left');
  const sidebarRightSections = processedSections.filter(s => s.layout === 'sidebar-right');
  
  let currentPage = {
    fullWidth: [],
    mainColumn: [],
    sidebar: [],
    sidebarLeft: [],
    sidebarRight: [],
    isFirstPage: true
  };
  
  let mainColumnHeight = 0;
  let maxHeight = firstPageHeight;
  
  const startNewPage = () => {
    pages.push(currentPage);
    currentPage = {
      fullWidth: [],
      mainColumn: [],
      sidebar: [],
      sidebarLeft: [],
      sidebarRight: [],
      isFirstPage: false
    };
    mainColumnHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  // Process full-width sections (profile, education, experience)
  let sectionCounter = 0;
  
  fullWidthSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let isFirstChunkOfThisSection = true; // Track if this is the first chunk of THIS section
    
    section.entries.forEach((entry) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const needsHeading = isFirstChunkOfThisSection;
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      // If this entry doesn't fit, save current section and start new page
      if (mainColumnHeight + heightNeeded > maxHeight) {
        // Save current accumulated entries if any
        if (currentSectionEntries.length > 0) {
          currentPage.fullWidth.push({
            type: section.type,
            heading: isFirstChunkOfThisSection ? section.heading : null,
            entries: currentSectionEntries,
            sectionId: `${section.type}-${sectionCounter++}` // Unique ID for each section chunk
          });
          isFirstChunkOfThisSection = false; // Subsequent chunks don't get heading
        }
        
        // Start new page
        startNewPage();
        
        // Reset for new page
        currentSectionEntries = [];
      }
      
      // Add entry to current section
      currentSectionEntries.push(entry);
      mainColumnHeight += (needsHeading ? headingHeight : 0) + entryHeight;
    });
    
    // Add remaining entries for this section
    if (currentSectionEntries.length > 0) {
      currentPage.fullWidth.push({
        type: section.type,
        heading: isFirstChunkOfThisSection ? section.heading : null,
        entries: currentSectionEntries,
        sectionId: `${section.type}-${sectionCounter++}` // Unique ID for each section chunk
      });
    }
  });
  
  // Track heights for sidebar columns
  let sidebarHeight = mainColumnHeight;
  let sidebarLeftHeight = mainColumnHeight;
  let sidebarRightHeight = mainColumnHeight;
  
  // Process main column sections
  let mainIndex = 0, mainEntryIndex = 0;
  
  while (mainIndex < mainColumnSections.length) {
    const section = mainColumnSections[mainIndex];
    
    if (mainEntryIndex >= section.entries.length) {
      mainIndex++;
      mainEntryIndex = 0;
      continue;
    }
    
    const needsHeading = mainEntryIndex === 0;
    const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
    const entry = section.entries[mainEntryIndex];
    const entryHeight = estimateEntryHeight(entry, section.type);
    const heightNeeded = headingHeight + entryHeight;
    
    if (mainColumnHeight + heightNeeded > maxHeight) {
      startNewPage();
      sidebarLeftHeight = 0;
      sidebarRightHeight = 0;
      mainColumnHeight = 0;
      sidebarHeight = 0;
      continue;
    }
    
    let pageSection = currentPage.mainColumn.find(s => s.type === section.type);
    if (!pageSection) {
      pageSection = { 
        type: section.type,
        heading: needsHeading ? section.heading : null, 
        entries: [] 
      };
      currentPage.mainColumn.push(pageSection);
    }
    pageSection.entries.push(entry);
    mainColumnHeight += heightNeeded;
    mainEntryIndex++;
  }
  
  // Process sidebar sections
  let sidebarIndex = 0, sidebarEntryIndex = 0;
  
  while (sidebarIndex < sidebarSections.length) {
    const section = sidebarSections[sidebarIndex];
    
    if (sidebarEntryIndex >= section.entries.length) {
      sidebarIndex++;
      sidebarEntryIndex = 0;
      continue;
    }
    
    const needsHeading = sidebarEntryIndex === 0;
    const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
    const entry = section.entries[sidebarEntryIndex];
    const entryHeight = estimateEntryHeight(entry, section.type);
    const heightNeeded = headingHeight + entryHeight;
    
    if (sidebarHeight + heightNeeded > maxHeight) {
      startNewPage();
      sidebarLeftHeight = 0;
      sidebarRightHeight = 0;
      mainColumnHeight = 0;
      sidebarHeight = 0;
      continue;
    }
    
    let pageSection = currentPage.sidebar.find(s => s.type === section.type);
    if (!pageSection) {
      pageSection = { 
        type: section.type,
        heading: needsHeading ? section.heading : null, 
        entries: [] 
      };
      currentPage.sidebar.push(pageSection);
    }
    pageSection.entries.push(entry);
    sidebarHeight += heightNeeded;
    sidebarEntryIndex++;
  }
  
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
      mainColumnHeight = 0;
      sidebarHeight = 0;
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
      mainColumnHeight = 0;
      sidebarHeight = 0;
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
  if (currentPage.fullWidth.length > 0 || currentPage.mainColumn.length > 0 || 
      currentPage.sidebar.length > 0 || currentPage.sidebarLeft.length > 0 || 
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