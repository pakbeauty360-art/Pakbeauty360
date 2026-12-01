/* ============================================================
   SALONS.JS — Salons Directory Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 0. TOAST GUARD
  // =============================================================

  if (typeof window.showToast !== 'function') {
    const toastEl = document.getElementById('toast');
    window.showToast = function(message) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add('show');
      clearTimeout(window.toastTimer);
      window.toastTimer = setTimeout(() => {
        toastEl.classList.remove('show');
      }, 3000);
    };
  }

  // =============================================================
  // 1. MASTER SERVICES LIST
  // =============================================================

  const MASTER_SERVICES = [
    { id: 'facial', name: 'Facial' },
    { id: 'manicure', name: 'Manicure' },
    { id: 'pedicure', name: 'Pedicure' },
    { id: 'threading', name: 'Threading' },
    { id: 'hair-cut', name: 'Hair Cut' },
    { id: 'hair-styles', name: 'Hair Styles' },
    { id: 'hair-blowdry', name: 'Hair Blowdry' },
    { id: 'hair-ironing', name: 'Hair Ironing' },
    { id: 'hair-keratin', name: 'Hair Keratin' },
    { id: 'hair-extension', name: 'Hair Extension' },
    { id: 'hair-treatment', name: 'Hair Treatment' },
    { id: 'hair-dye', name: 'Hair Dye' },
    { id: 'waxing', name: 'Waxing' },
    { id: 'party-makeup', name: 'Party Makeup' },
    { id: 'bridal-makeup', name: 'Bridal Makeup' },
    { id: 'acrylic-nail', name: 'Acrylic Nail' },
    { id: 'body-polisher', name: 'Body Polisher' },
    { id: 'body-massage', name: 'Body Massage' }
  ];

  // =============================================================
  // 1b. BROAD CATEGORY → SPECIFIC SERVICES MAP
  // =============================================================

  const CATEGORY_SERVICE_MAP = {
    'hair': ['hair-cut', 'hair-styles', 'hair-blowdry', 'hair-ironing', 'hair-keratin', 'hair-extension', 'hair-treatment', 'hair-dye'],
    'makeup': ['party-makeup', 'bridal-makeup'],
    'nails': ['manicure', 'pedicure', 'acrylic-nail'],
    'skincare': ['facial', 'threading', 'waxing'],
    'bridal': ['bridal-makeup', 'party-makeup', 'facial', 'hair-styles', 'manicure'],
    'spa': ['body-massage', 'body-polisher', 'facial', 'manicure', 'pedicure']
  };

  // =============================================================
  // 2. CONFIG + STORAGE KEYS
  // =============================================================

  const BOOKING_ADVANCE = 500;
  const PLATFORM_FEE = 199;
  const BOOKING_STORAGE_KEY = 'pakbeauty_bookings';
  const NOTIF_STORAGE_KEY = 'pakbeauty_notifications';
  const FAV_STORAGE_KEY = 'pakbeauty_favorites';
  const CLAIM_STORAGE_KEY = 'pendingClaim';

  // =============================================================
  // 3. SALON DATA
  // =============================================================

  const salonsData = [
    {
      id: 1,
      name: 'Envy Salon & Spa',
      location: 'DHA Phase 6, Lahore',
      city: 'lahore',
      area: 'dha-phase-6',
      type: 'partner',
      rating: 4.8,
      reviews: 120,
      tags: ['Hair', 'Makeup', 'Nails', 'Skin'],
      price: 'Rs. 1,500',
      priceNum: 1500,
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
      featured: true,
      services: ['bridal-makeup', 'haircut', 'hair-color', 'facial']
    },
    {
      id: 2,
      name: "Nabila's Signature",
      location: 'Karachi, Sindh',
      city: 'karachi',
      area: 'dha',
      type: 'partner',
      rating: 4.9,
      reviews: 98,
      tags: ['Hair', 'Makeup', 'Skin', 'Bridal'],
      price: 'Rs. 2,000',
      priceNum: 2000,
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['haircut', 'hair-color', 'bridal-makeup', 'facial']
    },
    {
      id: 3,
      name: 'Sabs The Salon',
      location: 'Islamabad',
      city: 'islamabad',
      area: 'johar-town',
      type: 'premium',
      rating: 4.7,
      reviews: 86,
      tags: ['Hair', 'Nails', 'Skin', 'Spa'],
      price: 'Rs. 1,200',
      priceNum: 1200,
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['haircut', 'bridal-makeup', 'nail-art', 'spa']
    },
    {
      id: 4,
      name: 'Toni & Guy Pakistan',
      location: 'Model Town, Lahore',
      city: 'lahore',
      area: 'model-town',
      type: 'premium',
      rating: 4.6,
      reviews: 75,
      tags: ['Hair', 'Styling', 'Treatments'],
      price: 'Rs. 1,800',
      priceNum: 1800,
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['haircut', 'hair-color', 'facial']
    },
    {
      id: 5,
      name: 'The Glam Studio',
      location: 'Faisalabad, Punjab',
      city: 'faisalabad',
      area: 'gulberg',
      type: 'verified',
      rating: 4.7,
      reviews: 60,
      tags: ['Makeup', 'Hair', 'Nails'],
      price: 'Rs. 1,400',
      priceNum: 1400,
      image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['bridal-makeup', 'haircut', 'hair-color', 'nail-art']
    },
    {
      id: 6,
      name: 'Surrender Salon',
      location: 'Karachi, Sindh',
      city: 'karachi',
      area: 'dha',
      type: 'verified',
      rating: 4.8,
      reviews: 110,
      tags: ['Hair', 'Makeup', 'Skin', 'Nails'],
      price: 'Rs. 1,600',
      priceNum: 1600,
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['spa', 'facial', 'waxing', 'manicure']
    },
    {
      id: 7,
      name: 'Depilex Smileagain',
      location: 'Rawalpindi',
      city: 'rawalpindi',
      area: 'johar-town',
      type: 'premium',
      rating: 4.6,
      reviews: 68,
      tags: ['Laser', 'Skin', 'Hair', 'Body'],
      price: 'Rs. 1,300',
      priceNum: 1300,
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['nail-art', 'bridal-makeup', 'lashes', 'manicure']
    },
    {
      id: 8,
      name: "Anum's Salon",
      location: 'Multan, Punjab',
      city: 'multan',
      area: 'model-town',
      type: 'verified',
      rating: 4.5,
      reviews: 55,
      tags: ['Hair', 'Makeup', 'Bridal'],
      price: 'Rs. 1,500',
      priceNum: 1500,
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
      featured: false,
      services: ['spa', 'facial', 'waxing', 'pedicure']
    }
  ];

  // =============================================================
  // 4. DOM ELEMENTS — Directory
  // =============================================================

  const salonGrid = document.getElementById('salonGrid');
  const resultsCount = document.getElementById('resultsCount');
  const applyFiltersBtn = document.getElementById('applyFilters');
  const resetFiltersBtn = document.getElementById('resetFilters');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadMoreContainer = document.getElementById('loadMoreContainer');

  const searchInput = document.getElementById('searchInput');
  const filterCity = document.getElementById('filterCity');
  const filterArea = document.getElementById('filterArea');
  const filterService = document.getElementById('filterService');
  const filterRating = document.getElementById('filterRating');
  const filterCategory = document.getElementById('filterCategory');
  const sortBy = document.getElementById('sortBy');

  const serviceTypeFilters = document.getElementById('serviceTypeFilters');
  const clearAllSidebarFilters = document.getElementById('clearAllSidebarFilters');

  // PAGE_SIZE = how many salons show before Load More
  const PAGE_SIZE = 4;
  let visibleCount = PAGE_SIZE;
  let isLoading = false;

  // =============================================================
  // 5. DOM ELEMENTS — Booking Modal
  // =============================================================

  const bookingModalOverlay = document.getElementById('bookingModalOverlay');
  const bookingModalClose = document.getElementById('bookingModalClose');
  const bookingStep1 = document.getElementById('bookingStep1');
  const bookingStep2 = document.getElementById('bookingStep2');
  const bookingSuccessState = document.getElementById('bookingSuccessState');
  const bookingForm = document.getElementById('bookingForm');
  const bookingService = document.getElementById('bookingService');
  const bookingCancelBtn = document.getElementById('bookingCancelBtn');
  const bookingBackBtn = document.getElementById('bookingBackBtn');
  const bookingConfirmBtn = document.getElementById('bookingConfirmBtn');
  const bookingDate = document.getElementById('bookingDate');
  const firstBookingBadge = document.getElementById('firstBookingBadge');

  const bookingDropzone = document.getElementById('bookingDropzone');
  const bookingFileInput = document.getElementById('bookingFileInput');
  const bookingDropzoneContent = document.getElementById('bookingDropzoneContent');
  const bookingPreview = document.getElementById('bookingPreview');
  const bookingPreviewImg = document.getElementById('bookingPreviewImg');
  const bookingPreviewRemove = document.getElementById('bookingPreviewRemove');

  const bookingAdvancePayment = document.getElementById('bookingAdvancePayment');
  const bookingPlatformFee = document.getElementById('bookingPlatformFee');
  const bookingTotalPayable = document.getElementById('bookingTotalPayable');
  const bookingPaidAmount = document.getElementById('bookingPaidAmount');

  // =============================================================
  // 6. STATE
  // =============================================================

  let currentBookingSalon = null;
  let uploadedBookingFile = null;
  let currentBookingFormData = null;

  // =============================================================
  // 7. RENDER SERVICE TYPE CHECKBOXES
  // =============================================================

  if (serviceTypeFilters) {
    serviceTypeFilters.innerHTML = MASTER_SERVICES.map(svc => `
      <label class="sidebar-checkbox">
        <input type="checkbox" name="serviceType" value="${svc.id}" />
        <span>${svc.name}</span>
      </label>
    `).join('');
  }

  // =============================================================
  // 8. FILTER FUNCTIONS
  // =============================================================

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
      .map(el => el.value);
  }

  function getFilteredSalons() {
    let result = [...salonsData];

    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    if (searchTerm) {
      result = result.filter(s =>
        s.name.toLowerCase().includes(searchTerm) ||
        s.location.toLowerCase().includes(searchTerm) ||
        s.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // City filter: "all" shows every salon; otherwise filters by city
    const city = filterCity ? filterCity.value : 'all';
    if (city !== 'all') {
      result = result.filter(s => s.city === city);
    }

    // AREA FILTER (single source)
    const area = filterArea ? filterArea.value : 'all';
    if (area !== 'all') {
      result = result.filter(s => s.area === area);
    }

    // CATEGORY FILTER (broad categories from search bar)
    if (filterCategory) {
      const category = filterCategory.value;
      if (category !== 'all') {
        const allowedServices = CATEGORY_SERVICE_MAP[category] || [];
        result = result.filter(s =>
          s.services && s.services.some(svc => allowedServices.includes(svc))
        );
      }
    }

    // SERVICE FILTER (specific services from sidebar)
    const service = filterService ? filterService.value : 'all';
    if (service !== 'all') {
      result = result.filter(s => s.services && s.services.includes(service));
    }

    const rating = filterRating && filterRating.value !== 'all'
      ? parseFloat(filterRating.value)
      : null;
    if (rating && !isNaN(rating)) {
      result = result.filter(s => s.rating >= rating);
    }

    const serviceTypes = getCheckedValues('serviceType');
    if (serviceTypes.length > 0) {
      result = result.filter(s =>
        serviceTypes.some(st => s.services && s.services.includes(st))
      );
    }

    // SALON HIGHLIGHTS
    const highlights = getCheckedValues('salonHighlight');
    if (highlights.length > 0) {
      result = result.filter(s => {
        return highlights.some(h => {
          if (h === 'affordable') return s.priceNum < 1500;
          if (h === 'top-rated') return s.rating >= 4.5;
          if (h === 'nearby') return s.city === 'lahore';
          return false;
        });
      });
    }

    const priceRanges = getCheckedValues('priceRange');
    if (priceRanges.length > 0) {
      result = result.filter(s => {
        const p = s.priceNum;
        return priceRanges.some(range => {
          if (range === 'under-1500') return p < 1500;
          if (range === '1500-3000') return p >= 1500 && p <= 3000;
          if (range === '3000-5000') return p > 3000 && p <= 5000;
          if (range === 'above-5000') return p > 5000;
          return false;
        });
      });
    }

    const ratingBoxes = getCheckedValues('ratingFilter');
    if (ratingBoxes.length > 0) {
      result = result.filter(s => {
        return ratingBoxes.some(r => {
          if (r === '5') return s.rating >= 4.5;
          if (r === '4') return s.rating >= 4.0;
          if (r === '3') return s.rating >= 3.0;
          return false;
        });
      });
    }

    const salonTypes = getCheckedValues('salonType');
    if (salonTypes.length > 0) {
      if (!salonTypes.includes('all')) {
        result = result.filter(s => salonTypes.includes(s.type));
      }
    }

    const sort = sortBy ? sortBy.value : 'rating';
    switch (sort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        result.sort((a, b) => a.priceNum - b.priceNum);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceNum - a.priceNum);
        break;
      case 'reviews':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    return result;
  }

  // =============================================================
  // 9. RENDER SALONS (with Load More)
  // =============================================================

  function buildSalonCardHTML(salon) {
    return `
      <article class="salon-card" data-id="${salon.id}">
        <div class="salon-img" style="background-image: url('${salon.image}')">
          <button class="heart" data-fav-type="salon" data-fav-id="${salon.id}" aria-label="Save salon">♡</button>
          ${salon.featured ? '<span class="badge featured">⭐ FEATURED</span>' : ''}
        </div>
        <div class="salon-info">
          <h3>${salon.name}</h3>
          <div class="location">
            <i class="fas fa-location-dot" style="color:var(--pink,#d92d78);font-size:11px;"></i>
            ${salon.location}
          </div>
          <div class="rating">
            <b>★</b> ${salon.rating} (${salon.reviews})
          </div>
          <div class="tags">
            ${salon.tags.map(tag => `<span>${tag}</span>`).join('')}
          </div>
          <div class="card-bottom">
            <span class="price">PKR ${salon.price} <span style="font-size:10px;font-weight:400;color:var(--gray,#666);">Starting From</span></span>
          </div>
          <div class="salon-card-actions-two">
            <button class="action-btn view-profile-btn" data-view-profile="${salon.id}">
              <i class="fas fa-user"></i> View Profile
            </button>
            <button class="action-btn book-online-btn" data-book-online="${salon.id}">
              <i class="fas fa-calendar-plus"></i> Book Online
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderSalons() {
    const filteredSalons = getFilteredSalons();
    const total = filteredSalons.length;

    // Clamp visibleCount: never below PAGE_SIZE, never above total
    if (visibleCount < PAGE_SIZE) visibleCount = PAGE_SIZE;
    if (visibleCount > total) visibleCount = total;

    const itemsToShow = filteredSalons.slice(0, visibleCount);

    if (resultsCount) {
      if (total === 0) {
        resultsCount.innerHTML = `Showing <strong>0</strong> of <strong>0</strong> salons`;
      } else {
        resultsCount.innerHTML =
          `Showing <strong>${itemsToShow.length}</strong> of <strong>${total}</strong> salons`;
      }
    }

    if (itemsToShow.length === 0) {
      salonGrid.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-store-slash"></i>
          <h3>No salons found</h3>
          <p>Try adjusting your filters to find more salons.</p>
          <button class="empty-clear-btn" id="emptyClearBtn">
            <i class="fas fa-undo"></i> Clear All Filters
          </button>
        </div>
      `;
      const emptyClearBtn = document.getElementById('emptyClearBtn');
      if (emptyClearBtn) emptyClearBtn.addEventListener('click', resetAllFilters);

      if (loadMoreContainer) loadMoreContainer.style.display = 'none';
      return;
    }

    salonGrid.innerHTML = itemsToShow.map(buildSalonCardHTML).join('');

    // Load More visibility
    if (loadMoreContainer && loadMoreBtn) {
      if (visibleCount >= total) {
        loadMoreContainer.style.display = 'none';
      } else {
        loadMoreContainer.style.display = 'block';
        loadMoreBtn.style.display = 'inline-flex';
        loadMoreBtn.disabled = false;
        loadMoreBtn.classList.remove('loading');
        const txt = loadMoreBtn.querySelector('.btn-text');
        if (txt) txt.textContent = 'Load More Salons';
      }
    }

    updateFavHearts();
  }

  // =============================================================
  // 10. LOAD MORE
  // =============================================================

  function loadMoreSalons() {
    if (isLoading) return;

    const total = getFilteredSalons().length;
    if (visibleCount >= total) return;

    isLoading = true;
    if (loadMoreBtn) {
      loadMoreBtn.disabled = true;
      loadMoreBtn.classList.add('loading');
      const txt = loadMoreBtn.querySelector('.btn-text');
      if (txt) txt.textContent = 'Loading...';
    }

    setTimeout(function() {
      visibleCount += PAGE_SIZE;
      renderSalons();
      isLoading = false;
    }, 400);
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', loadMoreSalons);
  }

  // =============================================================
  // 11. APPLY / RESET / CLEAR ALL
  // =============================================================

  function resetAllFilters() {
    // search
    if (searchInput) searchInput.value = '';

    // city + area + category + service + rating + sort
    if (filterCity) filterCity.value = 'all';
    if (filterArea) filterArea.value = 'all';
    if (filterCategory) filterCategory.value = 'all';
    if (filterService) filterService.value = 'all';
    if (filterRating) filterRating.value = 'all';
    if (sortBy) sortBy.value = 'rating';

    // every checkbox in the sidebar
    document.querySelectorAll(
      'input[name="serviceType"], input[name="priceRange"], input[name="ratingFilter"], input[name="salonType"], input[name="salonHighlight"]'
    ).forEach(cb => { cb.checked = false; });

    visibleCount = PAGE_SIZE;
    renderSalons();
  }

  if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
      window.showToast?.('Filters applied successfully ✅');
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', function() {
      resetAllFilters();
      window.showToast?.('Filters reset ✅');
    });
  }

  if (clearAllSidebarFilters) {
    clearAllSidebarFilters.addEventListener('click', function() {
      document.querySelectorAll(
        'input[name="serviceType"], input[name="priceRange"], input[name="ratingFilter"], input[name="salonType"], input[name="salonHighlight"]'
      ).forEach(cb => { cb.checked = false; });

      visibleCount = PAGE_SIZE;
      renderSalons();
      window.showToast?.('All sidebar filters cleared ✅');
    });
  }

  document.querySelectorAll(
    'input[name="serviceType"], input[name="priceRange"], input[name="ratingFilter"], input[name="salonType"], input[name="salonHighlight"]'
  ).forEach(cb => {
    cb.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        visibleCount = PAGE_SIZE;
        renderSalons();
        window.showToast?.('Searching... 🔍');
      }
    });
  }

  if (sortBy) {
    sortBy.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  }

  if (filterArea) {
    filterArea.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  }

  if (filterCategory) {
    filterCategory.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  }

  if (filterCity) {
    filterCity.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  }

  if (filterService) {
    filterService.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  }

  if (filterRating) {
    filterRating.addEventListener('change', function() {
      visibleCount = PAGE_SIZE;
      renderSalons();
    });
  }

  const searchForm = document.getElementById('searchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      visibleCount = PAGE_SIZE;
      renderSalons();
      window.showToast?.('Searching... 🔍');
      const resultsBar = document.querySelector('.results-header');
      if (resultsBar) {
        resultsBar.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // =============================================================
  // 12. SALON ACTIONS (Heart + View Profile + Book Online)
  // =============================================================

  if (salonGrid) {
    salonGrid.addEventListener('click', function(e) {
      const viewProfile = e.target.closest('[data-view-profile]');
      if (viewProfile) {
        const salonId = parseInt(viewProfile.dataset.viewProfile);
        const salon = salonsData.find(s => s.id === salonId);
        if (salon) {
          window.showToast?.(`Opening ${salon.name} profile...`);
          setTimeout(() => {
            window.location.href = `profile.html?id=${salonId}`;
          }, 500);
        }
        return;
      }

      const bookOnline = e.target.closest('[data-book-online]');
      if (bookOnline) {
        const salonId = parseInt(bookOnline.dataset.bookOnline);
        openBookingModal(salonId);
        return;
      }
    });
  }

  // =============================================================
  // 13. BOOKING MODAL LOGIC
  // =============================================================

  function hasExistingBookings() {
    try {
      const existing = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]');
      return existing.length > 0;
    } catch (err) {
      return false;
    }
  }

  function openBookingModal(salonId) {
    if (!bookingModalOverlay) return;

    currentBookingSalon = salonsData.find(s => s.id === parseInt(salonId));
    if (!currentBookingSalon) {
      window.showToast?.('Salon not found');
      return;
    }

    if (bookingForm) bookingForm.reset();
    if (bookingStep1) bookingStep1.style.display = 'block';
    if (bookingStep2) bookingStep2.style.display = 'none';
    if (bookingSuccessState) bookingSuccessState.style.display = 'none';
    if (bookingPreview) bookingPreview.style.display = 'none';
    if (bookingDropzoneContent) bookingDropzoneContent.style.display = 'block';
    if (bookingConfirmBtn) bookingConfirmBtn.disabled = true;
    uploadedBookingFile = null;

    if (bookingService) {
      let options = '<option value="">Select a service</option>';
      const offeredIds = currentBookingSalon.services || [];

      offeredIds.forEach(svcIdOrName => {
        const master = MASTER_SERVICES.find(m => m.id === svcIdOrName);
        if (master) {
          options += `<option value="${master.id}">${master.name}</option>`;
        } else {
          options += `<option value="${svcIdOrName}">${svcIdOrName}</option>`;
        }
      });

      bookingService.innerHTML = options;
    }

    if (firstBookingBadge) {
      firstBookingBadge.style.display = !hasExistingBookings() ? 'flex' : 'none';
    }

    const total = BOOKING_ADVANCE + PLATFORM_FEE;
    if (bookingAdvancePayment) bookingAdvancePayment.textContent = `Rs. ${BOOKING_ADVANCE.toLocaleString()}`;
    if (bookingPlatformFee) bookingPlatformFee.textContent = `Rs. ${PLATFORM_FEE}`;
    if (bookingTotalPayable) bookingTotalPayable.textContent = `Rs. ${total.toLocaleString()}`;

    if (bookingDate) {
      const today = new Date().toISOString().split('T')[0];
      bookingDate.min = today;
    }

    bookingModalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    if (bookingModalOverlay) bookingModalOverlay.style.display = 'none';
    document.body.style.overflow = '';
    currentBookingSalon = null;
    uploadedBookingFile = null;
    currentBookingFormData = null;
  }

  if (bookingModalClose) bookingModalClose.addEventListener('click', closeBookingModal);
  if (bookingCancelBtn) bookingCancelBtn.addEventListener('click', closeBookingModal);

  if (bookingModalOverlay) {
    bookingModalOverlay.addEventListener('click', function(e) {
      if (e.target === bookingModalOverlay) closeBookingModal();
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && bookingModalOverlay && bookingModalOverlay.style.display === 'flex') {
      closeBookingModal();
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('bookingName')?.value || '';
      const phone = document.getElementById('bookingPhone')?.value || '';
      const email = document.getElementById('bookingEmail')?.value || '';
      const dateVal = bookingDate?.value || '';
      const timeVal = document.getElementById('bookingTime')?.value || '';
      const serviceVal = bookingService?.value || '';
      const notesVal = document.getElementById('bookingNotes')?.value || '';

      currentBookingFormData = {
        name, phone, email,
        date: dateVal,
        time: timeVal,
        service: serviceVal,
        notes: notesVal,
        salonId: currentBookingSalon.id,
        salonName: currentBookingSalon.name
      };

      const total = BOOKING_ADVANCE + PLATFORM_FEE;
      if (bookingPaidAmount) {
        bookingPaidAmount.textContent = `Rs. ${total.toLocaleString()}`;
      }

      if (bookingStep1) bookingStep1.style.display = 'none';
      if (bookingStep2) bookingStep2.style.display = 'block';
    });
  }

  if (bookingBackBtn) {
    bookingBackBtn.addEventListener('click', function() {
      if (bookingStep2) bookingStep2.style.display = 'none';
      if (bookingStep1) bookingStep1.style.display = 'block';
    });
  }

  if (bookingDropzone) {
    bookingDropzone.addEventListener('click', function(e) {
      if (e.target.closest('.claim-preview-remove')) return;
      if (bookingFileInput) bookingFileInput.click();
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      bookingDropzone.addEventListener(eventName, function(e) {
        e.preventDefault();
        e.stopPropagation();
        bookingDropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      bookingDropzone.addEventListener(eventName, function(e) {
        e.preventDefault();
        e.stopPropagation();
        bookingDropzone.classList.remove('dragover');
      });
    });

    bookingDropzone.addEventListener('drop', function(e) {
      const files = e.dataTransfer?.files;
      if (files && files.length > 0) handleBookingFile(files[0]);
    });
  }

  if (bookingFileInput) {
    bookingFileInput.addEventListener('change', function() {
      if (this.files && this.files.length > 0) handleBookingFile(this.files[0]);
    });
  }

  function handleBookingFile(file) {
    if (!file.type.startsWith('image/')) {
      window.showToast?.('❌ Please upload an image file (JPG / PNG)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      window.showToast?.('❌ File size must be less than 5 MB');
      return;
    }

    uploadedBookingFile = file;

    const reader = new FileReader();
    reader.onload = function(ev) {
      if (bookingPreviewImg) bookingPreviewImg.src = ev.target.result;
      if (bookingPreview) bookingPreview.style.display = 'flex';
      if (bookingDropzoneContent) bookingDropzoneContent.style.display = 'none';
      if (bookingConfirmBtn) bookingConfirmBtn.disabled = false;
    };
    reader.readAsDataURL(file);
  }

  if (bookingPreviewRemove) {
    bookingPreviewRemove.addEventListener('click', function(e) {
      e.stopPropagation();
      uploadedBookingFile = null;
      if (bookingPreviewImg) bookingPreviewImg.src = '';
      if (bookingPreview) bookingPreview.style.display = 'none';
      if (bookingDropzoneContent) bookingDropzoneContent.style.display = 'block';
      if (bookingFileInput) bookingFileInput.value = '';
      if (bookingConfirmBtn) bookingConfirmBtn.disabled = true;
    });
  }

  if (bookingConfirmBtn) {
    bookingConfirmBtn.addEventListener('click', function() {
      if (!uploadedBookingFile) {
        window.showToast?.('⚠️ Please upload a screenshot first');
        return;
      }

      const bookingRecord = {
        id: Date.now(),
        ...currentBookingFormData,
        advancePaid: BOOKING_ADVANCE + PLATFORM_FEE,
        status: 'pending',
        createdAt: Date.now()
      };

      try {
        const existing = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]');
        existing.push(bookingRecord);
        localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(existing));
      } catch (err) {}

      if (bookingStep2) bookingStep2.style.display = 'none';
      if (bookingSuccessState) bookingSuccessState.style.display = 'block';

      const salonName = currentBookingFormData.salonName;

      setTimeout(() => {
        const confirmedNotif = {
          id: Date.now() + Math.random(),
          icon: 'fa-calendar-check',
          text: `✅ Your booking at ${salonName} is CONFIRMED.`,
          time: 'Just now',
          unread: true,
          type: 'booking-confirmed',
          salonName,
          bookingDate: currentBookingFormData.date,
          createdAt: Date.now()
        };

        try {
          const stored = JSON.parse(localStorage.getItem(NOTIF_STORAGE_KEY) || '[]');
          stored.unshift(confirmedNotif);
          localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(stored));
        } catch (err) {}

        notificationsData.unshift(confirmedNotif);
        renderNotifications();

        window.showToast?.(`✅ Your booking at ${salonName} is CONFIRMED!`);
      }, 10000);

      setTimeout(() => closeBookingModal(), 5000);
    });
  }

  // =============================================================
  // 14. FAVORITES SYSTEM
  // =============================================================

  function getFavorites() {
    try {
      const raw = localStorage.getItem(FAV_STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (err) { return []; }
  }

  function saveFavorites(favs) {
    try { localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favs)); } catch (err) {}
  }

  function isFavorite(type, id) {
    return getFavorites().some(f => f.type === type && f.id === id);
  }

  function toggleFavoriteItem(type, id) {
    const favs = getFavorites();
    const index = favs.findIndex(f => f.type === type && f.id === id);

    if (index >= 0) {
      favs.splice(index, 1);
      saveFavorites(favs);
      window.showToast?.('Removed from favorites');
      return false;
    } else {
      let item = null;
      let name = '';
      let subtext = '';

      if (type === 'salon') {
        item = salonsData.find(s => s.id === id);
        if (item) { name = item.name; subtext = item.location; }
      }

      if (!item) return false;

      favs.push({
        type,
        id,
        name,
        subtext,
        addedAt: Date.now()
      });
      saveFavorites(favs);
      window.showToast?.('Added to favorites ❤️');
      return true;
    }
  }

  function updateFavHearts() {
    document.querySelectorAll('[data-fav-type][data-fav-id]').forEach(btn => {
      const type = btn.dataset.favType;
      const id = parseInt(btn.dataset.favId);
      const fav = isFavorite(type, id);

      if (fav) {
        btn.textContent = '♥';
        btn.classList.add('liked');
      } else {
        btn.textContent = '♡';
        btn.classList.remove('liked');
      }
    });
    updateFavBadge();
  }

  function updateFavBadge() {
    const count = getFavorites().length;
    const badge = document.getElementById('favBadge');
    const badgeMobile = document.getElementById('favBadgeMobile');

    if (badge) {
      if (count > 0) { badge.textContent = count; badge.style.display = 'flex'; }
      else { badge.style.display = 'none'; }
    }
    if (badgeMobile) {
      if (count > 0) { badgeMobile.textContent = count; badgeMobile.style.display = 'flex'; }
      else { badgeMobile.style.display = 'none'; }
    }
  }

  function renderFavoritesList() {
    const favs = getFavorites();

    const buildHTML = () => {
      if (favs.length === 0) {
        return `<li class="fav-empty"><i class="fa-regular fa-heart"></i><p>No favorites yet</p></li>`;
      }

      return favs.map(fav => {
        const icon = fav.type === 'service' ? 'fa-scissors' : (fav.type === 'offer' ? 'fa-gift' : 'fa-store');
        return `
          <li data-fav-click-type="${fav.type}" data-fav-click-id="${fav.id}">
            <div class="fav-icon"><i class="fas ${icon}"></i></div>
            <div class="fav-content">
              <div class="fav-text">${fav.name || 'Item'}</div>
              <div class="fav-subtext">${fav.type} • ${fav.subtext || ''}</div>
            </div>
          </li>
        `;
      }).join('');
    };

    const list = document.getElementById('favList');
    const overlayList = document.getElementById('favOverlayList');
    if (list) list.innerHTML = buildHTML();
    if (overlayList) overlayList.innerHTML = buildHTML();
  }

  function handleFavoriteClick(type, id) {
    if (type === 'salon') {
      const salon = salonsData.find(s => s.id === id);
      if (salon) {
        window.location.href = `profile.html?id=${id}`;
      } else {
        window.showToast?.('Salon not found');
      }
    } else if (type === 'service') {
      window.location.href = `profile.html?id=${id}`;
    } else if (type === 'offer') {
      window.showToast?.('Open the Offers page to view this offer');
    }
  }

  const favBtn = document.getElementById('favBtn');
  const favDropdown = document.getElementById('favDropdown');

  if (favBtn && favDropdown) {
    favBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      renderFavoritesList();
      document.querySelectorAll('.notif-dropdown.show').forEach(d => d.classList.remove('show'));
      favDropdown.classList.toggle('show');
    });
  }

  const favBtnMobile = document.getElementById('favBtnMobile');
  const favOverlay = document.getElementById('favOverlay');
  const favOverlayClose = document.getElementById('favOverlayClose');

  if (favBtnMobile && favOverlay) {
    favBtnMobile.addEventListener('click', function(e) {
      e.stopPropagation();
      renderFavoritesList();
      favOverlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  }

  if (favOverlayClose) {
    favOverlayClose.addEventListener('click', function() {
      favOverlay.style.display = 'none';
      document.body.style.overflow = '';
    });
  }

  document.addEventListener('click', function(e) {
    if (!e.target.closest('.fav-wrapper')) {
      document.querySelectorAll('.fav-dropdown.show').forEach(d => d.classList.remove('show'));
    }
  });

  document.addEventListener('click', function(e) {
    const favItem = e.target.closest('[data-fav-click-type]');
    if (favItem) {
      const type = favItem.dataset.favClickType;
      const id = parseInt(favItem.dataset.favClickId);
      handleFavoriteClick(type, id);
    }
  });

  document.addEventListener('click', function(e) {
    const favHeart = e.target.closest('[data-fav-type][data-fav-id]');
    if (favHeart) {
      e.stopPropagation();
      toggleFavoriteItem(favHeart.dataset.favType, parseInt(favHeart.dataset.favId));
      updateFavHearts();
      renderFavoritesList();
      return;
    }
  });

  // =============================================================
  // 15. NOTIFICATIONS SYSTEM
  // =============================================================

  function loadStoredNotifications() {
    try {
      const raw = localStorage.getItem(NOTIF_STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (err) { return []; }
  }

  function saveStoredNotifications(list) {
    try { localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(list)); } catch (err) {}
  }

  const defaultNotifications = [
    {
      id: 1,
      icon: 'fa-calendar-check',
      text: '🎉 Your booking at Zoya Salon is confirmed',
      time: '2 hours ago',
      unread: true,
      type: 'default'
    },
    {
      id: 2,
      icon: 'fa-gift',
      text: '💰 Claim offer "BRIDE20" — verification pending',
      time: '5 hours ago',
      unread: true,
      type: 'default'
    }
  ];

  let notificationsData = [...defaultNotifications, ...loadStoredNotifications()];

  function generateOfferExpiryNotifications() {
    saveStoredNotifications(notificationsData.filter(n => n.type !== 'default'));
  }

  function generateBookingCountdownNotifications() {
    let bookings = [];
    try { bookings = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]'); } catch (err) {}

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    bookings.forEach(b => {
      if (!b.date) return;
      const bDate = new Date(b.date + 'T00:00:00');
      bDate.setHours(0, 0, 0, 0);
      const daysLeft = Math.round((bDate - today) / 86400000);

      if (daysLeft >= 1 && daysLeft <= 7) {
        const id = `booking-${b.id}-${daysLeft}`;
        if (!notificationsData.find(n => n.id === id)) {
          notificationsData.push({
            id, icon: 'fa-calendar-day',
            text: `📅 Be ready — ${daysLeft} day${daysLeft > 1 ? 's' : ''} left in your booking at ${b.salonName}`,
            time: 'Today', unread: true, type: 'booking-countdown',
            bookingId: b.id, daysLeft, createdAt: Date.now()
          });
        }
      }
    });

    saveStoredNotifications(notificationsData.filter(n => n.type !== 'default'));
  }

  function cleanupStaleNotifications() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    notificationsData = notificationsData.filter(n => {
      if (n.type === 'booking-countdown') {
        let bookings = [];
        try { bookings = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]'); } catch (err) {}
        const booking = bookings.find(b => b.id === n.bookingId);
        if (!booking || !booking.date) return false;
        const bDate = new Date(booking.date + 'T00:00:00');
        bDate.setHours(0, 0, 0, 0);
        return Math.round((bDate - today) / 86400000) >= 1;
      }
      return true;
    });

    saveStoredNotifications(notificationsData.filter(n => n.type !== 'default'));
  }

  function renderNotifications() {
    const unreadCount = notificationsData.filter(n => n.unread).length;

    const badge = document.getElementById('notifBadge');
    const badgeMobile = document.getElementById('notifBadgeMobile');

    if (badge) {
      if (unreadCount > 0) { badge.textContent = unreadCount; badge.classList.remove('hidden'); }
      else { badge.classList.add('hidden'); }
    }
    if (badgeMobile) {
      if (unreadCount > 0) { badgeMobile.textContent = unreadCount; badgeMobile.classList.remove('hidden'); }
      else { badgeMobile.classList.add('hidden'); }
    }

    const listHTML = notificationsData.length === 0
      ? '<li class="notif-empty">No notifications</li>'
      : notificationsData.map(n => `
          <li class="${n.unread ? 'unread' : ''}" data-notif-id="${n.id}">
            <div class="notif-icon"><i class="fas ${n.icon}"></i></div>
            <div class="notif-content">
              <div class="notif-text">${n.text}</div>
              <div class="notif-time">${n.time}</div>
            </div>
          </li>
        `).join('');

    const list = document.getElementById('notifList');
    const listMobile = document.getElementById('notifListMobile');
    if (list) list.innerHTML = listHTML;
    if (listMobile) listMobile.innerHTML = listHTML;
  }

  function setupNotificationBell(btnId, dropdownId) {
    const btn = document.getElementById(btnId);
    const dropdown = document.getElementById(dropdownId);
    if (!btn || !dropdown) return;

    btn.addEventListener('click', function(e) {
      e.stopPropagation();

      const hasNotifications = notificationsData.length > 0;

      if (!hasNotifications) {
        window.showToast?.('🔔 No new notifications');
        return;
      }

      document.querySelectorAll('.fav-dropdown.show').forEach(d => d.classList.remove('show'));
      document.querySelectorAll('.notif-dropdown.show').forEach(d => {
        if (d !== dropdown) d.classList.remove('show');
      });

      dropdown.classList.toggle('show');

      if (dropdown.classList.contains('show')) {
        setTimeout(() => {
          notificationsData.forEach(n => n.unread = false);
          renderNotifications();
        }, 800);
      }
    });
  }

  setupNotificationBell('notifBtn', 'notifDropdown');
  setupNotificationBell('notifBtnMobile', 'notifDropdownMobile');

  document.addEventListener('click', function(e) {
    if (!e.target.closest('.notif-wrapper')) {
      document.querySelectorAll('.notif-dropdown.show').forEach(d => d.classList.remove('show'));
    }
  });

  // =============================================================
  // 16. INITIAL RENDER
  // =============================================================

  generateOfferExpiryNotifications();
  generateBookingCountdownNotifications();
  cleanupStaleNotifications();

  renderSalons();
  renderNotifications();
  renderFavoritesList();
  updateFavBadge();

  // =============================================================
  // 17. KEYBOARD SHORTCUTS
  // =============================================================

  document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'f') {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
  });

})();