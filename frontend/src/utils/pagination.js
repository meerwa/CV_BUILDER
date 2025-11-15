// src/utils/pagination.js - COMPLETE UPDATED VERSION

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
    leftMargin: 0,      // Sidebar layout, no margin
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
    leftMargin: 0,      // Sidebar layout, no margin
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
      const lines = Math.ceil(textLength / 100);
      height = lines * 16 + 12;
      break;
      
    case 'experience':
    case 'education':
      height = 48;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 60);
        height += descLines * 12;
      }
      height += 10;
      break;
      
    case 'projects':
      height = 45;
      if (entry.subtitle) height += 14;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 60);
        height += descLines * 12;
      }
      height += 10;
      break;
      
    case 'skills':
      height = 35;
      if (entry.information) height += 16;
      break;
      
    case 'languages':
      height = 32;
      break;
      
    case 'certificates':
      height = 36;
      if (entry.additional_info) height += 14;
      break;
      
    case 'interests':
      height = 22;
      break;
      
    default:
      height = 40;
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
  let sidebarHeight = 0;
  let sidebarLeftHeight = 0;
  let sidebarRightHeight = 0;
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
    sidebarHeight = 0;
    sidebarLeftHeight = 0;
    sidebarRightHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  fullWidthSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let needsHeading = true;
    
    section.entries.forEach((entry) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      if (mainColumnHeight + heightNeeded > maxHeight) {
        if (currentSectionEntries.length > 0) {
          currentPage.fullWidth.push({
            ...section,
            entries: currentSectionEntries,
            heading: needsHeading ? section.heading : null
          });
        }
        startNewPage();
        currentSectionEntries = [];
        needsHeading = false;
      }
      
      currentSectionEntries.push(entry);
      mainColumnHeight += (needsHeading ? headingHeight : 0) + entryHeight;
      needsHeading = false;
    });
    
    if (currentSectionEntries.length > 0) {
      currentPage.fullWidth.push({
        ...section,
        entries: currentSectionEntries,
        heading: section.heading
      });
    }
  });
  
  sidebarHeight = mainColumnHeight;
  sidebarLeftHeight = mainColumnHeight;
  sidebarRightHeight = mainColumnHeight;
  
  let mainIndex = 0, sidebarIndex = 0, leftIndex = 0, rightIndex = 0;
  let mainEntryIndex = 0, sidebarEntryIndex = 0, leftEntryIndex = 0, rightEntryIndex = 0;
  
  const hasMore = () => {
    return mainIndex < mainColumnSections.length || 
           sidebarIndex < sidebarSections.length ||
           leftIndex < sidebarLeftSections.length ||
           rightIndex < sidebarRightSections.length;
  };
  
  while (hasMore()) {
    let somethingAdded = false;
    let attempts = 0;
    const maxAttempts = 10;
    
    while (attempts < maxAttempts) {
      let addedThisRound = false;
      attempts++;
      
      if (mainIndex < mainColumnSections.length && mainEntryIndex < mainColumnSections[mainIndex].entries.length) {
        const section = mainColumnSections[mainIndex];
        const needsHeading = mainEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[mainEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        if (mainColumnHeight + heightNeeded <= maxHeight) {
          let pageSection = currentPage.mainColumn.find(s => s.type === section.type);
          if (!pageSection) {
            pageSection = { ...section, entries: [], heading: needsHeading ? section.heading : null };
            currentPage.mainColumn.push(pageSection);
          }
          pageSection.entries.push(entry);
          mainColumnHeight += heightNeeded;
          mainEntryIndex++;
          addedThisRound = true;
          somethingAdded = true;
          
          if (mainEntryIndex >= section.entries.length) {
            mainIndex++;
            mainEntryIndex = 0;
          }
        }
      }
      
      if (sidebarIndex < sidebarSections.length && sidebarEntryIndex < sidebarSections[sidebarIndex].entries.length) {
        const section = sidebarSections[sidebarIndex];
        const needsHeading = sidebarEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[sidebarEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        if (sidebarHeight + heightNeeded <= maxHeight) {
          let pageSection = currentPage.sidebar.find(s => s.type === section.type);
          if (!pageSection) {
            pageSection = { ...section, entries: [], heading: needsHeading ? section.heading : null };
            currentPage.sidebar.push(pageSection);
          }
          pageSection.entries.push(entry);
          sidebarHeight += heightNeeded;
          sidebarEntryIndex++;
          addedThisRound = true;
          somethingAdded = true;
          
          if (sidebarEntryIndex >= section.entries.length) {
            sidebarIndex++;
            sidebarEntryIndex = 0;
          }
        }
      }
      
      if (leftIndex < sidebarLeftSections.length && leftEntryIndex < sidebarLeftSections[leftIndex].entries.length) {
        const section = sidebarLeftSections[leftIndex];
        const needsHeading = leftEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[leftEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        if (sidebarLeftHeight + heightNeeded <= maxHeight) {
          let pageSection = currentPage.sidebarLeft.find(s => s.type === section.type);
          if (!pageSection) {
            pageSection = { ...section, entries: [], heading: needsHeading ? section.heading : null };
            currentPage.sidebarLeft.push(pageSection);
          }
          pageSection.entries.push(entry);
          sidebarLeftHeight += heightNeeded;
          leftEntryIndex++;
          addedThisRound = true;
          somethingAdded = true;
          
          if (leftEntryIndex >= section.entries.length) {
            leftIndex++;
            leftEntryIndex = 0;
          }
        }
      }
      
      if (rightIndex < sidebarRightSections.length && rightEntryIndex < sidebarRightSections[rightIndex].entries.length) {
        const section = sidebarRightSections[rightIndex];
        const needsHeading = rightEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[rightEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        if (sidebarRightHeight + heightNeeded <= maxHeight) {
          let pageSection = currentPage.sidebarRight.find(s => s.type === section.type);
          if (!pageSection) {
            pageSection = { ...section, entries: [], heading: needsHeading ? section.heading : null };
            currentPage.sidebarRight.push(pageSection);
          }
          pageSection.entries.push(entry);
          sidebarRightHeight += heightNeeded;
          rightEntryIndex++;
          addedThisRound = true;
          somethingAdded = true;
          
          if (rightEntryIndex >= section.entries.length) {
            rightIndex++;
            rightEntryIndex = 0;
          }
        }
      }
      
      if (!addedThisRound) break;
    }
    
    if (!somethingAdded) {
      if (hasMore()) {
        startNewPage();
        sidebarLeftHeight = 0;
        sidebarRightHeight = 0;
        mainColumnHeight = 0;
        sidebarHeight = 0;
      } else {
        break;
      }
    }
  }
  
  if (currentPage.fullWidth.length > 0 || currentPage.mainColumn.length > 0 || currentPage.sidebar.length > 0 || currentPage.sidebarLeft.length > 0 || currentPage.sidebarRight.length > 0) {
    pages.push(currentPage);
  }
  
  return pages;
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
}