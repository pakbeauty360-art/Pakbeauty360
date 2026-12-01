/* ============================================================
   INDEX.JS — Home Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 0. MASTER SERVICES LIST + BOOKING CONFIG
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

  const BOOKING_ADVANCE = 500;
  const PLATFORM_FEE = 199;

  // =============================================================
  // 1. HERO IMAGE SLIDER
  // =============================================================

  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');
  let currentSlide = 0;
  let slideInterval;

  if (dotsContainer) {
    slides.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = 'dot' + (index === 0 ? ' active' : '');
      dot.dataset.index = index;
      dot.addEventListener('click', function() {
        goToSlide(parseInt(this.dataset.index));
      });
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    document.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  }

  function startSlider() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 3000);
  }

  function stopSlider() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  if (slides.length > 0) {
    startSlider();
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mouseenter', stopSlider);
      hero.addEventListener('mouseleave', startSlider);
    }
  }

  // =============================================================
  // 2. POPULAR SALONS DATA
  // =============================================================

  const popularSalonsData = [
    {
      id: 1,
      name: 'Zoya Salon',
      location: 'Gulberg, Lahore',
      rating: 4.7,
      reviews: 320,
      tags: ['Bridal', 'Hair', 'Makeup'],
      price: 'Rs. 2,000 - 35,000',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
      featured: true,
      bookings: '1.2k',
      phone: '0321-1234567',
      distance: 2.1,
      description: '',
      lat: null,
      lng: null,
      servicesOffered: [
        { id: 'hair-cut',      name: 'Hair Cut',      price: '', duration: '' },
        { id: 'hair-styles',   name: 'Hair Styles',   price: '', duration: '' },
        { id: 'hair-blowdry',  name: 'Hair Blowdry',  price: '', duration: '' },
        { id: 'hair-dye',      name: 'Hair Dye',      price: '', duration: '' },
        { id: 'facial',        name: 'Facial',        price: '', duration: '' },
        { id: 'threading',     name: 'Threading',     price: '', duration: '' },
        { id: 'manicure',      name: 'Manicure',      price: '', duration: '' },
        { id: 'pedicure',      name: 'Pedicure',      price: '', duration: '' },
        { id: 'waxing',        name: 'Waxing',        price: '', duration: '' },
        { id: 'party-makeup',  name: 'Party Makeup',  price: '', duration: '' }
      ]
    },
    {
      id: 2,
      name: "Nabiah's Salon",
      location: 'DHA, Lahore',
      rating: 4.6,
      reviews: 280,
      tags: ['Hair', 'Nails', 'Facial'],
      price: 'Rs. 1,500 - 25,000',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
      featured: false,
      bookings: '980',
      phone: '0321-2345678',
      distance: 1.8,
      description: '',
      lat: null,
      lng: null,
      servicesOffered: [
        { id: 'hair-cut',         name: 'Hair Cut',         price: '', duration: '' },
        { id: 'hair-treatment',   name: 'Hair Treatment',   price: '', duration: '' },
        { id: 'hair-dye',         name: 'Hair Dye',         price: '', duration: '' },
        { id: 'hair-keratin',     name: 'Hair Keratin',     price: '', duration: '' },
        { id: 'facial',           name: 'Facial',           price: '', duration: '' },
        { id: 'threading',        name: 'Threading',        price: '', duration: '' },
        { id: 'manicure',         name: 'Manicure',         price: '', duration: '' },
        { id: 'pedicure',         name: 'Pedicure',         price: '', duration: '' },
        { id: 'waxing',           name: 'Waxing',           price: '', duration: '' },
        { id: 'body-massage',     name: 'Body Massage',     price: '', duration: '' }
      ]
    },
    {
      id: 3,
      name: 'The Glam Studio',
      location: 'Johar Town, Lahore',
      rating: 4.8,
      reviews: 410,
      tags: ['Hair', 'Makeup', 'Nails'],
      price: 'Rs. 2,000 - 30,000',
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80',
      featured: false,
      bookings: '1.5k',
      phone: '0321-3456789',
      distance: 3.2,
      description: '',
      lat: null,
      lng: null,
      servicesOffered: [
        { id: 'hair-cut',       name: 'Hair Cut',       price: '', duration: '' },
        { id: 'hair-styles',    name: 'Hair Styles',    price: '', duration: '' },
        { id: 'hair-blowdry',   name: 'Hair Blowdry',   price: '', duration: '' },
        { id: 'hair-ironing',   name: 'Hair Ironing',   price: '', duration: '' },
        { id: 'hair-dye',       name: 'Hair Dye',       price: '', duration: '' },
        { id: 'party-makeup',   name: 'Party Makeup',   price: '', duration: '' },
        { id: 'bridal-makeup',  name: 'Bridal Makeup',  price: '', duration: '' },
        { id: 'facial',         name: 'Facial',         price: '', duration: '' },
        { id: 'hair-extension', name: 'Hair Extension', price: '', duration: '' }
      ]
    },
    {
      id: 4,
      name: 'Sabs Salons',
      location: 'Model Town, Lahore',
      rating: 4.5,
      reviews: 260,
      tags: ['Bridal', 'Makeup', 'Hair'],
      price: 'Rs. 3,000 - 45,000',
      image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80',
      featured: false,
      bookings: '850',
      phone: '0321-4567890',
      distance: 4.5,
      description: '',
      lat: null,
      lng: null,
      servicesOffered: [
        { id: 'bridal-makeup',  name: 'Bridal Makeup',  price: '', duration: '' },
        { id: 'party-makeup',   name: 'Party Makeup',   price: '', duration: '' },
        { id: 'facial',         name: 'Facial',         price: '', duration: '' },
        { id: 'threading',      name: 'Threading',      price: '', duration: '' },
        { id: 'waxing',         name: 'Waxing',         price: '', duration: '' },
        { id: 'hair-styles',    name: 'Hair Styles',    price: '', duration: '' },
        { id: 'manicure',       name: 'Manicure',       price: '', duration: '' },
        { id: 'body-polisher',  name: 'Body Polisher',  price: '', duration: '' },
        { id: 'hair-cut',       name: 'Hair Cut',       price: '', duration: '' }
      ]
    }
  ];

  // =============================================================
  // 3. SERVICES DATA
  // =============================================================

  const servicesData = [
    { id: 1, masterServiceId: 'hair-cut',      name: 'Hair Cut & Style',    salonName: 'Zoya Salon',       salonId: 1, category: 'hair',     location: 'Gulberg, Lahore',     rating: 4.7, reviews: 320, tags: ['Hair', 'Styling', 'Blow Dry'],   price: 'From Rs. 800',   priceRange: 'Rs. 800 - 2,500',    duration: '45 min',  bookings: '450', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=500&q=80', popular: true,  phone: '0321-1234567' },
    { id: 2, masterServiceId: 'bridal-makeup', name: 'Bridal Makeup',       salonName: 'The Glam Studio',  salonId: 3, category: 'bridal',   location: 'Johar Town, Lahore',  rating: 4.8, reviews: 410, tags: ['Bridal', 'Makeup', 'Airbrush'],  price: 'From Rs. 800',   priceRange: 'Rs. 25,000 - 60,000', duration: '120 min', bookings: '720', image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=500&q=80', popular: true,  phone: '0321-4567890' },
    { id: 3, masterServiceId: 'manicure',      name: 'Manicure & Pedicure', salonName: "Nabiah's Salon",   salonId: 2, category: 'nails',    location: 'DHA, Lahore',         rating: 4.6, reviews: 280, tags: ['Nails', 'Manicure', 'Pedicure'], price: 'From Rs. 1,200', priceRange: 'Rs. 1,200 - 3,000',  duration: '40 min',  bookings: '380', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=500&q=80', popular: false, phone: '0321-2345678' },
    { id: 4, masterServiceId: 'facial',        name: 'Facial',              salonName: 'Sabs Salons',      salonId: 4, category: 'skincare', location: 'Model Town, Lahore',  rating: 4.5, reviews: 260, tags: ['Facial', 'Skin Care', 'Glow'],   price: 'From Rs. 1,200', priceRange: 'Rs. 1,200 - 4,500',  duration: '50 min',  bookings: '290', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80', popular: false, phone: '0321-4567890' },
    { id: 5, masterServiceId: 'body-massage',  name: 'Massage',             salonName: 'Zoya Salon',       salonId: 1, category: 'massage',  location: 'Gulberg, Lahore',     rating: 4.7, reviews: 320, tags: ['Massage', 'Spa', 'Relax'],       price: 'From Rs. 1,600', priceRange: 'Rs. 1,600 - 5,000',  duration: '60 min',  bookings: '340', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80', popular: false, phone: '0321-1234567' }
  ];

  // =============================================================
  // 4. OFFERS DATA
  // =============================================================

  const offersData = [
    { id: 1, title: 'Bridal Packages', serviceName: 'Bridal Makeup', discount: '20% OFF', description: 'Book your bridal look & get 20% off on complete bridal package.', code: 'BRIDE20', expires: '2026-09-30', expiryTime: '30 Sep 2026, 11:59 PM', salonName: 'Zoya Salon', salonId: 1, location: 'Gulberg, Lahore', originalPrice: 'Rs. 35,000', discountedPrice: 'Rs. 28,000', advancePayment: 2000, phone: '0321-1234567', image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=400&q=80' },
    { id: 2, title: 'Hair Treatments', serviceName: 'Hair Color & Treatment', discount: '15% OFF', description: 'Get 15% off on all hair color and treatment services.', code: 'HAIR15', expires: '2026-10-15', expiryTime: '15 Oct 2026, 11:59 PM', salonName: "Nabiah's Salon", salonId: 2, location: 'DHA, Lahore', originalPrice: 'Rs. 12,000', discountedPrice: 'Rs. 10,200', advancePayment: 1000, phone: '0321-2345678', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80' },
    { id: 3, title: 'Weekend Offer', serviceName: 'Full Body Spa & Massage', discount: '25% OFF', description: 'Enjoy 25% off on all spa and massage services this weekend.', code: 'WEEKEND25', expires: '2026-08-31', expiryTime: '31 Aug 2026, 11:59 PM', salonName: 'The Glam Studio', salonId: 3, location: 'Johar Town, Lahore', originalPrice: 'Rs. 8,000', discountedPrice: 'Rs. 6,000', advancePayment: 800, phone: '0321-3456789', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80' }
  ];

  // =============================================================
  // 4b. POPULAR PACKAGES DATA
  // =============================================================

  const packagesData = [
    {
      id: 1, name: 'Bridal Package', description: 'Makeup + Hair + Facial', price: 'From PKR 15,000',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=500&q=80',
      salonId: null, salonName: '', location: '', originalPrice: '', discountedPrice: '',
      discount: '', advancePayment: 0, expires: '', code: ''
    },
    {
      id: 2, name: 'Self-Care Package', description: 'Facial + Manicure + Pedicure', price: 'From PKR 7,500',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80',
      salonId: null, salonName: '', location: '', originalPrice: '', discountedPrice: '',
      discount: '', advancePayment: 0, expires: '', code: ''
    },
    {
      id: 3, name: 'Hair Transformation', description: 'Cut + Color + Treatment', price: 'From PKR 10,000',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80',
      salonId: null, salonName: '', location: '', originalPrice: '', discountedPrice: '',
      discount: '', advancePayment: 0, expires: '', code: ''
    }
  ];

  // =============================================================
  // 4c. TESTIMONIALS DATA
  // =============================================================

  const testimonialsData = [
    { id: 1, name: 'Ayesha Khan', initial: 'A', rating: 5, text: 'I loved the services and how easy it was to find a great offer on facial. Highly recommended!' },
    { id: 2, name: 'Sana Raza', initial: 'S', rating: 5, text: 'The salon was professional and the staff was so friendly.' },
    { id: 3, name: 'Zara Ahmed', initial: 'Z', rating: 5, text: 'Found the perfect beauty booking so simple. I love the exclusive offers.' }
  ];

  // =============================================================
  // 4d. DOUBLE DEALS DATA
  // =============================================================

  const doubleDealsData = [];

  // =============================================================
  // 4e. SHARED SERVICES DROPDOWN BUILDER
  // =============================================================

  function buildServicesDropdownHTML(salonId, services, opts) {
    opts = opts || {};
    const excludeId = opts.excludeServiceId || null;

    const list = Array.isArray(services) ? services.filter(s => {
      if (excludeId && s.id === excludeId) return false;
      return true;
    }) : [];

    if (list.length === 0) return '';

    const rows = list.map(svc => {
      const priceTxt = svc.price ? svc.price : '—';
      const durTxt = svc.duration ? svc.duration : '';
      return `
        <li class="services-dd__item"
            data-book-salon="${salonId}"
            data-book-service="${svc.id}"
            role="button"
            tabindex="0">
          <span class="services-dd__item-name">${svc.name}</span>
          <span class="services-dd__item-price">${priceTxt}</span>
          ${durTxt ? `<span class="services-dd__item-duration"><i class="fa-regular fa-clock"></i> ${durTxt}</span>` : ''}
        </li>
      `;
    }).join('');

    return `
      <div class="services-dd" data-services-dd>
        <button type="button" class="services-dd__toggle" data-services-dd-toggle aria-expanded="false">
          <span class="services-dd__toggle-label">
            <i class="fas fa-scissors"></i> Services
          </span>
          <i class="fas fa-chevron-down services-dd__caret"></i>
        </button>
        <div class="services-dd__panel">
          <ul class="services-dd__list">
            ${rows}
          </ul>
        </div>
      </div>
    `;
  }

  document.addEventListener('click', function(e) {
    const toggle = e.target.closest('[data-services-dd-toggle]');
    if (toggle) {
      e.preventDefault();
      e.stopPropagation();
      const wrapper = toggle.closest('[data-services-dd]');
      if (!wrapper) return;
      const isOpen = wrapper.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      return;
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('.services-dd__item[data-book-service]');
    if (!row) return;
    e.preventDefault();
    const salonId = parseInt(row.dataset.bookSalon, 10);
    const serviceIdRaw = row.dataset.bookService;
    if (isNaN(salonId)) return;
    openBookingModal(salonId, serviceIdRaw);
  });

  // =============================================================
  // 5. RENDER POPULAR SALONS
  // =============================================================

  const popularSalonGrid = document.getElementById('popularSalonGrid');

  function renderPopularSalons() {
    if (!popularSalonGrid) return;

    popularSalonGrid.innerHTML = popularSalonsData.map(salon => `
      <div class="salon-card" data-id="${salon.id}">
        <div class="salon-img" style="background-image: url('${salon.image}')">
          <button class="heart" data-fav-type="salon" data-fav-id="${salon.id}" aria-label="Save salon">♡</button>
          <button class="share-btn" data-share="${salon.id}" aria-label="Share salon">
            <i class="fas fa-share-nodes"></i>
          </button>
          ${salon.featured ? '<span class="badge featured">⭐ Featured</span>' : ''}
        </div>
        <div class="salon-info">
          <h3>${salon.name}</h3>
          <div class="location">
            <i class="fas fa-location-dot"></i>
            ${salon.location}
          </div>
          <div class="rating"><b>★</b> ${salon.rating} (${salon.reviews})</div>

          ${salon.description ? `<p class="salon-description">${salon.description}</p>` : ''}

          <div class="salon-price">Starting from <strong>${salon.price}</strong></div>

          <div class="tags">${salon.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
          <div class="card-bottom">
            <span class="price">${salon.bookings} Bookings</span>
          </div>

          ${buildServicesDropdownHTML(salon.id, salon.servicesOffered)}

          <div class="salon-actions">
            <button class="action-btn view-salon-btn" data-profile="${salon.id}">
              <i class="fas fa-store"></i> View Salon
            </button>
            <button class="action-btn book-salon-btn" data-book-salon="${salon.id}">
              <i class="fas fa-calendar-plus"></i> Book Online
            </button>
          </div>
        </div>
      </div>
    `).join('');

    updateFavHearts();
  }

  // =============================================================
  // 6. NEARBY SALONS
  // =============================================================

  const nearbySalonsGrid = document.getElementById('nearbySalonsGrid');
  const nearbyLocationNotice = document.getElementById('nearbyLocationNotice');
  const nearbyNoticeTitle = document.getElementById('nearbyNoticeTitle');
  const nearbyNoticeSubtext = document.getElementById('nearbyNoticeSubtext');
  const nearbyShareBtn = document.getElementById('nearbyShareBtn');

  const NEARBY_LIMIT = 4;

  function haversineDistanceKm(lat1, lng1, lat2, lng2) {
    const toRad = v => v * Math.PI / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function salonsHaveCoordinates() {
    return popularSalonsData.some(s => typeof s.lat === 'number' && typeof s.lng === 'number');
  }

  function showNearbyNotice(title, subtext, showShareBtn) {
    if (!nearbyLocationNotice) return;
    nearbyLocationNotice.style.display = 'block';
    if (nearbyNoticeTitle) nearbyNoticeTitle.textContent = title;
    if (nearbyNoticeSubtext) nearbyNoticeSubtext.textContent = subtext;
    if (nearbyShareBtn) nearbyShareBtn.style.display = showShareBtn ? 'inline-flex' : 'none';
  }

  function hideNearbyNotice() {
    if (nearbyLocationNotice) nearbyLocationNotice.style.display = 'none';
  }

  function renderNearbyEmpty(message) {
    if (!nearbySalonsGrid) return;
    nearbySalonsGrid.innerHTML = `
      <div class="nearby-empty">
        <i class="fas fa-location-dot"></i>
        <p>${message}</p>
      </div>
    `;
  }

  function renderNearbySalonsWithDistances(userLat, userLng) {
    if (!nearbySalonsGrid) return;

    const valid = popularSalonsData
      .filter(s => typeof s.lat === 'number' && typeof s.lng === 'number')
      .map(s => ({
        ...s,
        computedDistance: haversineDistanceKm(userLat, userLng, s.lat, s.lng)
      }))
      .sort((a, b) => a.computedDistance - b.computedDistance)
      .slice(0, NEARBY_LIMIT);

    if (valid.length === 0) {
      showNearbyNotice(
        'Nearby distance calculation unavailable',
        'Salon location coordinates have not been added yet. Please check back later.',
        false
      );
      renderNearbyEmpty('Distance calculation is unavailable until salon location coordinates are provided.');
      return;
    }

    hideNearbyNotice();

    nearbySalonsGrid.innerHTML = valid.map(salon => `
      <div class="nearby-salon-card" data-id="${salon.id}">
        <div class="nearby-salon-img" style="background-image: url('${salon.image}')">
          <button class="heart" data-fav-type="salon" data-fav-id="${salon.id}" aria-label="Save salon">♡</button>
          ${salon.featured ? '<span class="badge featured">⭐ Featured</span>' : ''}
        </div>
        <div class="nearby-salon-info">
          <h3>${salon.name}</h3>
          <div class="location">
            <i class="fas fa-location-dot"></i>
            ${salon.location}
          </div>
          <div class="nearby-salon-meta">
            <span class="rating"><b>★</b> ${salon.rating} (${salon.reviews})</span>
            <span class="distance"><i class="fas fa-route"></i> ${salon.computedDistance.toFixed(1)} km</span>
          </div>

          ${buildServicesDropdownHTML(salon.id, salon.servicesOffered)}

          <div class="nearby-salon-actions">
            <button class="action-btn view-salon-btn" data-profile="${salon.id}">
              <i class="fas fa-store"></i> View Salon
            </button>
            <button class="action-btn book-salon-btn" data-book-salon="${salon.id}">
              <i class="fas fa-calendar-plus"></i> Book Now
            </button>
          </div>
        </div>
      </div>
    `).join('');

    updateFavHearts();
  }

  function requestUserLocation() {
    if (!navigator.geolocation) {
      showNearbyNotice(
        'Geolocation not supported',
        'Your browser does not support location services.',
        false
      );
      renderNearbyEmpty('Geolocation is not supported by this browser.');
      return;
    }

    if (!salonsHaveCoordinates()) {
      showNearbyNotice(
        'Nearby distance calculation unavailable',
        'Salon location coordinates have not been added yet.',
        false
      );
      renderNearbyEmpty('Distance calculation is unavailable until salon location coordinates are provided.');
      return;
    }

    showNearbyNotice(
      'Getting your location…',
      'Please allow location access to find nearby salons.',
      false
    );

    navigator.geolocation.getCurrentPosition(
      function(position) {
        const { latitude, longitude } = position.coords;
        renderNearbySalonsWithDistances(latitude, longitude);
      },
      function() {
        showNearbyNotice(
          'Share Your Location to Find Nearby Salons',
          "We couldn't access your location. Tap the button to try again.",
          true
        );
        renderNearbyEmpty('Location permission was denied. Share your location to see nearby salons.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  if (nearbyShareBtn) {
    nearbyShareBtn.addEventListener('click', function() {
      requestUserLocation();
    });
  }

  document.addEventListener('DOMContentLoaded', function() {
    requestUserLocation();
  });

  // =============================================================
  // 7. AFFORDABLE SALONS
  // =============================================================

  const salonsNearYouGrid = document.getElementById('salonsNearYouGrid');

  function getLowestServicePriceNum(salon) {
    if (!Array.isArray(salon.servicesOffered)) return null;
    let lowest = null;

    salon.servicesOffered.forEach(svc => {
      if (!svc.price) return;
      const match = String(svc.price).replace(/,/g, '').match(/\d+/);
      if (!match) return;
      const n = parseInt(match[0], 10);
      if (!isNaN(n)) {
        if (lowest === null || n < lowest) lowest = n;
      }
    });

    return lowest;
  }

  function renderSalonsNearYou() {
    if (!salonsNearYouGrid) return;

    salonsNearYouGrid.innerHTML = popularSalonsData.map(salon => {
      const lowest = getLowestServicePriceNum(salon);
      const priceTxt = lowest !== null
        ? `Starting from Rs. ${lowest.toLocaleString()}`
        : 'Price on request';

      return `
        <div class="mini-salon-card" data-id="${salon.id}">
          <div class="mini-salon-img" style="background-image: url('${salon.image}')"></div>
          <div class="mini-salon-info">
            <h4>${salon.name}</h4>
            <div class="mini-salon-meta">
              <span class="rating"><b>★</b> ${salon.rating}</span>
            </div>
            <div class="mini-salon-price">${priceTxt}</div>

            ${buildServicesDropdownHTML(salon.id, salon.servicesOffered)}

            <div class="mini-salon-actions">
              <button class="action-btn view-salon-btn" data-profile="${salon.id}">
                <i class="fas fa-store"></i> View Salon
              </button>
              <button class="action-btn book-salon-btn" data-book-salon="${salon.id}">
                <i class="fas fa-calendar-plus"></i> Book Online
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =============================================================
  // 8. TOP RATED SALONS
  // =============================================================

  const featuredSalonsGrid = document.getElementById('featuredSalonsGrid');

  function renderFeaturedSalons() {
    if (!featuredSalonsGrid) return;

    featuredSalonsGrid.innerHTML = popularSalonsData.map(salon => `
      <div class="mini-salon-card" data-id="${salon.id}">
        <div class="mini-salon-img" style="background-image: url('${salon.image}')">
          ${salon.featured ? '<span class="mini-featured-badge">⭐</span>' : ''}
        </div>
        <div class="mini-salon-info">
          <h4>${salon.name}</h4>
          <div class="mini-salon-meta">
            <span class="rating"><b>★</b> ${salon.rating}</span>
            ${salon.featured ? '<span class="featured-text">Featured</span>' : ''}
          </div>

          ${buildServicesDropdownHTML(salon.id, salon.servicesOffered)}

          <div class="mini-salon-actions">
            <button class="action-btn view-salon-btn" data-profile="${salon.id}">
              <i class="fas fa-store"></i> View Salon
            </button>
            <button class="action-btn book-salon-btn" data-book-salon="${salon.id}">
              <i class="fas fa-calendar-plus"></i> Book Online
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // =============================================================
  // 9. RENDER BEST OFFERS
  // =============================================================

  const offersGrid = document.getElementById('offersGrid');

  function parsePriceToNum(str) {
    if (!str) return 0;
    const m = String(str).replace(/,/g, '').match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  function formatPKR(num) {
    return `Rs. ${num.toLocaleString()}`;
  }

  function buildOfferCardHTML(offer, actionLabel, actionAttr) {
    const origNum = parsePriceToNum(offer.originalPrice);
    const discNum = parsePriceToNum(offer.discountedPrice);
    const saving  = Math.max(0, origNum - discNum);

    return `
      <div class="offer-card-home" data-offer-id="${offer.id}">
        <div class="offer-img-wrapper">
          <span class="offer-badge">${offer.discount}</span>
          <button class="heart-btn" data-fav-type="offer" data-fav-id="${offer.id}" aria-label="Save offer">♡</button>
          <button class="share-btn-sm" data-offer-share="${offer.id}" aria-label="Share offer">
            <i class="fas fa-share-nodes"></i>
          </button>
          <img src="${offer.image}" alt="${offer.title}" loading="lazy" />
        </div>

        <div class="offer-body">
          <div class="offer-service-name">${offer.serviceName}</div>

          <div class="offer-salon-name">
            <i class="fas fa-store"></i> ${offer.salonName}
          </div>

          <div class="offer-location">
            <i class="fas fa-location-dot"></i> ${offer.location}
          </div>

          <div class="offer-price-block">
            <div class="offer-price-row">
              <span class="offer-price-label">Original</span>
              <span class="offer-original-price"><s>${offer.originalPrice}</s></span>
            </div>
            <div class="offer-price-row">
              <span class="offer-price-label">Discounted</span>
              <span class="offer-discounted-price">${offer.discountedPrice}</span>
            </div>
          </div>

          ${saving > 0 ? `
            <div class="offer-save-badge">
              <i class="fas fa-tag"></i> Save ${formatPKR(saving)}
            </div>
          ` : ''}

          <p class="offer-desc">${offer.description}</p>

          <div class="offer-meta-line">
            <span><i class="fas fa-calendar-alt"></i> Expires: ${formatDate(offer.expires)}</span>
          </div>

          <div class="offer-actions">
            <button class="action-btn view-salon-btn" data-profile="${offer.salonId}">
              <i class="fas fa-store"></i> View Salon
            </button>
            <button class="action-btn book-salon-btn" data-book-salon="${offer.salonId}">
              <i class="fas fa-calendar-plus"></i> Book Online
            </button>
          </div>

          <button class="offer-claim-btn" ${actionAttr}="${offer.id}">
            <i class="fas fa-gift"></i> ${actionLabel}
          </button>
        </div>
      </div>
    `;
  }

  function renderOffers() {
    if (!offersGrid) return;
    offersGrid.innerHTML = offersData.map(o =>
      buildOfferCardHTML(o, 'Avail Offer', 'data-claim')
    ).join('');
    updateFavHearts();
  }

  // =============================================================
  // 10. RENDER DOUBLE DEALS
  // =============================================================

  const doubleDealGrid = document.getElementById('doubleDealGrid');
  const doubleDealSection = document.getElementById('doubleDeal');

  function renderDoubleDeals() {
    if (!doubleDealGrid || !doubleDealSection) return;

    if (!Array.isArray(doubleDealsData) || doubleDealsData.length === 0) {
      doubleDealGrid.innerHTML = `
        <div class="double-deal-placeholder">
          <i class="fas fa-gift"></i>
          <p>Double Deals coming soon.</p>
        </div>
      `;
      return;
    }

    doubleDealGrid.innerHTML = doubleDealsData.map(o =>
      buildOfferCardHTML(o, 'Grab Deal', 'data-grab-deal')
    ).join('');
    updateFavHearts();
  }

  // =============================================================
  // 11. RENDER POPULAR PACKAGES
  //     FIX: Avail Package button is now ALWAYS enabled.
  //          The disabled state based on `pkg.code` has been removed.
  // =============================================================

  const packagesGrid = document.getElementById('packagesGrid');

  function renderPackages() {
    if (!packagesGrid) return;

    packagesGrid.innerHTML = packagesData.map(pkg => {
      const hasSalonInfo   = pkg.salonName && pkg.location;
      const hasPricing     = pkg.originalPrice || pkg.discountedPrice;

      const origNum = parsePriceToNum(pkg.originalPrice);
      const discNum = parsePriceToNum(pkg.discountedPrice);
      const saving  = Math.max(0, origNum - discNum);

      return `
        <div class="package-card" data-package-id="${pkg.id}">
          <div class="package-img-wrapper">
            ${pkg.discount ? `<span class="package-discount-badge">${pkg.discount}</span>` : ''}
            <img src="${pkg.image}" alt="${pkg.name}" loading="lazy" />
          </div>

          <div class="package-info">
            <h4>${pkg.name}</h4>

            ${hasSalonInfo ? `
              <div class="package-salon-name">
                <i class="fas fa-store"></i> ${pkg.salonName}
              </div>
              <div class="package-location">
                <i class="fas fa-location-dot"></i> ${pkg.location}
              </div>
            ` : `
              <div class="package-salon-name package-missing">
                <i class="fas fa-store"></i> Salon info coming soon
              </div>
            `}

            <p class="package-desc">${pkg.description}</p>

            ${hasPricing ? `
              <div class="package-price-block">
                <div class="package-price-row">
                  <span>Original</span>
                  <span class="package-original-price"><s>${pkg.originalPrice}</s></span>
                </div>
                <div class="package-price-row">
                  <span>Discounted</span>
                  <span class="package-discounted-price">${pkg.discountedPrice}</span>
                </div>
                ${saving > 0 ? `
                  <div class="package-save-badge">
                    <i class="fas fa-tag"></i> Save ${formatPKR(saving)}
                  </div>
                ` : ''}
              </div>
            ` : `
              <span class="package-price">${pkg.price}</span>
            `}

            ${pkg.expires ? `
              <div class="package-expiry">
                <i class="fas fa-calendar-alt"></i> Expires: ${formatDate(pkg.expires)}
              </div>
            ` : ''}

            <div class="package-actions">
              ${pkg.salonId ? `
                <button class="action-btn view-salon-btn" data-profile="${pkg.salonId}">
                  <i class="fas fa-store"></i> View Salon
                </button>
                <button class="action-btn book-salon-btn" data-book-salon="${pkg.salonId}">
                  <i class="fas fa-calendar-plus"></i> Book Online
                </button>
              ` : ''}
            </div>

            <button class="package-claim-btn" data-claim-package="${pkg.id}">
              <i class="fas fa-gift"></i> Avail Package
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // =============================================================
  // 12. RENDER TESTIMONIALS
  // =============================================================

  const testimonialsGrid = document.getElementById('testimonialsGrid');

  function renderTestimonials() {
    if (!testimonialsGrid) return;

    testimonialsGrid.innerHTML = testimonialsData.map(t => {
      const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
      return `
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="testimonial-avatar">${t.initial}</div>
            <div class="testimonial-name-block">
              <h4>${t.name}</h4>
              <div class="testimonial-stars">${stars}</div>
            </div>
          </div>
          <p class="testimonial-text">${t.text}</p>
        </div>
      `;
    }).join('');
  }

  // =============================================================
  // 13. RENDER SERVICES
  // =============================================================

  const serviceGrid = document.getElementById('serviceGrid');

  function renderServices() {
    if (!serviceGrid) return;

    const filtered = servicesData;

    if (filtered.length === 0) {
      serviceGrid.innerHTML = `
        <div class="no-services" style="grid-column:1/-1;text-align:center;padding:40px 0;color:var(--gray,#666);">
          <i class="fas fa-search" style="font-size:30px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);"></i>
          <p>No services found.</p>
        </div>
      `;
      return;
    }

    serviceGrid.innerHTML = filtered.map(service => renderServiceCard(service)).join('');
    updateFavHearts();
  }

  function renderServiceCard(service) {
    const salon = popularSalonsData.find(s => s.id === service.salonId);

    let extraServicesDropdown = '';
    if (salon && Array.isArray(salon.servicesOffered)) {
      let excludeId = null;
      const masterId = service.masterServiceId || null;
      const matchById = masterId
        ? salon.servicesOffered.find(s => s.id === masterId)
        : null;
      if (matchById) {
        excludeId = matchById.id;
      } else {
        const svcLower = String(service.name || '').toLowerCase();
        const matchByName = salon.servicesOffered.find(s =>
          svcLower.includes(String(s.name).toLowerCase()) ||
          String(s.name).toLowerCase().includes(svcLower)
        );
        if (matchByName) excludeId = matchByName.id;
      }

      extraServicesDropdown = buildServicesDropdownHTML(
        salon.id,
        salon.servicesOffered,
        { excludeServiceId: excludeId }
      );
    }

    const bookServiceId = service.masterServiceId || service.id;

    return `
      <article class="service-card" data-service-id="${service.id}" data-category="${service.category}">
        <div class="service-img-wrapper">
          ${service.popular ? '<span class="popular-badge">🔥 Popular</span>' : ''}
          <button class="heart-btn" data-fav-type="service" data-fav-id="${service.id}" aria-label="Save service">♡</button>
          <button class="share-btn-sm" data-service-share="${service.id}" aria-label="Share service">
            <i class="fas fa-share-nodes"></i>
          </button>
          <img
            src="${service.image}"
            alt="${service.name} at ${service.salonName}"
            class="service-img"
            loading="lazy"
            width="400"
            height="300"
          />
        </div>
        <div class="service-info">
          <span class="name">${service.name}</span>
          <span class="salon-name">${service.salonName}</span>
          <div class="location">
            <i class="fas fa-location-dot"></i>
            ${service.location}
          </div>
          <div class="rating"><b>★</b> ${service.rating} (${service.reviews})</div>
          <div class="service-price">Starting from <strong>${service.priceRange}</strong></div>
          <div class="tags">${service.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
          <div class="service-bottom">
            <span class="price">${service.bookings} Bookings</span>
            <span class="duration"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${service.duration}</span>
          </div>

          ${extraServicesDropdown}

          <div class="service-actions">
            <button class="action-btn view-salon-btn" data-profile="${service.salonId}">
              <i class="fas fa-store"></i> View Salon
            </button>
            <button class="action-btn book-btn" data-book-service="${bookServiceId}" data-book-salon="${service.salonId}">
              <i class="fas fa-calendar-plus"></i> Book Online
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // =============================================================
  // 14. FORMAT DATE HELPER
  // =============================================================

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}, ${parts[0]}`;
  }

  // =============================================================
  // 15. SEARCH AUTOCOMPLETE
  // =============================================================

  const searchInput = document.getElementById('searchInput');
  const autocompleteDropdown = document.getElementById('autocompleteDropdown');
  const searchForm = document.getElementById('searchForm');

  function getSearchSuggestions(query) {
    if (!query || query.trim().length === 0) {
      return getPopularSuggestions();
    }

    const term = query.toLowerCase().trim();
    const suggestions = [];

    popularSalonsData.forEach(salon => {
      if (salon.name.toLowerCase().includes(term)) {
        suggestions.push({
          label: salon.name,
          type: 'salon',
          icon: 'fa-store',
          id: salon.id,
          matchScore: salon.name.toLowerCase().indexOf(term)
        });
      }
    });

    servicesData.forEach(service => {
      if (service.name.toLowerCase().includes(term) || service.salonName.toLowerCase().includes(term)) {
        suggestions.push({
          label: `${service.name} at ${service.salonName}`,
          type: 'service',
          icon: 'fa-scissors',
          id: service.id,
          salonId: service.salonId,
          matchScore: service.name.toLowerCase().indexOf(term)
        });
      }
    });

    suggestions.sort((a, b) => a.matchScore - b.matchScore);

    const seen = new Set();
    const unique = suggestions.filter(item => {
      const key = item.label;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    return unique.slice(0, 10);
  }

  function getPopularSuggestions() {
    return [
      { label: 'Zoya Salon', type: 'salon', icon: 'fa-store', id: 1 },
      { label: "Nabiah's Salon", type: 'salon', icon: 'fa-store', id: 2 },
      { label: 'Bridal Makeup', type: 'service', icon: 'fa-scissors', id: 2 },
      { label: 'Hair Cut & Style', type: 'service', icon: 'fa-scissors', id: 1 },
      { label: 'The Glam Studio', type: 'salon', icon: 'fa-store', id: 3 },
      { label: 'Facial', type: 'service', icon: 'fa-scissors', id: 4 },
      { label: 'Massage', type: 'service', icon: 'fa-scissors', id: 5 },
      { label: 'Sabs Salons', type: 'salon', icon: 'fa-store', id: 4 },
    ];
  }

  function renderAutocomplete(suggestions) {
    if (!autocompleteDropdown) return;

    if (!suggestions || suggestions.length === 0) {
      autocompleteDropdown.innerHTML = `
        <div class="no-results">No results found for "${searchInput.value}"</div>
      `;
      autocompleteDropdown.classList.add('show');
      return;
    }

    const query = searchInput.value.trim();

    autocompleteDropdown.innerHTML = suggestions.map(item => {
      const highlightedLabel = highlightMatch(item.label, query);
      return `
        <div class="autocomplete-item" data-type="${item.type}" data-id="${item.id}" data-salon-id="${item.salonId || ''}" data-label="${item.label}">
          <span class="item-icon"><i class="fas ${item.icon}"></i></span>
          <span>${highlightedLabel}</span>
          <span class="item-type">${item.type}</span>
        </div>
      `;
    }).join('');

    autocompleteDropdown.classList.add('show');

    autocompleteDropdown.querySelectorAll('.autocomplete-item').forEach(item => {
      item.addEventListener('mousedown', function(e) {
        e.preventDefault();
        const label = this.dataset.label;
        searchInput.value = label;
        autocompleteDropdown.classList.remove('show');
        setTimeout(() => {
          searchForm.dispatchEvent(new Event('submit'));
        }, 100);
      });
    });
  }

  function highlightMatch(text, query) {
    if (!query || query.trim().length === 0) return text;
    const index = text.toLowerCase().indexOf(query.toLowerCase());
    if (index === -1) return text;
    const before = text.substring(0, index);
    const match = text.substring(index, index + query.length);
    const after = text.substring(index + query.length);
    return `${before}<span class="highlight">${match}</span>${after}`;
  }

  if (searchInput && autocompleteDropdown) {
    searchInput.addEventListener('focus', function() {
      const suggestions = getSearchSuggestions('');
      renderAutocomplete(suggestions);
    });

    searchInput.addEventListener('input', function() {
      const query = this.value;
      const suggestions = getSearchSuggestions(query);
      renderAutocomplete(suggestions);
    });

    searchInput.addEventListener('blur', function() {
      setTimeout(() => {
        autocompleteDropdown.classList.remove('show');
      }, 300);
    });

    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        autocompleteDropdown.classList.remove('show');
        this.blur();
      }
    });

    let selectedIndex = -1;

    searchInput.addEventListener('keydown', function(e) {
      const items = autocompleteDropdown.querySelectorAll('.autocomplete-item');
      if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
        updateSelection(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = Math.max(selectedIndex - 1, -1);
        updateSelection(items);
      } else if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault();
        const selectedItem = items[selectedIndex];
        if (selectedItem) {
          const label = selectedItem.dataset.label;
          searchInput.value = label;
          autocompleteDropdown.classList.remove('show');
          setTimeout(() => {
            searchForm.dispatchEvent(new Event('submit'));
          }, 100);
        }
      }
    });

    function updateSelection(items) {
      items.forEach((item, index) => {
        item.style.background = index === selectedIndex ? 'var(--light-pink, #fff2f7)' : '';
      });
    }
  }

  // =============================================================
  // 16. FILTERED RESULTS SECTION
  // =============================================================

  const filteredResultsSection = document.getElementById('filteredResults');
  const filteredResultsGrid = document.getElementById('filteredResultsGrid');
  const filteredResultsCount = document.getElementById('filteredResultsCount');

  function showFilteredResults(category) {
    if (!filteredResultsSection || !filteredResultsGrid) return;

    if (category === 'all' || !category) {
      filteredResultsSection.style.display = 'none';
      filteredResultsGrid.innerHTML = '';
      return;
    }

    const matchedSalons = popularSalonsData.filter(salon => {
      const cat = category.toLowerCase();
      return salon.tags.some(tag => tag.toLowerCase().includes(cat)) ||
             salon.servicesOffered.some(s => (s.id || '').includes(cat));
    });

    const matchedServices = servicesData.filter(service => {
      if (service.category === category) return true;
      const cat = category.toLowerCase();
      return service.tags.some(t => t.toLowerCase().includes(cat)) ||
             service.name.toLowerCase().includes(cat);
    });

    const totalCount = matchedSalons.length + matchedServices.length;

    if (totalCount === 0) {
      filteredResultsSection.style.display = 'none';
      filteredResultsGrid.innerHTML = '';
      return;
    }

    filteredResultsCount.textContent = `${totalCount} result(s)`;

    let html = '';

    matchedSalons.forEach(salon => {
      html += `
        <div class="salon-card" data-id="${salon.id}">
          <div class="salon-img" style="background-image: url('${salon.image}')">
            <button class="heart" data-fav-type="salon" data-fav-id="${salon.id}" aria-label="Save salon">♡</button>
            <button class="share-btn" data-share="${salon.id}" aria-label="Share salon">
              <i class="fas fa-share-nodes"></i>
            </button>
            ${salon.featured ? '<span class="badge featured">⭐ Featured</span>' : ''}
          </div>
          <div class="salon-info">
            <h3>${salon.name}</h3>
            <div class="location">
              <i class="fas fa-location-dot"></i>
              ${salon.location}
            </div>
            <div class="rating"><b>★</b> ${salon.rating} (${salon.reviews})</div>
            <div class="salon-price">Starting from <strong>${salon.price}</strong></div>
            <div class="tags">${salon.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
            <div class="card-bottom">
              <span class="price">${salon.bookings} Bookings</span>
            </div>
            <div class="salon-actions">
              <button class="action-btn view-salon-btn" data-profile="${salon.id}">
                <i class="fas fa-store"></i> View Salon
              </button>
              <button class="action-btn book-salon-btn" data-book-salon="${salon.id}">
                <i class="fas fa-calendar-plus"></i> Book Online
              </button>
            </div>
          </div>
        </div>
      `;
    });

    matchedServices.forEach(service => {
      html += renderServiceCard(service);
    });

    filteredResultsGrid.innerHTML = html;
    filteredResultsSection.style.display = 'block';
    updateFavHearts();
  }

  function hideFilteredResults() {
    if (filteredResultsSection) filteredResultsSection.style.display = 'none';
    if (filteredResultsGrid) filteredResultsGrid.innerHTML = '';
  }

  // =============================================================
  // 17. SEARCH FUNCTIONALITY
  // =============================================================

  const searchResultsSection = document.getElementById('searchResults');
  const searchResultsGrid = document.getElementById('searchResultsGrid');
  const searchResultsCount = document.getElementById('searchResultsCount');

  if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const query = searchInput?.value?.trim() || '';

      if (autocompleteDropdown) {
        autocompleteDropdown.classList.remove('show');
      }

      const results = performSearch(query);

      if (query) {
        const matchedSalons = popularSalonsData.filter(s =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.location.toLowerCase().includes(query.toLowerCase()) ||
          s.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
        );
        const matchedServices = servicesData.filter(s =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.salonName.toLowerCase().includes(query.toLowerCase()) ||
          s.category.includes(query.toLowerCase())
        );

        if (matchedSalons.length + matchedServices.length > 0) {
          if (filteredResultsSection && filteredResultsGrid) {
            filteredResultsCount.textContent = `Found ${matchedSalons.length + matchedServices.length} result(s) for "${query}"`;
            let html = '';
            matchedSalons.forEach(salon => {
              html += `
                <div class="salon-card" data-id="${salon.id}">
                  <div class="salon-img" style="background-image: url('${salon.image}')">
                    <button class="heart" data-fav-type="salon" data-fav-id="${salon.id}" aria-label="Save salon">♡</button>
                    <button class="share-btn" data-share="${salon.id}" aria-label="Share salon">
                      <i class="fas fa-share-nodes"></i>
                    </button>
                    ${salon.featured ? '<span class="badge featured">⭐ Featured</span>' : ''}
                  </div>
                  <div class="salon-info">
                    <h3>${salon.name}</h3>
                    <div class="location"><i class="fas fa-location-dot"></i> ${salon.location}</div>
                    <div class="rating"><b>★</b> ${salon.rating} (${salon.reviews})</div>
                    <div class="salon-price">Starting from <strong>${salon.price}</strong></div>
                    <div class="tags">${salon.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
                    <div class="card-bottom">
                      <span class="price">${salon.bookings} Bookings</span>
                    </div>
                    <div class="salon-actions">
                      <button class="action-btn view-salon-btn" data-profile="${salon.id}">
                        <i class="fas fa-store"></i> View Salon
                      </button>
                      <button class="action-btn book-salon-btn" data-book-salon="${salon.id}">
                        <i class="fas fa-calendar-plus"></i> Book Online
                      </button>
                    </div>
                  </div>
                </div>
              `;
            });
            matchedServices.forEach(service => {
              html += renderServiceCard(service);
            });
            filteredResultsGrid.innerHTML = html;
            filteredResultsSection.style.display = 'block';
            updateFavHearts();
          }
        }
      }

      if (searchResultsSection) {
        searchResultsSection.style.display = 'block';
        searchResultsCount.textContent = `Found ${results.length} result(s)`;

        if (results.length === 0) {
          searchResultsGrid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--gray,#666);">
              <i class="fas fa-search" style="font-size:40px;display:block;margin-bottom:12px;color:var(--pink,#d92d78);opacity:0.3;"></i>
              <h3>No results found</h3>
              <p>Try adjusting your search.</p>
            </div>
          `;
        } else {
          searchResultsGrid.innerHTML = results.map(item => {
            if (item.type === 'salon') {
              return `
                <div class="salon-card">
                  <div class="salon-img" style="background-image: url('${item.image}')">
                    <button class="heart" data-fav-type="salon" data-fav-id="${item.id}">♡</button>
                    <button class="share-btn" data-share="${item.id}" aria-label="Share salon">
                      <i class="fas fa-share-nodes"></i>
                    </button>
                    ${item.featured ? '<span class="badge featured">⭐ Featured</span>' : ''}
                  </div>
                  <div class="salon-info">
                    <h3>${item.name}</h3>
                    <div class="location"><i class="fas fa-location-dot"></i> ${item.location}</div>
                    <div class="rating"><b>★</b> ${item.rating} (${item.reviews})</div>
                    <div class="salon-price">Starting from <strong>${item.price}</strong></div>
                    <div class="tags">${item.tags.map(t => `<span>${t}</span>`).join('')}</div>
                    <div class="card-bottom">
                      <span class="price">${item.bookings || '0'} Bookings</span>
                    </div>
                    <div class="salon-actions">
                      <button class="action-btn view-salon-btn" data-profile="${item.id}">
                        <i class="fas fa-store"></i> View Salon
                      </button>
                      <button class="action-btn book-salon-btn" data-book-salon="${item.id}">
                        <i class="fas fa-calendar-plus"></i> Book Online
                      </button>
                    </div>
                  </div>
                </div>
              `;
            } else {
              return renderServiceCard(item);
            }
          }).join('');
        }

        searchResultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      let message = 'Showing results';
      if (query) message += ` for "${query}"`;
      if (window.showToast) window.showToast(message);
    });
  }

  function performSearch(query) {
    let results = [];
    const searchTerm = query.toLowerCase().trim();

    const filteredSalons = popularSalonsData.filter(salon => {
      const matchQuery = !searchTerm ||
        salon.name.toLowerCase().includes(searchTerm) ||
        salon.location.toLowerCase().includes(searchTerm) ||
        salon.tags.some(tag => tag.toLowerCase().includes(searchTerm));
      return matchQuery;
    });

    results.push(...filteredSalons.map(s => ({ ...s, type: 'salon' })));

    const filteredServices = servicesData.filter(s => {
      const matchQuery = !searchTerm ||
        s.name.toLowerCase().includes(searchTerm) ||
        s.salonName.toLowerCase().includes(searchTerm) ||
        s.category.includes(searchTerm);
      return matchQuery;
    });

    results.push(...filteredServices.map(s => ({ ...s, type: 'service' })));

    const uniqueResults = [];
    const seen = new Set();
    results.forEach(item => {
      const key = item.type + '-' + item.id;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueResults.push(item);
      }
    });

    return uniqueResults;
  }

  // =============================================================
  // 18. CATEGORY CHIPS + MORE DROPDOWN
  // =============================================================

  const chips = document.querySelectorAll('.category-chips .chip, .more-chips-dropdown .chip');
  const moreChipBtn = document.getElementById('moreChipBtn');
  const moreChipsDropdown = document.getElementById('moreChipsDropdown');

  if (moreChipBtn && moreChipsDropdown) {
    moreChipBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isVisible = moreChipsDropdown.style.display === 'flex' ||
                        moreChipsDropdown.style.display === 'block';
      moreChipsDropdown.style.display = isVisible ? 'none' : 'flex';
      moreChipBtn.classList.toggle('active', !isVisible);
      moreChipBtn.setAttribute('aria-expanded', String(!isVisible));
    });
  }

  document.addEventListener('click', function(e) {
    if (moreChipsDropdown && moreChipsDropdown.style.display === 'flex') {
      if (!e.target.closest('.category-chips-wrapper')) {
        moreChipsDropdown.style.display = 'none';
        moreChipBtn.classList.remove('active');
        moreChipBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  chips.forEach(chip => {
    chip.addEventListener('click', function() {
      if (this.id === 'moreChipBtn') return;

      document.querySelectorAll('.category-chips .chip, .more-chips-dropdown .chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');

      const category = this.dataset.category;

      if (searchResultsSection) searchResultsSection.style.display = 'none';

      if (category === 'all') {
        hideFilteredResults();
      } else {
        showFilteredResults(category);
      }

      if (moreChipsDropdown) {
        moreChipsDropdown.style.display = 'none';
        moreChipBtn.classList.remove('active');
        moreChipBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // =============================================================
  // 19. FAVORITES
  // =============================================================

  const FAV_STORAGE_KEY = 'pakbeauty_favorites';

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
    const favs = getFavorites();
    return favs.some(f => f.type === type && f.id === id);
  }

  function toggleFavoriteItem(type, id) {
    const favs = getFavorites();
    const index = favs.findIndex(f => f.type === type && f.id === id);

    if (index >= 0) {
      favs.splice(index, 1);
      saveFavorites(favs);
      if (window.showToast) window.showToast('Removed from favorites');
      return false;
    } else {
      let item = null;
      if (type === 'salon') item = popularSalonsData.find(s => s.id === id);
      else if (type === 'service') item = servicesData.find(s => s.id === id);
      else if (type === 'offer') item = offersData.find(o => o.id === id);

      if (!item) return false;

      favs.push({
        type,
        id,
        name: type === 'salon' ? item.name : (type === 'service' ? item.name : item.serviceName),
        subtext: type === 'salon' ? item.location : (type === 'service' ? item.salonName : item.salonName),
        addedAt: Date.now()
      });
      saveFavorites(favs);
      if (window.showToast) window.showToast('Added to favorites ❤️');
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
    const favs = getFavorites();
    const count = favs.length;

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
        let icon = 'fa-store';
        if (fav.type === 'service') icon = 'fa-scissors';
        if (fav.type === 'offer') icon = 'fa-gift';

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
      const salon = popularSalonsData.find(s => s.id === id);
      if (salon) window.location.href = `/user/profile.html?id=${id}`;
      else if (window.showToast) window.showToast('Salon not found');
    } else if (type === 'service') {
      const service = servicesData.find(s => s.id === id);
      if (service) window.location.href = `/user/profile.html?id=${service.salonId}`;
      else if (window.showToast) window.showToast('Service not found');
    } else if (type === 'offer') {
      const offer = offersData.find(o => o.id === id);
      if (offer) {
        const today = new Date();
        const expiry = new Date(offer.expires + 'T23:59:59');
        if (today > expiry) {
          if (window.showToast) window.showToast('⚠️ This offer has expired');
        } else {
          openClaimModal(id);
        }
      } else {
        if (window.showToast) window.showToast('Offer not found or expired');
      }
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

  // =============================================================
  // 20. BOOKING MODAL
  // =============================================================

  const bookingModalOverlay = document.getElementById('bookingModalOverlay');
  const bookingModalClose = document.getElementById('bookingModalClose');
  const bookingStep1 = document.getElementById('bookingStep1');
  const bookingStep2 = document.getElementById('bookingStep2');
  const bookingSuccessState = document.getElementById('bookingSuccessState');
  const bookingForm = document.getElementById('bookingForm');
  const bookingService = document.getElementById('bookingService');
  const bookingCancelBtn = document.getElementById('bookingCancelBtn');
  const bookingProceedBtn = document.getElementById('bookingProceedBtn');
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

  let currentBookingSalon = null;
  let currentBookingServiceId = null;
  let uploadedBookingFile = null;
  let currentBookingFormData = null;

  const BOOKING_STORAGE_KEY = 'pakbeauty_bookings';

  function hasExistingBookings() {
    try {
      const existing = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]');
      return existing.length > 0;
    } catch (err) { return false; }
  }

  function openBookingModal(salonId, serviceId) {
    if (!bookingModalOverlay) return;

    currentBookingSalon = popularSalonsData.find(s => s.id === parseInt(salonId));
    if (!currentBookingSalon) {
      if (window.showToast) window.showToast('Salon not found');
      return;
    }
    currentBookingServiceId = serviceId || null;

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
      currentBookingSalon.servicesOffered.forEach(svc => {
        const idVal = svc.id || svc;
        const nameVal = svc.name || svc;
        options += `<option value="${idVal}">${nameVal}</option>`;
      });
      bookingService.innerHTML = options;

      if (currentBookingServiceId) {
        const wanted = String(currentBookingServiceId);
        requestAnimationFrame(function() {
          const match = Array.from(bookingService.options).some(o => o.value === wanted);
          if (match) {
            bookingService.value = wanted;
          }
        });
      }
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
    currentBookingServiceId = null;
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
      if (window.showToast) window.showToast('❌ Please upload an image file (JPG / PNG)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      if (window.showToast) window.showToast('❌ File size must be less than 5 MB');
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
        if (window.showToast) window.showToast('⚠️ Please upload a screenshot first');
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

        if (window.showToast) window.showToast(`✅ Your booking at ${salonName} is CONFIRMED!`);
      }, 10000);

      setTimeout(() => closeBookingModal(), 5000);
    });
  }

  // =============================================================
  // 21. CLAIM OFFER MODAL
  // =============================================================

  const CLAIM_STORAGE_KEY = 'pendingClaim';

  const claimModalOverlay = document.getElementById('claimModalOverlay');
  const claimModalClose = document.getElementById('claimModalClose');
  const claimStep1 = document.getElementById('claimStep1');
  const claimStep2 = document.getElementById('claimStep2');
  const claimSuccess = document.getElementById('claimSuccess');

  const claimCodeValue = document.getElementById('claimCodeValue');
  const claimCodeCopied = document.getElementById('claimCodeCopied');
  const claimServiceName = document.getElementById('claimServiceName');
  const claimSalonName = document.getElementById('claimSalonName');
  const claimLocation = document.getElementById('claimLocation');
  const claimExpiryTime = document.getElementById('claimExpiryTime');
  const claimOriginalPrice = document.getElementById('claimOriginalPrice');
  const claimDiscountedPrice = document.getElementById('claimDiscountedPrice');
  const claimYouSave = document.getElementById('claimYouSave');
  const claimAdvancePayment = document.getElementById('claimAdvancePayment');
  const claimPlatformFee = document.getElementById('claimPlatformFee');
  const claimTotalPayable = document.getElementById('claimTotalPayable');
  const claimCancelBtn = document.getElementById('claimCancelBtn');
  const claimProceedBtn = document.getElementById('claimProceedBtn');

  const claimPaidAmount = document.getElementById('claimPaidAmount');
  const claimDropzone = document.getElementById('claimDropzone');
  const claimFileInput = document.getElementById('claimFileInput');
  const claimDropzoneContent = document.getElementById('claimDropzoneContent');
  const claimPreview = document.getElementById('claimPreview');
  const claimPreviewImg = document.getElementById('claimPreviewImg');
  const claimPreviewRemove = document.getElementById('claimPreviewRemove');
  const claimBackBtn = document.getElementById('claimBackBtn');
  const claimConfirmBtn = document.getElementById('claimConfirmBtn');

  const pendingClaimBanner = document.getElementById('pendingClaimBanner');
  const pendingClaimBannerText = document.getElementById('pendingClaimBannerText');
  const pendingClaimBannerBtn = document.getElementById('pendingClaimBannerBtn');
  const pendingClaimBannerClose = document.getElementById('pendingClaimBannerClose');
  const myPendingClaimBtn = document.getElementById('myPendingClaimBtn');

  let currentOffer = null;
  let uploadedFile = null;

  function openClaimModal(offerId) {
    const offer = offersData.find(o => o.id === offerId);
    if (!offer) return;
    openClaimModalWithData(offer);
  }

  /* FIX: now opens for any package that exists, regardless of
     whether the package has a claim code yet. */
  function openClaimModalForPackage(packageId) {
    const pkg = packagesData.find(p => p.id === packageId);
    if (!pkg) {
      if (window.showToast) window.showToast('Package not found.');
      return;
    }
    openClaimModalWithData(pkg);
  }

  function openClaimModalWithData(data) {
    currentOffer = data;
    uploadedFile = null;

    claimCodeValue.textContent = data.code || '—';
    claimServiceName.textContent = data.serviceName || data.name || '—';
    claimSalonName.textContent = data.salonName || '—';
    claimLocation.textContent = data.location || '—';
    claimExpiryTime.textContent = data.expiryTime || '—';
    claimOriginalPrice.textContent = data.originalPrice || '—';
    claimDiscountedPrice.textContent = data.discountedPrice || '—';

    const origNum = parsePriceToNum(data.originalPrice);
    const discNum = parsePriceToNum(data.discountedPrice);
    claimYouSave.textContent = `Rs. ${Math.max(0, origNum - discNum).toLocaleString()}`;

    const advNum = data.advancePayment || 0;
    const totalNum = advNum + PLATFORM_FEE;
    claimAdvancePayment.textContent = `Rs. ${advNum.toLocaleString()}`;
    claimPlatformFee.textContent = `Rs. ${PLATFORM_FEE}`;
    claimTotalPayable.textContent = `Rs. ${totalNum.toLocaleString()}`;

    if (data.code) autoCopyCode(data.code);

    showStep(1);
    claimModalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function autoCopyCode(code) {
    if (!code) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => showCopiedIndicator()).catch(() => {});
    } else {
      const tempInput = document.createElement('input');
      tempInput.value = code;
      document.body.appendChild(tempInput);
      tempInput.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(tempInput);
      showCopiedIndicator();
    }
  }

  function showCopiedIndicator() {
    if (!claimCodeCopied) return;
    claimCodeCopied.style.display = 'inline-flex';
    setTimeout(() => { claimCodeCopied.style.display = 'none'; }, 2500);
  }

  function showStep(step) {
    if (claimStep1) claimStep1.style.display = step === 1 ? 'block' : 'none';
    if (claimStep2) claimStep2.style.display = step === 2 ? 'block' : 'none';
    if (claimSuccess) claimSuccess.style.display = step === 'success' ? 'block' : 'none';
  }

  function closeClaimModal() {
    claimModalOverlay.style.display = 'none';
    document.body.style.overflow = '';
    currentOffer = null;
    uploadedFile = null;

    if (claimPreview) claimPreview.style.display = 'none';
    if (claimDropzoneContent) claimDropzoneContent.style.display = 'block';
    if (claimPreviewImg) claimPreviewImg.src = '';
    if (claimFileInput) claimFileInput.value = '';
    if (claimConfirmBtn) claimConfirmBtn.disabled = true;
  }

  if (claimProceedBtn) {
    claimProceedBtn.addEventListener('click', function() {
      if (!currentOffer) return;

      const advNum = currentOffer.advancePayment || 0;
      const totalNum = advNum + PLATFORM_FEE;

      const pendingData = {
        offerId: currentOffer.id,
        code: currentOffer.code,
        serviceName: currentOffer.serviceName || currentOffer.name,
        salonName: currentOffer.salonName,
        location: currentOffer.location,
        expiryTime: currentOffer.expiryTime,
        expires: currentOffer.expires,
        totalPayable: totalNum,
        timestamp: Date.now()
      };

      try {
        localStorage.setItem(CLAIM_STORAGE_KEY, JSON.stringify(pendingData));
      } catch (err) {}

      if (claimPaidAmount) {
        claimPaidAmount.textContent = `Rs. ${totalNum.toLocaleString()}`;
      }

      showStep(2);
    });
  }

  if (claimCancelBtn) claimCancelBtn.addEventListener('click', closeClaimModal);
  if (claimModalClose) claimModalClose.addEventListener('click', closeClaimModal);

  if (claimModalOverlay) {
    claimModalOverlay.addEventListener('click', function(e) {
      if (e.target === claimModalOverlay) closeClaimModal();
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && claimModalOverlay && claimModalOverlay.style.display === 'flex') {
      closeClaimModal();
    }
  });

  if (claimBackBtn) {
    claimBackBtn.addEventListener('click', function() { showStep(1); });
  }

  if (claimDropzone) {
    claimDropzone.addEventListener('click', function(e) {
      if (e.target.closest('.claim-preview-remove')) return;
      if (claimFileInput) claimFileInput.click();
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      claimDropzone.addEventListener(eventName, function(e) {
        e.preventDefault();
        e.stopPropagation();
        claimDropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      claimDropzone.addEventListener(eventName, function(e) {
        e.preventDefault();
        e.stopPropagation();
        claimDropzone.classList.remove('dragover');
      });
    });

    claimDropzone.addEventListener('drop', function(e) {
      const files = e.dataTransfer?.files;
      if (files && files.length > 0) handleFile(files[0]);
    });
  }

  if (claimFileInput) {
    claimFileInput.addEventListener('change', function() {
      if (this.files && this.files.length > 0) handleFile(this.files[0]);
    });
  }

  function handleFile(file) {
    if (!file.type.startsWith('image/')) {
      if (window.showToast) window.showToast('❌ Please upload an image file (JPG / PNG)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      if (window.showToast) window.showToast('❌ File size must be less than 5 MB');
      return;
    }

    uploadedFile = file;

    const reader = new FileReader();
    reader.onload = function(ev) {
      if (claimPreviewImg) claimPreviewImg.src = ev.target.result;
      if (claimPreview) claimPreview.style.display = 'flex';
      if (claimDropzoneContent) claimDropzoneContent.style.display = 'none';
      if (claimConfirmBtn) claimConfirmBtn.disabled = false;
    };
    reader.readAsDataURL(file);
  }

  if (claimPreviewRemove) {
    claimPreviewRemove.addEventListener('click', function(e) {
      e.stopPropagation();
      uploadedFile = null;
      if (claimPreviewImg) claimPreviewImg.src = '';
      if (claimPreview) claimPreview.style.display = 'none';
      if (claimDropzoneContent) claimDropzoneContent.style.display = 'block';
      if (claimFileInput) claimFileInput.value = '';
      if (claimConfirmBtn) claimConfirmBtn.disabled = true;
    });
  }

  if (claimConfirmBtn) {
    claimConfirmBtn.addEventListener('click', function() {
      if (!uploadedFile) {
        if (window.showToast) window.showToast('⚠️ Please upload a screenshot first');
        return;
      }

      showStep('success');

      try {
        localStorage.removeItem(CLAIM_STORAGE_KEY);
      } catch (err) {}

      updatePendingClaimUI();

      setTimeout(() => closeClaimModal(), 5000);
    });
  }

  // =============================================================
  // 22. PENDING CLAIM
  // =============================================================

  function getPendingClaim() {
    try {
      const raw = localStorage.getItem(CLAIM_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (err) { return null; }
  }

  function clearPendingClaim() {
    try { localStorage.removeItem(CLAIM_STORAGE_KEY); } catch (err) {}
  }

  function isClaimExpired(pending) {
    if (!pending || !pending.expires) return false;
    const expiryDate = new Date(pending.expires + 'T23:59:59');
    return new Date() > expiryDate;
  }

  function updatePendingClaimUI() {
    const pending = getPendingClaim();
    const hasPending = pending && !isClaimExpired(pending);

    if (pendingClaimBanner) {
      if (hasPending) {
        pendingClaimBanner.style.display = 'block';
        if (pendingClaimBannerText) {
          pendingClaimBannerText.textContent = `You have a pending claim (${pending.code}). Complete it to confirm your booking.`;
        }
      } else {
        pendingClaimBanner.style.display = 'none';
      }
    }

    if (myPendingClaimBtn) {
      myPendingClaimBtn.style.display = hasPending ? 'inline-flex' : 'none';
    }
  }

  if (pendingClaimBannerBtn) {
    pendingClaimBannerBtn.addEventListener('click', function() {
      const pending = getPendingClaim();
      if (!pending) return;

      const source = offersData.find(o => o.id === pending.offerId) ||
                     packagesData.find(p => p.id === pending.offerId);
      if (!source) {
        clearPendingClaim();
        updatePendingClaimUI();
        return;
      }

      openClaimModalWithData(source);
      showStep(2);

      const totalNum = (source.advancePayment || 0) + PLATFORM_FEE;
      if (claimPaidAmount) claimPaidAmount.textContent = `Rs. ${totalNum.toLocaleString()}`;
    });
  }

  if (pendingClaimBannerClose) {
    pendingClaimBannerClose.addEventListener('click', function() {
      pendingClaimBanner.style.display = 'none';
    });
  }

  if (myPendingClaimBtn) {
    myPendingClaimBtn.addEventListener('click', function() {
      const pending = getPendingClaim();
      if (!pending) {
        if (window.showToast) window.showToast('You have no pending claims.');
        return;
      }
      if (isClaimExpired(pending)) {
        if (window.showToast) window.showToast('⚠️ Your pending claim has expired.');
        clearPendingClaim();
        updatePendingClaimUI();
        return;
      }
      if (pendingClaimBannerBtn) pendingClaimBannerBtn.click();
    });
  }

  function checkPendingClaimOnLoad() {
    const pending = getPendingClaim();
    if (!pending) { updatePendingClaimUI(); return; }

    if (isClaimExpired(pending)) {
      if (pendingClaimBanner) {
        pendingClaimBanner.style.display = 'block';
        if (pendingClaimBannerText) {
          pendingClaimBannerText.textContent = `⚠️ Your pending claim (${pending.code}) has expired.`;
        }
        if (pendingClaimBannerBtn) pendingClaimBannerBtn.style.display = 'none';
      }
      clearPendingClaim();
      setTimeout(() => updatePendingClaimUI(), 3000);
      return;
    }

    updatePendingClaimUI();
  }

  checkPendingClaimOnLoad();

  // =============================================================
  // 23. GLOBAL CLICK HANDLER
  // =============================================================

  document.addEventListener('click', function(e) {
    const favHeart = e.target.closest('[data-fav-type][data-fav-id]');
    if (favHeart) {
      e.stopPropagation();
      const type = favHeart.dataset.favType;
      const id = parseInt(favHeart.dataset.favId);
      toggleFavoriteItem(type, id);
      updateFavHearts();
      renderFavoritesList();
      return;
    }

    const shareBtn = e.target.closest('[data-share]');
    if (shareBtn) {
      e.stopPropagation();
      const id = parseInt(shareBtn.dataset.share);
      const salon = popularSalonsData.find(s => s.id === id);
      const shareUrl = `${window.location.origin}/user/profile.html?id=${id}`;
      const shareTitle = salon ? salon.name : 'PakBeauty360 Salon';
      const shareText = salon ? `Check out ${salon.name} on PakBeauty360!` : 'Check out this salon!';
      performShare(shareTitle, shareText, shareUrl);
      return;
    }

    const serviceShare = e.target.closest('[data-service-share]');
    if (serviceShare) {
      e.stopPropagation();
      const id = parseInt(serviceShare.dataset.serviceShare);
      const service = servicesData.find(s => s.id === id);
      const shareUrl = `${window.location.origin}/user/profile.html?id=${service?.salonId || id}`;
      const shareTitle = service ? `${service.name} at ${service.salonName}` : 'PakBeauty360 Service';
      const shareText = service ? `Check out ${service.name} at ${service.salonName}!` : 'Check out this service!';
      performShare(shareTitle, shareText, shareUrl);
      return;
    }

    const offerShare = e.target.closest('[data-offer-share]');
    if (offerShare) {
      e.stopPropagation();
      const id = parseInt(offerShare.dataset.offerShare);
      const offer = offersData.find(o => o.id === id);
      const shareUrl = `${window.location.origin}/user/profile.html?id=${offer?.salonId || id}`;
      const shareTitle = offer ? `${offer.discount} at ${offer.salonName}` : 'PakBeauty360 Offer';
      const shareText = offer ? `Check out ${offer.serviceName} at ${offer.salonName}!` : 'Check out this offer!';
      performShare(shareTitle, shareText, shareUrl);
      return;
    }

    const profileBtn = e.target.closest('[data-profile]');
    if (profileBtn) {
      e.stopPropagation();
      const id = parseInt(profileBtn.dataset.profile);
      const salon = popularSalonsData.find(s => s.id === id);
      if (salon) {
        if (window.showToast) window.showToast(`Opening ${salon.name}...`);
        setTimeout(() => { window.location.href = `/user/profile.html?id=${id}`; }, 500);
      }
      return;
    }

    const bookSalonBtn = e.target.closest('[data-book-salon]');
    if (bookSalonBtn) {
      if (bookSalonBtn.classList.contains('services-dd__item')) return;
      e.stopPropagation();
      const salonId = parseInt(bookSalonBtn.dataset.bookSalon);
      const serviceId = bookSalonBtn.dataset.bookService || null;
      openBookingModal(salonId, serviceId);
      return;
    }

    const bookServiceBtn = e.target.closest('[data-book-service]');
    if (bookServiceBtn) {
      if (bookServiceBtn.classList.contains('services-dd__item')) return;
      e.stopPropagation();
      const serviceId = bookServiceBtn.dataset.bookService;
      const salonId = bookServiceBtn.dataset.bookSalon;
      openBookingModal(salonId, serviceId);
      return;
    }

    const claimBtn = e.target.closest('[data-claim]');
    if (claimBtn) {
      e.stopPropagation();
      const offerId = parseInt(claimBtn.dataset.claim);
      openClaimModal(offerId);
      return;
    }

    const claimPkgBtn = e.target.closest('[data-claim-package]');
    if (claimPkgBtn) {
      e.stopPropagation();
      const pkgId = parseInt(claimPkgBtn.dataset.claimPackage);
      openClaimModalForPackage(pkgId);
      return;
    }

    const grabDealBtn = e.target.closest('[data-grab-deal]');
    if (grabDealBtn) {
      e.stopPropagation();
      const dealId = parseInt(grabDealBtn.dataset.grabDeal);
      const deal = doubleDealsData.find(d => d.id === dealId);
      if (!deal) {
        if (window.showToast) window.showToast('Deal details coming soon.');
        return;
      }
      openClaimModalWithData(deal);
      return;
    }
  });

  document.addEventListener('click', function(e) {
    const row = e.target.closest('.services-dd__item[data-book-service]');
    if (!row) return;
    e.preventDefault();
    e.stopPropagation();

    const salonId = parseInt(row.dataset.bookSalon, 10);
    const serviceId = row.dataset.bookService;
    if (isNaN(salonId)) return;

    openBookingModal(salonId, serviceId);
  });

  function performShare(title, text, url) {
    if (navigator.share) {
      navigator.share({ title, text, url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        if (window.showToast) window.showToast('🔗 Link copied to clipboard!');
      }).catch(() => {
        if (window.showToast) window.showToast('🔗 Share link: ' + url);
      });
    } else {
      if (window.showToast) window.showToast('🔗 Share link: ' + url);
    }
  }

  // =============================================================
  // 24. NOTIFICATIONS SYSTEM
  // =============================================================

  const NOTIF_STORAGE_KEY = 'pakbeauty_notifications';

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
    { id: 1, icon: 'fa-calendar-check', text: '🎉 Your booking at Zoya Salon is confirmed', time: '2 hours ago', unread: true, type: 'default' },
    { id: 2, icon: 'fa-gift', text: '💰 Claim offer "BRIDE20" — verification pending', time: '5 hours ago', unread: true, type: 'default' }
  ];

  let notificationsData = [...defaultNotifications, ...loadStoredNotifications()];

  function generateOfferExpiryNotifications() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    offersData.forEach(offer => {
      if (!offer.expires) return;
      const expiry = new Date(offer.expires + 'T23:59:59');
      expiry.setHours(0, 0, 0, 0);
      const daysLeft = Math.round((expiry - today) / 86400000);

      if (daysLeft >= 1 && daysLeft <= 7) {
        const id = `expiry-${offer.id}-${daysLeft}`;
        if (!notificationsData.find(n => n.id === id)) {
          notificationsData.push({
            id, icon: 'fa-clock',
            text: `⏰ Offer "${offer.code}" expires in ${daysLeft} day${daysLeft > 1 ? 's' : ''}`,
            time: 'Today', unread: true, type: 'offer-expiry',
            offerCode: offer.code, daysLeft, createdAt: Date.now()
          });
        }
      }
    });

    notificationsData = notificationsData.filter(n => {
      if (n.type !== 'offer-expiry') return true;
      const offer = offersData.find(o => o.code === n.offerCode);
      if (!offer) return false;
      return new Date() <= new Date(offer.expires + 'T23:59:59');
    });

    saveStoredNotifications(notificationsData.filter(n => n.type !== 'default'));
  }

  function generateBookingCountdownNotifications() {
    let bookings = [];
    try { bookings = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]'); } catch (err) {}

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    bookings.forEach(b => {
      if (!b.date) return;
      const bookingDate = new Date(b.date + 'T00:00:00');
      bookingDate.setHours(0, 0, 0, 0);
      const daysLeft = Math.round((bookingDate - today) / 86400000);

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
      if (n.type === 'offer-expiry') {
        const offer = offersData.find(o => o.code === n.offerCode);
        if (!offer) return false;
        const expiry = new Date(offer.expires + 'T23:59:59');
        expiry.setHours(0, 0, 0, 0);
        return Math.round((expiry - today) / 86400000) >= 1;
      }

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
        if (window.showToast) window.showToast('🔔 No new notifications');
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
  // 25. HELP CHAT POPUP
  // =============================================================

  const helpFabBtn = document.getElementById('helpFabBtn');
  const helpChatPopup = document.getElementById('helpChatPopup');
  const helpChatClose = document.getElementById('helpChatClose');
  const helpChatSendBtn = document.getElementById('helpChatSendBtn');
  const helpChatInput = document.getElementById('helpChatInput');

  if (helpFabBtn && helpChatPopup) {
    helpFabBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isVisible = helpChatPopup.style.display === 'block';
      helpChatPopup.style.display = isVisible ? 'none' : 'block';
    });
  }

  if (helpChatClose && helpChatPopup) {
    helpChatClose.addEventListener('click', function() {
      helpChatPopup.style.display = 'none';
    });
  }

  if (helpChatSendBtn && helpChatInput) {
    helpChatSendBtn.addEventListener('click', function() {
      const message = helpChatInput.value.trim();

      if (!message) {
        if (window.showToast) window.showToast('⚠️ Please type a message first');
        return;
      }

      const waText = encodeURIComponent(
        `Hi PakBeauty360 team,\n\n${message}\n\n- Sent from website chat`
      );

      window.open(`https://wa.me/923211234567?text=${waText}`, '_blank');

      helpChatInput.value = '';
      if (helpChatPopup) helpChatPopup.style.display = 'none';
      if (window.showToast) window.showToast('📱 Opening WhatsApp...');
    });
  }

  document.addEventListener('click', function(e) {
    if (helpChatPopup && helpChatPopup.style.display === 'block') {
      if (!e.target.closest('#helpChatPopup') && !e.target.closest('#helpFabBtn')) {
        helpChatPopup.style.display = 'none';
      }
    }
  });

  // =============================================================
  // 26. TOAST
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
  // 27. INITIAL RENDER
  // =============================================================

  generateOfferExpiryNotifications();
  generateBookingCountdownNotifications();
  cleanupStaleNotifications();

  renderPopularSalons();
  renderSalonsNearYou();
  renderFeaturedSalons();
  renderOffers();
  renderDoubleDeals();
  renderPackages();
  renderTestimonials();
  renderServices();
  renderNotifications();
  renderFavoritesList();
  updateFavBadge();

})();

/* ============================================================
   ADMIN ACCESS — Keyboard Shortcut + Hidden Link
   ============================================================ */

(function() {
  'use strict';

  document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      const isAdminPage = window.location.pathname.includes('/admin/');
      if (isAdminPage) {
        window.location.href = '/admin/index.html';
      } else {
        window.location.href = '/admin/login.html';
      }
    }
  });

  document.querySelectorAll('.brand, .logo, .brand-mark').forEach(element => {
    element.addEventListener('dblclick', function(e) {
      e.preventDefault();
      window.location.href = '/admin/login.html';
    });
  });

  window.goToAdmin = function() {
    window.location.href = '/admin/login.html';
  };

  console.log('%c🔐 Admin Access:', 'font-size:16px;font-weight:bold;color:#d92d78;');
  console.log('%c  • Keyboard: Ctrl + Shift + A', 'font-size:12px;color:#666;');
  console.log('%c  • Double-click logo', 'font-size:12px;color:#666;');
  console.log('%c  • Console: goToAdmin()', 'font-size:12px;color:#666;');

})();