// src/utils/powderBlushPagination.js - Powder Blush Template Pagination - FIXED

// A4 dimensions in pixels at 96 DPI
export const A4_DIMENSIONS = {
  WIDTH_PX: 794,
  HEIGHT_PX: 1123,
  WIDTH_CM: 21,
  HEIGHT_CM: 29.7
};

// Powder Blush template configuration
export const POWDER_BLUSH_CONFIG = {
  headerHeight: 230,   // ✅ Réduit de 240 à 230
  topMargin: 50,
  bottomMargin: 50,
  leftMargin: 50,
  rightMargin: 50,
  borderWidth: 12,
  sectionSpacing: 12,  // ✅ Réduit de 16 à 12
  safeZoneTop: 5,      // ✅ Réduit de 10 à 5
  safeZoneBottom: 10,  // ✅ Réduit de 15 à 10
  mainColumnRatio: 1.8,
  sidebarRatio: 1
};

export function getFirstPageContentHeight() {
  const config = POWDER_BLUSH_CONFIG;
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.borderWidth * 2);
  height -= (config.topMargin + config.bottomMargin);
  height -= config.headerHeight;
  height -= (config.safeZoneTop + config.safeZoneBottom);
  console.log('📏 First page content height:', height, 'px');
  return height;
}

export function getContinuationPageContentHeight() {
  const config = POWDER_BLUSH_CONFIG;
  let height = A4_DIMENSIONS.HEIGHT_PX;
  height -= (config.borderWidth * 2);
  height -= (config.topMargin + config.bottomMargin);
  height -= (config.safeZoneTop + config.safeZoneBottom);
  console.log('📏 Continuation page content height:', height, 'px');
  return height;
}

export function estimateEntryHeight(entry, sectionType) {
  let height = 0;
  
  switch (sectionType) {
    case 'profile':
      const textLength = entry.text?.replace(/<[^>]*>/g, '').length || 0;
      const lines = Math.ceil(textLength / 90);
      height = lines * 18 + 15;
      break;
      
    case 'experience':
    case 'education':
      height = 48; // ✅ Réduit de 55 à 48
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 60); // ✅ Ajusté de 55 à 60 chars/ligne
        height += descLines * 12; // ✅ Réduit de 13 à 12
      }
      height += 10; // ✅ Réduit de 12 à 10
      break;
      
    case 'projects':
      height = 50;
      if (entry.subtitle) height += 16;
      if (entry.description) {
        const descLength = entry.description.replace(/<[^>]*>/g, '').length;
        const descLines = Math.ceil(descLength / 55);
        height += descLines * 13;
      }
      height += 12;
      break;
      
    case 'skills':
      height = 24; // ✅ Réduit de 28 à 24
      if (entry.information) height += 12; // ✅ Réduit de 14 à 12
      break;
      
    case 'languages':
      height = 22; // ✅ Réduit de 25 à 22
      break;
      
    case 'certificates':
      height = 28; // ✅ Réduit de 32 à 28
      if (entry.additional_info) height += 12; // ✅ Réduit de 14 à 12
      break;
      
    case 'interests':
      height = 18; // ✅ Réduit de 20 à 18
      break;
      
    default:
      height = 45;
  }
  
  return height;
}

export function getSectionHeadingHeight() {
  return 30; // ✅ Réduit de 35 à 30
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
  
  // Profile (full-width) - ALWAYS FIRST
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
  
  // Main column sections (Education & Experience)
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
  
  // Sidebar sections (Skills, Languages, Certificates, Interests)
  if (cvData.skillsData?.entries?.some(e => e.visible)) {
    const orderedEntries = getOrderedEntries(
      cvData.skillsData.entries.filter(e => e.visible),
      cvData.skillsData.entries_order
    );
    sections.push({
      type: 'skills',
      heading: cvData.skillsData.heading || 'SKILLS',
      entries: orderedEntries,
      layout: 'sidebar'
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
      layout: 'sidebar'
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
      layout: 'sidebar'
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
      layout: 'sidebar'
    });
  }
  
  return sections;
}

