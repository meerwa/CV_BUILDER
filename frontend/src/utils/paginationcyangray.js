// src/utils/paginationcyangray.js - VERSION CORRIGÉE COMPLÈTE

export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

export const TEMPLATE_CONFIG = {
  headerHeight: 180,  // Réduit pour plus d'espace
  topMargin: 50,
  bottomMargin: 50,
  leftMargin: 50,
  rightMargin: 50,
  borderWidth: 14,
  sectionSpacing: 14,  // Réduit
  safeZoneTop: 15,     // Réduit
  safeZoneBottom: 20,  // Réduit
};

export function getFirstPageContentHeight() {
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (TEMPLATE_CONFIG.borderWidth * 2);
  height -= (TEMPLATE_CONFIG.topMargin + TEMPLATE_CONFIG.bottomMargin);
  height -= TEMPLATE_CONFIG.headerHeight;
  height -= (TEMPLATE_CONFIG.safeZoneTop + TEMPLATE_CONFIG.safeZoneBottom);
  return height;
}

export function getContinuationPageContentHeight() {
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (TEMPLATE_CONFIG.borderWidth * 2);
  height -= (TEMPLATE_CONFIG.topMargin + TEMPLATE_CONFIG.bottomMargin);
  height -= (TEMPLATE_CONFIG.safeZoneTop + TEMPLATE_CONFIG.safeZoneBottom);
  return height;
}

export function estimateEntryHeight(entry, sectionType) {
  let height = 0;
  
  switch (sectionType) {
    case 'profile':
      const textLength = entry.text?.replace(/<[^>]*>/g, '').length || 0;
      const lines = Math.ceil(textLength / 100);
      height = lines * 15 + 6;
      break;
      
    case 'experience':
    case 'education':
      height = 42;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 80);
        height += descLines * 13;
      }
      height += 10;
      break;
      
    case 'projects':
      height = 38;
      if (entry.subtitle) height += 14;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 80);
        height += descLines * 13;
      }
      height += 10;
      break;
      
    case 'skills':
      height = 32;
      if (entry.information) {
        const infoLength = entry.information.replace(/<[^>]*>/g, '').length;
        height += Math.ceil(infoLength / 50) * 12;
      }
      break;
      
    case 'languages':
      height = 32;
      break;
      
    case 'certificates':
      height = 34;
      if (entry.additional_info) {
        const infoLength = entry.additional_info.replace(/<[^>]*>/g, '').length;
        height += Math.ceil(infoLength / 50) * 12;
      }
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
  return 36;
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
  
  if (cvData.skillsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.skillsData.entries.filter(e => e.visible),
      cvData.skillsData.entries_order
    );
    sections.push({
      type: 'skills',
      heading: cvData.skillsData.heading || 'SKILLS',
      entries: orderedEntries,
      layout: 'sidebar-left'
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
      layout: 'sidebar-left'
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
      layout: 'sidebar-right'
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
      layout: 'sidebar-right'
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
  let sectionCounter = 0;
  
  fullWidthSections.forEach(section => {
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let needsHeadingForSection = true;
    
    section.entries.forEach((entry, entryIndex) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const heightWithHeading = needsHeadingForSection ? headingHeight : 0;
      const totalHeight = heightWithHeading + entryHeight;
      
      // Si on dépasse, on sauvegarde et on change de page
      if (mainColumnHeight + totalHeight > maxHeight && currentSectionEntries.length > 0) {
        currentPage.fullWidth.push({
          type: section.type,
          heading: needsHeadingForSection ? section.heading : null,
          entries: currentSectionEntries,
          sectionId: `${section.type}-${sectionCounter++}`
        });
        
        needsHeadingForSection = false;
        startNewPage();
        currentSectionEntries = [];
      }
      
      currentSectionEntries.push(entry);
      mainColumnHeight += (needsHeadingForSection ? headingHeight : 0) + entryHeight;
      needsHeadingForSection = false;
    });
    
    // Ajouter les entrées restantes
    if (currentSectionEntries.length > 0) {
      const finalHeading = currentPage.fullWidth.find(s => s.type === section.type) ? null : section.heading;
      currentPage.fullWidth.push({
        type: section.type,
        heading: finalHeading,
        entries: currentSectionEntries,
        sectionId: `${section.type}-${sectionCounter++}`
      });
    }
  });
  
  // Synchroniser les hauteurs des colonnes
  sidebarLeftHeight = mainColumnHeight;
  sidebarRightHeight = mainColumnHeight;
  
  // Process sidebar sections
  let leftIndex = 0, leftEntryIndex = 0, leftSectionStarted = false;
  let rightIndex = 0, rightEntryIndex = 0, rightSectionStarted = false;
  
  const hasMore = () => {
    return leftIndex < sidebarLeftSections.length || rightIndex < sidebarRightSections.length;
  };
  
  while (hasMore()) {
    let addedSomething = false;
    
    // Essayer d'ajouter à gauche
    if (leftIndex < sidebarLeftSections.length) {
      const section = sidebarLeftSections[leftIndex];
      
      if (leftEntryIndex < section.entries.length) {
        const needsHeading = !leftSectionStarted;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[leftEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const totalHeight = headingHeight + entryHeight;
        
        if (sidebarLeftHeight + totalHeight <= maxHeight) {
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
          sidebarLeftHeight += totalHeight;
          leftEntryIndex++;
          leftSectionStarted = true;
          addedSomething = true;
          
          if (leftEntryIndex >= section.entries.length) {
            leftIndex++;
            leftEntryIndex = 0;
            leftSectionStarted = false;
          }
        }
      } else {
        leftIndex++;
        leftEntryIndex = 0;
        leftSectionStarted = false;
      }
    }
    
    // Essayer d'ajouter à droite
    if (rightIndex < sidebarRightSections.length) {
      const section = sidebarRightSections[rightIndex];
      
      if (rightEntryIndex < section.entries.length) {
        const needsHeading = !rightSectionStarted;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[rightEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const totalHeight = headingHeight + entryHeight;
        
        if (sidebarRightHeight + totalHeight <= maxHeight) {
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
          sidebarRightHeight += totalHeight;
          rightEntryIndex++;
          rightSectionStarted = true;
          addedSomething = true;
          
          if (rightEntryIndex >= section.entries.length) {
            rightIndex++;
            rightEntryIndex = 0;
            rightSectionStarted = false;
          }
        }
      } else {
        rightIndex++;
        rightEntryIndex = 0;
        rightSectionStarted = false;
      }
    }
    
    // Si on n'a rien pu ajouter mais qu'il reste du contenu, nouvelle page
    if (!addedSomething && hasMore()) {
      startNewPage();
      sidebarLeftHeight = 0;
      sidebarRightHeight = 0;
    }
  }
  
  // Ajouter la dernière page si elle a du contenu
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