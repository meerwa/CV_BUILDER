// src/utils/paginationAtlanticBlue.js

// A4 dimensions in pixels at 96 DPI
export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

// Atlantic Blue template configuration
const ATLANTIC_CONFIG = {
  headerHeight: 260, // Sidebar header with photo
  topMargin: 60,
  bottomMargin: 60,
  leftMargin: 0,
  rightMargin: 0,
  borderWidth: 0,
  sectionSpacing: 18,
  safeZoneTop: 25,
  safeZoneBottom: 25,
};

export function getFirstPageContentHeight() {
  let height = A4_DIMENSIONS.HEIGHT_PX; // 1123px
  height -= ATLANTIC_CONFIG.topMargin; // -60
  height -= ATLANTIC_CONFIG.bottomMargin; // -60
  return height - 100; // ✅ Marge de sécurité réduite de 25+25 à 100 total
}
export function getContinuationPageContentHeight() {
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (ATLANTIC_CONFIG.borderWidth * 2);
  height -= (ATLANTIC_CONFIG.topMargin + ATLANTIC_CONFIG.bottomMargin);
  height -= (ATLANTIC_CONFIG.safeZoneTop + ATLANTIC_CONFIG.safeZoneBottom);
  return height;
}

export function estimateEntryHeight(entry, sectionType) {
  let height = 0;
  
  switch (sectionType) {
    case 'profile':
      const textLength = entry.text?.replace(/<[^>]*>/g, '').length || 0;
      const lines = Math.ceil(textLength / 130);
      height = lines * 10 + 4;
      break;
      
    case 'experience':
    case 'education':
      height = 28;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 110);
        height += descLines * 9;
      }
      height += 5;
      break;
      
    case 'projects':
      height = 28;
      if (entry.subtitle) height += 9;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 110);
        height += descLines * 9;
      }
      height += 5;
      break;
      
    case 'skills':
      height = 22;
      if (entry.information) height += 8;
      break;
      
    case 'languages':
      height = 32;
      break;
      
    case 'certificates':
      height = 18; // Reduced from 20
      if (entry.additional_info) {
        const infoLength = entry.additional_info.replace(/<[^>]*>/g, '').length;
        const infoLines = Math.ceil(infoLength / 110); // Increased from 100
        height += infoLines * 7; // Reduced from 8
      }
      break;
      
    case 'interests':
      height = 14;
      break;
      
    default:
      height = 28;
  }
  
  return height;
}

export function getSectionHeadingHeight() {
  return 45; // Reduced from 50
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
  
  // Profile - goes in sidebar
  if (cvData.profileData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.profileData.entries.filter(e => e.visible),
      cvData.profileData.entries_order
    );
    sections.push({
      type: 'profile',
      heading: cvData.profileData.heading || 'PROFILE',
      entries: orderedEntries,
      layout: 'sidebar'
    });
  }
  
  // Languages - goes in sidebar
  if (cvData.languagesData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.languagesData.entries.filter(e => e.visible),
      cvData.languagesData.entries_order
    );
    sections.push({
      type: 'languages',
      heading: cvData.languagesData.heading || 'LANGUAGES',
      entries: orderedEntries,
      layout: 'sidebar'
    });
  }
  
  // Certificates - goes in sidebar
  if (cvData.certificatesData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.certificatesData.entries.filter(e => e.visible),
      cvData.certificatesData.entries_order
    );
    sections.push({
      type: 'certificates',
      heading: cvData.certificatesData.heading || 'CERTIFICATES',
      entries: orderedEntries,
      layout: 'sidebar'
    });
  }
  
  // Interests - goes in sidebar
  if (cvData.interestsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.interestsData.entries.filter(e => e.visible),
      cvData.interestsData.entries_order
    );
    sections.push({
      type: 'interests',
      heading: cvData.interestsData.heading || 'INTERESTS',
      entries: orderedEntries,
      layout: 'sidebar'
    });
  }
  
  // Experience - main column
  if (cvData.experienceData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.experienceData.entries.filter(e => e.visible),
      cvData.experienceData.entries_order
    );
    sections.push({
      type: 'experience',
      heading: cvData.experienceData.heading || 'PROFESSIONAL EXPERIENCE',
      entries: orderedEntries,
      layout: 'main-column'
    });
  }
  
  // Education - main column
  if (cvData.educationData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.educationData.entries.filter(e => e.visible),
      cvData.educationData.entries_order
    );
    sections.push({
      type: 'education',
      heading: cvData.educationData.heading || 'EDUCATION',
      entries: orderedEntries,
      layout: 'main-column'
    });
  }
  
  // Projects - main column
  if (cvData.projectsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.projectsData.entries.filter(e => e.visible),
      cvData.projectsData.entries_order
    );
    sections.push({
      type: 'projects',
      heading: cvData.projectsData.heading || 'PROJECTS',
      entries: orderedEntries,
      layout: 'main-column'
    });
  }
  
  // Skills - main column
  if (cvData.skillsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.skillsData.entries.filter(e => e.visible),
      cvData.skillsData.entries_order
    );
    sections.push({
      type: 'skills',
      heading: cvData.skillsData.heading || 'SKILLS',
      entries: orderedEntries,
      layout: 'main-column'
    });
  }
  
  return sections;
}