export function paginateSections(sections) {
  const pages = [];
  const firstPageHeight = getFirstPageContentHeight();
  const continuationPageHeight = getContinuationPageContentHeight();
  
  console.log(`🌸 Powder Blush Pagination - First page: ${firstPageHeight}px, Continuation: ${continuationPageHeight}px`);
  
  const fullWidthSections = sections.filter(s => s.layout === 'full-width');
  const mainColumnSections = sections.filter(s => s.layout === 'main-column');
  const sidebarSections = sections.filter(s => s.layout === 'sidebar');
  
  console.log('📊 Section distribution:');
  console.log('  Full-width:', fullWidthSections.map(s => s.type));
  console.log('  Main column:', mainColumnSections.map(s => s.type));
  console.log('  Sidebar:', sidebarSections.map(s => s.type));
  
  let currentPage = {
    fullWidth: [],
    mainColumn: [],
    sidebar: [],
    isFirstPage: true
  };
  
  let mainColumnHeight = 0;
  let sidebarHeight = 0;
  let maxHeight = firstPageHeight;
  
  const startNewPage = () => {
    console.log(`📄 Starting new page. Heights - main: ${mainColumnHeight}px, sidebar: ${sidebarHeight}px`);
    pages.push(currentPage);
    currentPage = {
      fullWidth: [],
      mainColumn: [],
      sidebar: [],
      isFirstPage: false
    };
    mainColumnHeight = 0;
    sidebarHeight = 0;
    maxHeight = continuationPageHeight;
  };
  
  // Step 1: Process full-width sections (Profile)
  fullWidthSections.forEach(section => {
    console.log(`📝 Processing full-width section: ${section.type} with ${section.entries.length} entries`);
    const headingHeight = getSectionHeadingHeight();
    let currentSectionEntries = [];
    let needsHeading = true;
    
    section.entries.forEach((entry, idx) => {
      const entryHeight = estimateEntryHeight(entry, section.type);
      const heightNeeded = (needsHeading ? headingHeight : 0) + entryHeight;
      
      console.log(`  Entry ${idx + 1}: ${entryHeight}px, total needed ${heightNeeded}px, current ${mainColumnHeight}px/${maxHeight}px`);
      
      // ✅ Ajouter une marge de tolérance de 5px
      if (mainColumnHeight + heightNeeded > maxHeight + 5) {
        console.log(`  ⚠️ Page full! Moving to next page.`);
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
      console.log(`  ✅ Added ${currentSectionEntries.length} entries to current page`);
    }
  });
  
  // Step 2: Sync column heights after full-width sections
  console.log(`🔄 Syncing column heights after full-width. Main height: ${mainColumnHeight}px`);
  sidebarHeight = mainColumnHeight;
  
  // Step 3: Process main column and sidebar in parallel
  let mainIndex = 0, sidebarIndex = 0;
  let mainEntryIndex = 0, sidebarEntryIndex = 0;
  
  const hasMore = () => {
    return mainIndex < mainColumnSections.length || sidebarIndex < sidebarSections.length;
  };
  
  if (hasMore()) {
    console.log(`🔀 Starting column processing. Heights - main: ${mainColumnHeight}px, sidebar: ${sidebarHeight}px`);
  }
  
  while (hasMore()) {
    let somethingAdded = false;
    let attempts = 0;
    const maxAttempts = 10;
    
    while (attempts < maxAttempts) {
      let addedThisRound = false;
      attempts++;
      
      // Try to add to main column
      if (mainIndex < mainColumnSections.length && mainEntryIndex < mainColumnSections[mainIndex].entries.length) {
        const section = mainColumnSections[mainIndex];
        const needsHeading = mainEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[mainEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        console.log(`    Main column: ${section.type} entry ${mainEntryIndex + 1}, need ${heightNeeded}px, have ${mainColumnHeight}px/${maxHeight}px`);
        
        // ✅ Ajouter une marge de tolérance de 5px
        if (mainColumnHeight + heightNeeded <= maxHeight + 5) {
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
          console.log(`    ✅ Added to main column`);
          
          if (mainEntryIndex >= section.entries.length) {
            mainIndex++;
            mainEntryIndex = 0;
          }
        } else {
          console.log(`    ❌ Doesn't fit in main column`);
        }
      }
      
      // Try to add to sidebar
      if (sidebarIndex < sidebarSections.length && sidebarEntryIndex < sidebarSections[sidebarIndex].entries.length) {
        const section = sidebarSections[sidebarIndex];
        const needsHeading = sidebarEntryIndex === 0;
        const headingHeight = needsHeading ? getSectionHeadingHeight() : 0;
        const entry = section.entries[sidebarEntryIndex];
        const entryHeight = estimateEntryHeight(entry, section.type);
        const heightNeeded = headingHeight + entryHeight;
        
        console.log(`    Sidebar: ${section.type} entry ${sidebarEntryIndex + 1}, need ${heightNeeded}px, have ${sidebarHeight}px/${maxHeight}px`);
        
        // ✅ Ajouter une marge de tolérance de 5px
        if (sidebarHeight + heightNeeded <= maxHeight + 5) {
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
          console.log(`    ✅ Added to sidebar`);
          
          if (sidebarEntryIndex >= section.entries.length) {
            sidebarIndex++;
            sidebarEntryIndex = 0;
          }
        } else {
          console.log(`    ❌ Doesn't fit in sidebar`);
        }
      }
      
      if (!addedThisRound) break;
    }
    
    if (!somethingAdded) {
      if (hasMore()) {
        console.log(`🔄 Nothing fits, starting new page for columns`);
        startNewPage();
      } else {
        break;
      }
    }
  }
  
  // Add the last page if it has content
  if (currentPage.fullWidth.length > 0 || currentPage.mainColumn.length > 0 || currentPage.sidebar.length > 0) {
    pages.push(currentPage);
  }
  
  // Log final page structure
  console.log('✅ Final Powder Blush pages:', pages.map((p, idx) => ({
    page: idx + 1,
    fullWidth: p.fullWidth.map(s => `${s.type}(${s.entries.length})${s.heading ? '+H' : ''}`),
    mainColumn: p.mainColumn.map(s => `${s.type}(${s.entries.length})${s.heading ? '+H' : ''}`),
    sidebar: p.sidebar.map(s => `${s.type}(${s.entries.length})${s.heading ? '+H' : ''}`),
  })));
  
  console.log('📄 DETAILED Page Structure:');
  pages.forEach((page, idx) => {
    console.log(`\n  Page ${idx + 1}:`);
    if (page.fullWidth.length > 0) {
      console.log(`    Full-width sections:`);
      page.fullWidth.forEach(s => {
        console.log(`      - ${s.type}: ${s.entries.length} entries, heading: "${s.heading || 'NONE'}"`);
      });
    }
    if (page.mainColumn.length > 0 || page.sidebar.length > 0) {
      console.log(`    Two-column layout:`);
      if (page.mainColumn.length > 0) {
        console.log(`      MAIN COLUMN (1.8x):`);
        page.mainColumn.forEach(s => {
          console.log(`        - ${s.type}: ${s.entries.length} entries, heading: "${s.heading || 'NONE'}"`);
        });
      }
      if (page.sidebar.length > 0) {
        console.log(`      SIDEBAR (1x):`);
        page.sidebar.forEach(s => {
          console.log(`        - ${s.type}: ${s.entries.length} entries, heading: "${s.heading || 'NONE'}"`);
        });
      }
    }
  });
  
  return pages;
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
}