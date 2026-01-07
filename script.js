document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openCatalogue');
  const cover = document.getElementById('catalogueCover');
  const contents = document.getElementById('contentsPage');
  const toProducts = document.getElementById('toProducts');
  const products = document.getElementById('productsPage');
  const products2 = document.getElementById('productsPage2');
  const backToContents = document.getElementById('backToContents');
  const toProductsPage2 = document.getElementById('toProductsPage2');
  const backToProductsPage1 = document.getElementById('backToProductsPage1');
  const navArrowLeft = document.getElementById('navArrowLeft');
  const navArrowRight = document.getElementById('navArrowRight');
  const pageIndicator = document.getElementById('pageIndicator');
  const pageIndicatorCurrent = pageIndicator?.querySelector('.page-indicator-current');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (!openBtn || !cover || !contents || !products || !products2) return;

  const TOTAL_PAGES = 4; // Cover, Contents, Products 1, Products 2
  let currentPage = 0;

  function updateNavigation() {
    // Update page indicator
    if (pageIndicatorCurrent) {
      pageIndicatorCurrent.textContent = currentPage + 1;
    }

    // Show/hide navigation arrows
    if (navArrowLeft) {
      if (currentPage === 0) {
        navArrowLeft.classList.add('is-hidden');
      } else {
        navArrowLeft.classList.remove('is-hidden');
      }
    }

    if (navArrowRight) {
      if (currentPage === TOTAL_PAGES - 1) {
        navArrowRight.classList.add('is-hidden');
      } else {
        navArrowRight.classList.remove('is-hidden');
      }
    }

    // Show page indicator on all pages
    if (pageIndicator) {
      pageIndicator.classList.remove('is-hidden');
    }
  }

  function showPage(index) {
    currentPage = index;

    if (index === 0) {
      // Cover visible
      cover.classList.remove('is-hidden');
      contents.classList.remove('is-visible');
      products.classList.remove('is-visible');
      products2.classList.remove('is-visible');
    } else if (index === 1) {
      // Contents
      cover.classList.add('is-hidden');
      contents.classList.add('is-visible');
      products.classList.remove('is-visible');
      products2.classList.remove('is-visible');
    } else if (index === 2) {
      // Products page 1
      cover.classList.add('is-hidden');
      contents.classList.remove('is-visible');
      products.classList.add('is-visible');
      products2.classList.remove('is-visible');
    } else if (index === 3) {
      // Products page 2
      cover.classList.add('is-hidden');
      contents.classList.remove('is-visible');
      products.classList.remove('is-visible');
      products2.classList.add('is-visible');
    }

    updateNavigation();
  }

  function nextPage() {
    if (currentPage < TOTAL_PAGES - 1) {
      showPage(currentPage + 1);
    }
  }

  function prevPage() {
    if (currentPage > 0) {
      showPage(currentPage - 1);
    }
  }

  // Button navigation
  openBtn.addEventListener('click', () => {
    showPage(1);
  });

  if (toProducts) {
    toProducts.addEventListener('click', () => {
      showPage(2);
    });
  }

  if (backToContents) {
    backToContents.addEventListener('click', () => {
      showPage(1);
    });
  }

  if (toProductsPage2) {
    toProductsPage2.addEventListener('click', () => {
      showPage(3);
    });
  }

  if (backToProductsPage1) {
    backToProductsPage1.addEventListener('click', () => {
      showPage(2);
    });
  }

  // Navigation arrows
  if (navArrowLeft) {
    navArrowLeft.addEventListener('click', prevPage);
  }

  if (navArrowRight) {
    navArrowRight.addEventListener('click', nextPage);
  }

  // Arrow key navigation
  window.addEventListener('keydown', (event) => {
    // Don't navigate if lightbox is open
    if (lightbox?.classList.contains('is-active')) {
      if (event.key === 'Escape') {
        closeLightbox();
      }
      return;
    }

    if (event.key === 'ArrowRight') {
      nextPage();
    } else if (event.key === 'ArrowLeft') {
      prevPage();
    }
  });

  // Image Lightbox functionality
  const productImages = document.querySelectorAll('.product-row-image');
  
  productImages.forEach((imageContainer) => {
    imageContainer.addEventListener('click', () => {
      const imageSrc = imageContainer.getAttribute('data-image');
      const imageAlt = imageContainer.getAttribute('data-alt');
      
      if (imageSrc && lightboxImage) {
        lightboxImage.src = imageSrc;
        lightboxImage.alt = imageAlt || '';
        if (lightboxCaption) {
          lightboxCaption.textContent = imageAlt || '';
        }
        openLightbox();
      }
    });
  });

  function openLightbox() {
    if (lightbox) {
      lightbox.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('is-active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Close lightbox on background click
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Initial state
  showPage(0);
});