export function paginateSections(sections) {
  const pages = [];
  const firstPageHeight = getFirstPageContentHeight();
  const continuationPageHeight = getContinuationPageContentHeight();
  
  const sidebarSections = sections.filter(s => s.layout === 'sidebar');
  const mainColumnSections = sections.filter(s => s.layout === 'main-column');
  
  let currentPage = {
    sidebar: [],
    mainColumn: [],
    isFirstPage: true
  };
  
  let mainColumnHeight = 0;
  let sidebarHeight = 0;
  let maxHeight = firstPageHeight;
  
  // Account for header on first page (photo, name, contact section takes ~330px)
  const FIRST_PAGE_HEADER_HEIGHT = 330;
  
  const startNewPage = () => {
    pages.push(currentPage);
    currentPage = {
      sidebar: [],
      mainColumn: [],
      isFirstPage: false
    };
    mainColumnHeight = 0;
    sidebarHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  // Process main column sections first
  let sectionCounter = 0;
  
  mainColumnSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let isFirstChunkOfThisSection = true;
    
    section.entries.forEach((entry) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const needsHeading = isFirstChunkOfThisSection;
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
if (mainColumnHeight + heightNeeded > maxHeight * 0.95) {
        if (currentSectionEntries.length > 0) {
          currentPage.mainColumn.push({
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
      currentPage.mainColumn.push({
        type: section.type,
        heading: isFirstChunkOfThisSection ? section.heading : null,
        entries: currentSectionEntries,
        sectionId: `${section.type}-${sectionCounter++}`
      });
    }
  });
  
  // Push the last page with main column content
// ✅ CORRECTION : Push the last page même si mainColumn est vide (pour sidebar seule)
if (currentPage.mainColumn.length > 0 || currentPage.isFirstPage) {
  pages.push(currentPage);
}
  
  // Now process sidebar sections - distribute them across existing pages
  let currentPageIndex = 0;
  sidebarHeight = FIRST_PAGE_HEADER_HEIGHT; // Start with header height on first page
  
  sidebarSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    
    section.entries.forEach((entry, entryIndex) => {
      // Check if we need heading - only if section doesn't exist on current page yet
      const targetPage = pages[currentPageIndex];
      if (!targetPage) {
        // No more pages available, stop adding sidebar content
        return;
      }
      
      const existingSectionOnPage = targetPage.sidebar.find(s => s.type === section.type);
      const needsHeading = !existingSectionOnPage;
      
      const entryHeight = estimateEntryHeight(entry, section.type);
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      // Check if we need to move to next page
      const currentMaxHeight = currentPageIndex === 0 ? firstPageHeight : continuationPageHeight;
      
      if (sidebarHeight + heightNeeded > currentMaxHeight) {
        // Move to next page if it exists
        currentPageIndex++;
        sidebarHeight = 0;
        
        // Check if next page exists
        if (currentPageIndex >= pages.length) {
          // No more pages, stop adding sidebar content
          return;
        }
      }
      
      // Add entry to current page's sidebar
      const currentTargetPage = pages[currentPageIndex];
      let pageSection = currentTargetPage.sidebar.find(s => s.type === section.type);
      
      if (!pageSection) {
        pageSection = {
          type: section.type,
          heading: section.heading,
          entries: []
        };
        currentTargetPage.sidebar.push(pageSection);
        sidebarHeight += headingHeight;
      }
      
      pageSection.entries.push(entry);
      sidebarHeight += entryHeight;
    });
  });
  
  return pages;
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
}