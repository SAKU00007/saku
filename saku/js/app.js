// App state
let currentPage = 'home';
let currentTheme = localStorage.getItem('rauno-theme') || 'light';
let lightboxIndex = 0;

// DOM Elements
const navLinks = document.querySelectorAll('[data-nav]');
const pageSections = document.querySelectorAll('.page-section');
const controlBtns = document.querySelectorAll('.control-btn[data-page]');
const themeToggle = document.getElementById('theme-toggle');
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const lightboxCounter = lightbox.querySelector('.lightbox-counter');

// Initialize
function init() {
  applyTheme(currentTheme);
  renderCraftPage();
  renderProjectsPage();
  renderPhotosPage();
  setupEventListeners();
  setupParallax();
}

// Theme
function applyTheme(theme) {
  currentTheme = theme;
  document.body.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('rauno-theme', theme);
}

function toggleTheme() {
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
}

// Navigation
function navigateTo(page) {
  currentPage = page;
  
  // Update sections
  pageSections.forEach(section => {
    section.classList.toggle('active', section.id === page);
  });
  
  // Update nav links
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${page}`);
  });
  
  // Update control buttons
  controlBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
  
  // Scroll to top
  window.scrollTo(0, 0);
  
  // Update URL hash
  history.pushState(null, null, `#${page}`);
}

// Render Craft Page
function renderCraftPage() {
  const featuredContainer = document.getElementById('craft-featured');
  const listContainer = document.getElementById('craft-list');
  
  const featuredItems = craftItems.filter(item => item.featured);
  const regularItems = craftItems.filter(item => !item.featured);
  
  // Render featured items
  featuredContainer.innerHTML = featuredItems.map(item => `
    <a href="${item.url || '#'}" class="featured-card" ${item.url?.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>
      <div class="featured-card-image">
        <div class="featured-card-icon">
          ${item.type === 'essay' 
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>'
          }
        </div>
        <div class="featured-card-overlay"></div>
        <div class="featured-card-action">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px;">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      </div>
      <div class="featured-card-content">
        <div>
          <div class="featured-card-title">${item.title}</div>
          <div class="featured-card-date">${item.date}</div>
        </div>
        <div class="featured-card-meta">
          <span>${item.description}</span>
          ${item.type === 'essay' 
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>'
          }
        </div>
      </div>
    </a>
  `).join('');
  
  // Render regular items
  listContainer.innerHTML = regularItems.map(item => `
    ${item.url 
      ? `<a href="${item.url}" class="craft-item" ${item.url?.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>`
      : '<div class="craft-item">'
    }
      <div class="craft-item-content">
        <div>
          <div class="craft-item-title">${item.title}</div>
          <div class="craft-item-date">${item.date}</div>
        </div>
        ${item.description ? `
          <div class="craft-item-meta">
            <span>${item.description}</span>
            ${item.type === 'essay' 
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>'
            }
          </div>
        ` : ''}
      </div>
    ${item.url ? '</a>' : '</div>'}
  `).join('');
}

// Render Projects Page
function renderProjectsPage() {
  const container = document.getElementById('projects-list');
  
  container.innerHTML = projects.map(project => `
    <a href="${project.url}" target="_blank" rel="noopener" class="project-item">
      <div class="project-row">
        <div class="project-info">
          <span class="project-title">${project.title}</span>
          <span class="project-desc">${project.description}</span>
        </div>
        <div class="project-meta">
          <span class="project-year">${project.year}</span>
          <svg class="project-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      </div>
    </a>
  `).join('');
}

// Render Photos Page
function renderPhotosPage() {
  const container = document.getElementById('photo-grid');
  
  container.innerHTML = photos.map((photo, index) => `
    <div class="photo-item" data-index="${index}">
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
    </div>
  `).join('');
  
  // Add click handlers for lightbox
  container.querySelectorAll('.photo-item').forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });
}

// Lightbox
function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const photo = photos[lightboxIndex];
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${photos.length}`;
}

function nextPhoto() {
  lightboxIndex = (lightboxIndex + 1) % photos.length;
  updateLightbox();
}

function prevPhoto() {
  lightboxIndex = (lightboxIndex - 1 + photos.length) % photos.length;
  updateLightbox();
}

// Parallax effect for floating cards
function setupParallax() {
  const cards = document.querySelectorAll('[data-parallax]');
  
  document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    cards.forEach(card => {
      const factor = parseFloat(card.dataset.parallax);
      const x = (clientX - centerX) / centerX * factor;
      const y = (clientY - centerY) / centerY * factor;
      card.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

// Event Listeners
function setupEventListeners() {
  // Navigation
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('href').slice(1);
      navigateTo(page);
    });
  });
  
  // Control buttons
  controlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo(btn.dataset.page);
    });
  });
  
  // Theme toggle
  themeToggle.addEventListener('click', toggleTheme);
  
  // Lightbox
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', (e) => {
    e.stopPropagation();
    prevPhoto();
  });
  lightbox.querySelector('.lightbox-next').addEventListener('click', (e) => {
    e.stopPropagation();
    nextPhoto();
  });
  lightbox.addEventListener('click', closeLightbox);
  lightboxImg.addEventListener('click', (e) => e.stopPropagation());
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevPhoto();
    if (e.key === 'ArrowRight') nextPhoto();
  });
  
  // Handle initial hash
  const hash = window.location.hash.slice(1);
  if (hash && ['home', 'craft', 'projects', 'photos'].includes(hash)) {
    navigateTo(hash);
  }
  
  // Handle back/forward buttons
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.slice(1) || 'home';
    if (['home', 'craft', 'projects', 'photos'].includes(hash)) {
      navigateTo(hash);
    }
  });
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
