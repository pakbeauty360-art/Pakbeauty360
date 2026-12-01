/* ============================================================
   SERVICES.JS — Services Page Interactivity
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
  // 1. SALONS DATA (subset — used to associate each service with its exact salon)
  //    CHANGED: servicesOffered is now an array of OBJECTS
  //             { id, name, price, duration }
  //    Names are populated from the master list.
  //    Price and duration are left as empty strings — you will
  //    fill these in with real values.
  // =============================================================

  const salonsData = [
    {
      id: 1,
      name: 'Envy Salon & Spa',
      location: 'DHA Phase 6, Lahore',
      city: 'lahore',
      area: 'dha-phase-6',
      rating: 4.8,
      reviews: 120,
      phone: '0321-1234567',
      servicesOffered: [
        { id: 'bridal-makeup', name: 'Bridal Makeup', price: '', duration: '' },
        { id: 'haircut',       name: 'Hair Cut',      price: '', duration: '' },
        { id: 'hair-color',    name: 'Hair Color',    price: '', duration: '' },
        { id: 'facial',        name: 'Facial',        price: '', duration: '' }
      ]
    },
    {
      id: 2,
      name: "Nabila's Signature",
      location: 'Karachi, Sindh',
      city: 'karachi',
      area: 'dha',
      rating: 4.9,
      reviews: 98,
      phone: '0321-2345678',
      servicesOffered: [
        { id: 'haircut',       name: 'Hair Cut',      price: '', duration: '' },
        { id: 'hair-color',    name: 'Hair Color',    price: '', duration: '' },
        { id: 'bridal-makeup', name: 'Bridal Makeup', price: '', duration: '' },
        { id: 'facial',        name: 'Facial',        price: '', duration: '' }
      ]
    },
    {
      id: 3,
      name: 'Sabs The Salon',
      location: 'Islamabad',
      city: 'islamabad',
      area: 'johar-town',
      rating: 4.7,
      reviews: 86,
      phone: '0321-3456789',
      servicesOffered: [
        { id: 'haircut',       name: 'Hair Cut',      price: '', duration: '' },
        { id: 'bridal-makeup', name: 'Bridal Makeup', price: '', duration: '' },
        { id: 'nail-art',      name: 'Nail Art',      price: '', duration: '' },
        { id: 'spa',           name: 'Spa',           price: '', duration: '' }
      ]
    },
    {
      id: 4,
      name: 'Toni & Guy Pakistan',
      location: 'Model Town, Lahore',
      city: 'lahore',
      area: 'model-town',
      rating: 4.6,
      reviews: 75,
      phone: '0321-4567890',
      servicesOffered: [
        { id: 'haircut',       name: 'Hair Cut',      price: '', duration: '' },
        { id: 'hair-color',    name: 'Hair Color',    price: '', duration: '' },
        { id: 'facial',        name: 'Facial',        price: '', duration: '' }
      ]
    },
    {
      id: 5,
      name: 'The Glam Studio',
      location: 'Faisalabad, Punjab',
      city: 'faisalabad',
      area: 'gulberg',
      rating: 4.7,
      reviews: 60,
      phone: '0321-5678901',
      servicesOffered: [
        { id: 'bridal-makeup', name: 'Bridal Makeup', price: '', duration: '' },
        { id: 'haircut',       name: 'Hair Cut',      price: '', duration: '' },
        { id: 'hair-color',    name: 'Hair Color',    price: '', duration: '' },
        { id: 'nail-art',      name: 'Nail Art',      price: '', duration: '' }
      ]
    },
    {
      id: 6,
      name: 'Surrender Salon',
      location: 'Karachi, Sindh',
      city: 'karachi',
      area: 'dha',
      rating: 4.8,
      reviews: 110,
      phone: '0321-6789012',
      servicesOffered: [
        { id: 'spa',           name: 'Spa',           price: '', duration: '' },
        { id: 'facial',        name: 'Facial',        price: '', duration: '' },
        { id: 'waxing',        name: 'Waxing',        price: '', duration: '' },
        { id: 'manicure',      name: 'Manicure',      price: '', duration: '' }
      ]
    },
    {
      id: 7,
      name: 'Depilex Smileagain',
      location: 'Rawalpindi',
      city: 'rawalpindi',
      area: 'johar-town',
      rating: 4.6,
      reviews: 68,
      phone: '0321-7890123',
      servicesOffered: [
        { id: 'nail-art',      name: 'Nail Art',      price: '', duration: '' },
        { id: 'bridal-makeup', name: 'Bridal Makeup', price: '', duration: '' },
        { id: 'lashes',        name: 'Lashes',        price: '', duration: '' },
        { id: 'manicure',      name: 'Manicure',      price: '', duration: '' }
      ]
    },
    {
      id: 8,
      name: "Anum's Salon",
      location: 'Multan, Punjab',
      city: 'multan',
      area: 'model-town',
      rating: 4.5,
      reviews: 55,
      phone: '0321-8901234',
      servicesOffered: [
        { id: 'spa',           name: 'Spa',           price: '', duration: '' },
        { id: 'facial',        name: 'Facial',        price: '', duration: '' },
        { id: 'waxing',        name: 'Waxing',        price: '', duration: '' },
        { id: 'pedicure',      name: 'Pedicure',      price: '', duration: '' }
      ]
    }
  ];

  // =============================================================
  // 2. MASTER SERVICES LIST (same as Salons sidebar + booking dropdown)
  // =============================================================

  const MASTER_SERVICES = [
    { id: 'facial', name: 'Facial' },
    { id: 'manicure', name: 'Manicure' },
    { id: 'pedicure', name: 'Pedicure' },
    { id: 'threading', name: 'Threading' },
    { id: 'haircut', name: 'Hair Cut' },
    { id: 'hair-styles', name: 'Hair Styles' },
    { id: 'hair-blowdry', name: 'Hair Blowdry' },
    { id: 'hair-ironing', name: 'Hair Ironing' },
    { id: 'hair-keratin', name: 'Hair Keratin' },
    { id: 'hair-extension', name: 'Hair Extension' },
    { id: 'hair-treatment', name: 'Hair Treatment' },
    { id: 'hair-color', name: 'Hair Color' },
    { id: 'waxing', name: 'Waxing' },
    { id: 'party-makeup', name: 'Party Makeup' },
    { id: 'bridal-makeup', name: 'Bridal Makeup' },
    { id: 'nail-art', name: 'Nail Art' },
    { id: 'lashes', name: 'Lashes' },
    { id: 'spa', name: 'Spa' }
  ];

  // =============================================================
  // 3. MAP EACH SERVICE (from servicesData) TO A MASTER SERVICE ID
  //    so the sidebar "Services" checklist can filter them.
  // =============================================================

  const SERVICE_TO_MASTER = {
    1: 'haircut',
    2: 'hair-color',
    3: 'hair-treatment',
    4: 'hair-keratin',
    5: 'hair-extension',
    6: 'hair-blowdry',
    7: 'bridal-makeup',
    8: 'party-makeup',
    9: 'party-makeup',
    10: 'party-makeup',
    11: 'facial',
    12: 'facial',
    13: 'facial',
    14: 'facial',
    15: 'manicure',
    16: 'pedicure',
    17: 'nail-art',
    18: 'nail-art',
    19: 'spa',
    20: 'lashes',
    21: 'spa',
    22: 'spa',
    23: 'bridal-makeup',
    24: 'bridal-makeup',
    25: 'bridal-makeup',
    26: 'bridal-makeup',
    27: 'waxing',
    28: 'waxing',
    29: 'waxing',
    30: 'waxing',
    31: 'threading',
    32: 'threading',
    33: 'threading'
  };

  // =============================================================
  // 4. SERVICES DATA
  // =============================================================

  const servicesData = [
    // Hair
    { id: 1,  name: 'Haircut & Styling',   category: 'hair',      price: 'Rs. 1,500 - 3,500',  priceNum: 1500, duration: '45 min',  durationMin: 45,  salonId: 1, description: 'Professional haircut with styling and blow-dry.',            image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 2,  name: 'Hair Color',          category: 'hair',      price: 'Rs. 4,000 - 12,000', priceNum: 4000, duration: '90 min',  durationMin: 90,  salonId: 4, description: 'Full hair coloring with premium professional brands.',        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 3,  name: 'Hair Treatment',      category: 'hair',      price: 'Rs. 2,500 - 6,000',  priceNum: 2500, duration: '60 min',  durationMin: 60,  salonId: 1, description: 'Deep conditioning and nourishing hair treatment.',            image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 4,  name: 'Keratin Treatment',   category: 'hair',      price: 'Rs. 8,000 - 15,000', priceNum: 8000, duration: '120 min', durationMin: 120, salonId: 2, description: 'Smoothing keratin treatment for frizz-free hair.',            image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 5,  name: 'Hair Extensions',     category: 'hair',      price: 'Rs. 6,000 - 15,000', priceNum: 6000, duration: '90 min',  durationMin: 90,  salonId: 5, description: 'Premium hair extensions for length and volume.',              image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 6,  name: 'Blow Dry & Styling',  category: 'hair',      price: 'Rs. 800 - 2,000',    priceNum: 800,  duration: '30 min',  durationMin: 30,  salonId: 1, description: 'Professional blow-dry and styling for any occasion.',         image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80', popular: false },

    // Makeup
    { id: 7,  name: 'Bridal Makeup',       category: 'makeup',    price: 'Rs. 25,000 - 60,000', priceNum: 25000, duration: '120 min', durationMin: 120, salonId: 3, description: 'Complete bridal makeup with premium products and airbrush.', image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 8,  name: 'Party Makeup',        category: 'makeup',    price: 'Rs. 6,000 - 15,000',  priceNum: 6000, duration: '60 min',  durationMin: 60,  salonId: 5, description: 'Glamorous makeup for parties, weddings, and events.',         image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 9,  name: 'Airbrush Makeup',     category: 'makeup',    price: 'Rs. 8,000 - 25,000',  priceNum: 8000, duration: '90 min',  durationMin: 90,  salonId: 3, description: 'Flawless airbrush makeup for a perfect finish.',              image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 10, name: 'Everyday Makeup',     category: 'makeup',    price: 'Rs. 3,000 - 6,000',   priceNum: 3000, duration: '45 min',  durationMin: 45,  salonId: 7, description: 'Natural everyday makeup for work or casual outings.',         image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80', popular: false },

    // Skin
    { id: 11, name: 'Facial & Skin Care',  category: 'skin',      price: 'Rs. 2,500 - 6,000',  priceNum: 2500, duration: '50 min',  durationMin: 50,  salonId: 6, description: 'Deep cleansing, exfoliating, and rejuvenating facial.',       image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 12, name: 'Chemical Peel',       category: 'skin',      price: 'Rs. 5,000 - 12,000', priceNum: 5000, duration: '60 min',  durationMin: 60,  salonId: 6, description: 'Advanced chemical peel for skin rejuvenation.',               image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 13, name: 'Microdermabrasion',   category: 'skin',      price: 'Rs. 4,000 - 8,000',  priceNum: 4000, duration: '45 min',  durationMin: 45,  salonId: 4, description: 'Skin resurfacing treatment for a youthful glow.',             image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 14, name: 'Skin Whitening',      category: 'skin',      price: 'Rs. 3,000 - 7,000',  priceNum: 3000, duration: '50 min',  durationMin: 50,  salonId: 8, description: 'Skin brightening and whitening treatment.',                   image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80', popular: false },

    // Nails
    { id: 15, name: 'Manicure',            category: 'nails',     price: 'Rs. 800 - 1,500',    priceNum: 800,  duration: '30 min',  durationMin: 30,  salonId: 6, description: 'Professional nail care, shaping, and polish application.',    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 16, name: 'Pedicure',            category: 'nails',     price: 'Rs. 1,200 - 2,500',  priceNum: 1200, duration: '40 min',  durationMin: 40,  salonId: 8, description: 'Complete foot care, exfoliation, and nail treatment.',        image: 'https://images.unsplash.com/photo-1575998280588-81f5217c1ace?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 17, name: 'Nail Art',            category: 'nails',     price: 'Rs. 1,500 - 3,000',  priceNum: 1500, duration: '45 min',  durationMin: 45,  salonId: 7, description: 'Creative nail art designs and patterns.',                    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 18, name: 'Gel Nails',           category: 'nails',     price: 'Rs. 2,500 - 5,000',  priceNum: 2500, duration: '60 min',  durationMin: 60,  salonId: 6, description: 'Long-lasting gel nail application and design.',              image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80', popular: false },

    // Spa
    { id: 19, name: 'Spa & Massage',       category: 'spa',       price: 'Rs. 3,500 - 8,000',  priceNum: 3500, duration: '60 min',  durationMin: 60,  salonId: 6, description: 'Relaxing full-body massage and spa therapy.',                image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 20, name: 'Lashes & Brows',      category: 'spa',       price: 'Rs. 2,000 - 5,000',  priceNum: 2000, duration: '40 min',  durationMin: 40,  salonId: 7, description: 'Professional lash extensions and brow shaping.',              image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 21, name: 'Body Scrub',          category: 'spa',       price: 'Rs. 3,000 - 6,000',  priceNum: 3000, duration: '45 min',  durationMin: 45,  salonId: 8, description: 'Exfoliating body scrub with natural ingredients.',           image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 22, name: 'Body Wrap',           category: 'spa',       price: 'Rs. 4,000 - 8,000',  priceNum: 4000, duration: '60 min',  durationMin: 60,  salonId: 3, description: 'Detoxifying body wrap for skin nourishment.',                image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80', popular: false },

    // Bridal
    { id: 23, name: 'Bridal Package',      category: 'bridal',    price: 'Rs. 50,000 - 100,000', priceNum: 50000, duration: '180 min', durationMin: 180, salonId: 3, description: 'Complete bridal package: makeup, hair, nails, and spa.',   image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 24, name: 'Bridal Hair',         category: 'bridal',    price: 'Rs. 8,000 - 20,000',  priceNum: 8000, duration: '90 min',  durationMin: 90,  salonId: 5, description: 'Special bridal hairstyling with accessories.',               image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 25, name: 'Mehndi Design',       category: 'bridal',    price: 'Rs. 3,000 - 8,000',   priceNum: 3000, duration: '60 min',  durationMin: 60,  salonId: 7, description: 'Traditional henna mehndi designs for hands and feet.',      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 26, name: 'Bridal Trial',        category: 'bridal',    price: 'Rs. 10,000 - 25,000', priceNum: 10000, duration: '90 min', durationMin: 90,  salonId: 3, description: 'Trial session for bridal makeup and hair.',                  image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80', popular: false },

    // Waxing
    { id: 27, name: 'Full Body Waxing',    category: 'waxing',    price: 'Rs. 3,000 - 6,000',   priceNum: 3000, duration: '60 min',  durationMin: 60,  salonId: 6, description: 'Complete body waxing with premium products.',                image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 28, name: 'Bikini Waxing',       category: 'waxing',    price: 'Rs. 1,500 - 3,000',   priceNum: 1500, duration: '30 min',  durationMin: 30,  salonId: 8, description: 'Gentle bikini waxing for smooth skin.',                     image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 29, name: 'Underarm Waxing',     category: 'waxing',    price: 'Rs. 500 - 1,000',     priceNum: 500,  duration: '15 min',  durationMin: 15,  salonId: 6, description: 'Quick and gentle underarm waxing.',                          image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 30, name: 'Facial Waxing',       category: 'waxing',    price: 'Rs. 800 - 1,500',     priceNum: 800,  duration: '20 min',  durationMin: 20,  salonId: 6, description: 'Facial waxing including upper lip, chin, and cheeks.',       image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80', popular: false },

    // Threading
    { id: 31, name: 'Eyebrow Threading',   category: 'threading', price: 'Rs. 300 - 600',       priceNum: 300,  duration: '15 min',  durationMin: 15,  salonId: 7, description: 'Perfect eyebrow shaping with precision threading.',          image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80', popular: true  },
    { id: 32, name: 'Upper Lip Threading', category: 'threading', price: 'Rs. 200 - 400',       priceNum: 200,  duration: '10 min',  durationMin: 10,  salonId: 7, description: 'Quick and gentle upper lip threading.',                      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80', popular: false },
    { id: 33, name: 'Full Face Threading', category: 'threading', price: 'Rs. 800 - 1,500',     priceNum: 800,  duration: '30 min',  durationMin: 30,  salonId: 7, description: 'Complete facial threading for smooth skin.',                 image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80', popular: false }
  ];

  // =============================================================
  // 5. POPULAR SERVICES (showcase)
  // =============================================================

  const popularServices = [
    { name: 'Bridal Makeup', icon: 'fa-ring',        price: 'From Rs. 25,000', match: 'Bridal Makeup' },
    { name: 'Hair Color',    icon: 'fa-palette',     price: 'From Rs. 4,000',  match: 'Hair Color' },
    { name: 'Facial',        icon: 'fa-face-smile',  price: 'From Rs. 2,500',  match: 'Facial' },
    { name: 'Nail Art',      icon: 'fa-paintbrush',  price: 'From Rs. 1,500',  match: 'Nail Art' },
    { name: 'Lashes & Brows',icon: 'fa-eye',         price: 'From Rs. 2,000',  match: 'Lashes' },
    { name: 'Spa & Massage', icon: 'fa-spa',         price: 'From Rs. 3,500',  match: 'Spa' }
  ];

  // =============================================================
  // 6. DOM ELEMENTS
  // =============================================================

  const servicesGrid = document.getElementById('servicesGrid');
  const popularGrid = document.getElementById('popularGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadMoreContainer = document.getElementById('loadMoreContainer');
  const resultsCountEl = document.getElementById('servicesResultsCount');
  const dynamicCaption = document.getElementById('dynamicCaption');
  const sortByEl = document.getElementById('serviceSortBy');
  const clearAllBtn = document.getElementById('clearAllServiceFilters');
  const applyServiceFiltersBtn = document.getElementById('applyServiceFilters');
  const resetServiceFiltersBtn = document.getElementById('resetServiceFilters');
  const searchInput = document.getElementById('servicesSearchInput');
  const searchBtn = document.getElementById('servicesSearchBtn');
  const mobileFilterToggle = document.getElementById('mobileFilterToggle');
  const servicesSidebar = document.getElementById('servicesSidebar');
  const serviceTypeFiltersEl = document.getElementById('serviceTypeFilters');

  // =============================================================
  // 7. STATE
  // =============================================================

  const PAGE_SIZE = 6;
  let visibleCount = PAGE_SIZE;
  let filteredServices = [...servicesData];
  let isLoading = false;

  // =============================================================
  // 8. RENDER SERVICE TYPE CHECKBOXES (same as Salons sidebar)
  // =============================================================

  if (serviceTypeFiltersEl) {
    serviceTypeFiltersEl.innerHTML = MASTER_SERVICES.map(svc => `
      <label class="sidebar-checkbox">
        <input type="checkbox" name="serviceType" value="${svc.id}" />
        <span>${svc.name}</span>
      </label>
    `).join('');
  }

  // =============================================================
  // 8b. SERVICES DROPDOWN BUILDER (Services page)
  //     Mirrors the home-page dropdown:
  //     - label is exactly "Services"
  //     - rows show Name — Price — Duration
  //     - Price falls back to "—" when empty
  //     - Duration is hidden when empty
  //     - Rows carry data-book-salon + data-book-service
  //     - Closed by default
  // =============================================================

  function buildServicesDropdownHTML(salon, currentServiceId) {
    if (!salon || !Array.isArray(salon.servicesOffered) || salon.servicesOffered.length === 0) {
      return '';
    }

    const excludeId = currentServiceId || null;

    const list = salon.servicesOffered.filter(svc => svc.id !== excludeId);
    if (list.length === 0) return '';

    const rows = list.map(svc => {
      const priceTxt = svc.price ? svc.price : '—';
      const durTxt = svc.duration ? svc.duration : '';
      return `
        <li class="services-dd__item"
            data-book-salon="${salon.id}"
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

  // =============================================================
  // 9. FILTER HELPERS
  // =============================================================

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
      .map(el => el.value);
  }

  function getSelectedCategory() {
    const checked = document.querySelector('input[name="serviceCategory"]:checked');
    return checked ? checked.value : 'all';
  }

  function getSalon(salonId) {
    return salonsData.find(s => s.id === salonId);
  }

  function getFilteredServices() {
    let result = [...servicesData];

    // 1. Search
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    if (query) {
      result = result.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query)
      );
    }

    // 2. Category
    const category = getSelectedCategory();
    if (category !== 'all') {
      result = result.filter(s => s.category === category);
    }

    // 3. Specific Services (master services checklist — same behaviour as Salons sidebar)
    const serviceTypes = getCheckedValues('serviceType');
    if (serviceTypes.length > 0) {
      result = result.filter(s => {
        const masterId = SERVICE_TO_MASTER[s.id];
        return masterId && serviceTypes.includes(masterId);
      });
    }

    // 4. Price
    const priceFilters = getCheckedValues('priceFilter');
    if (priceFilters.length > 0) {
      result = result.filter(s => {
        return priceFilters.some(range => {
          if (range === 'under-2000') return s.priceNum < 2000;
          if (range === '2000-5000') return s.priceNum >= 2000 && s.priceNum <= 5000;
          if (range === '5000-10000') return s.priceNum > 5000 && s.priceNum <= 10000;
          if (range === 'above-10000') return s.priceNum > 10000;
          return false;
        });
      });
    }

    // 5. Duration
    const durationFilters = getCheckedValues('durationFilter');
    if (durationFilters.length > 0) {
      result = result.filter(s => {
        return durationFilters.some(range => {
          if (range === 'under-30') return s.durationMin < 30;
          if (range === '30-60') return s.durationMin >= 30 && s.durationMin <= 60;
          if (range === '60-120') return s.durationMin > 60 && s.durationMin <= 120;
          if (range === 'above-120') return s.durationMin > 120;
          return false;
        });
      });
    }

    // 6. Popular
    const popularFilters = getCheckedValues('popularFilter');
    if (popularFilters.includes('popular')) {
      result = result.filter(s => s.popular === true);
    }

    // 7. Sort
    const sort = sortByEl ? sortByEl.value : 'recommended';
    switch (sort) {
      case 'popular':
        result.sort((a, b) => (b.popular === true) - (a.popular === true));
        break;
      case 'price-low':
        result.sort((a, b) => a.priceNum - b.priceNum);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceNum - a.priceNum);
        break;
      case 'duration-short':
        result.sort((a, b) => a.durationMin - b.durationMin);
        break;
      default:
        break;
    }

    return result;
  }

  // =============================================================
  // 10. CAPTION LOGIC
  // =============================================================

  function updateCaption() {
    if (!dynamicCaption) return;

    const query = searchInput ? searchInput.value.trim() : '';

    if (query) {
      dynamicCaption.textContent = `Showing results for "${query}"`;
      return;
    }

    const category = getSelectedCategory();
    const labels = {
      'all': 'Explore All Services',
      'hair': 'Explore Hair Services',
      'makeup': 'Explore Makeup Services',
      'skin': 'Explore Skin & Facial Services',
      'nails': 'Explore Nails Services',
      'spa': 'Explore Spa & Wellness Services',
      'bridal': 'Explore Bridal Services',
      'waxing': 'Explore Waxing Services',
      'threading': 'Explore Threading Services'
    };
    dynamicCaption.textContent = labels[category] || 'Explore All Services';
  }

  // =============================================================
  // 11. RENDER SERVICES
  // =============================================================

  function buildServiceCardHTML(service) {
    const salon = getSalon(service.salonId);
    const salonName = salon ? salon.name : 'PakBeauty360 Salon';
    const salonLocation = salon ? salon.location : '';
    const salonRating = salon ? salon.rating : '—';
    const salonReviews = salon ? salon.reviews : 0;
    const categoryLabel = service.category.charAt(0).toUpperCase() + service.category.slice(1);

    // Determine the master ID for this service so we can exclude it from the dropdown
    const currentMasterId = SERVICE_TO_MASTER[service.id] || null;

    // Build the Services dropdown (placed above View Salon / Book Online)
    const servicesDropdown = buildServicesDropdownHTML(salon, currentMasterId);

    return `
      <article class="service-card" data-id="${service.id}" data-salon-id="${service.salonId}">
        <div class="service-img-wrapper">
          <img
            src="${service.image}"
            alt="${service.name} at ${salonName}"
            class="service-img"
            loading="lazy"
            width="400"
            height="300"
          />
          ${service.popular ? '<span class="popular-badge">🔥 Popular</span>' : ''}
        </div>
        <div class="service-info">
          <span class="category-badge">${categoryLabel}</span>
          <span class="name">${service.name}</span>
          <p class="description">${service.description}</p>

          <div class="service-salon-row">
            <i class="fas fa-store"></i>
            <span class="service-salon-name">${salonName}</span>
          </div>
          <div class="service-salon-meta">
            <span class="service-salon-location"><i class="fas fa-location-dot"></i> ${salonLocation}</span>
            <span class="service-salon-rating"><b>★</b> ${salonRating} (${salonReviews})</span>
          </div>

          <div class="service-bottom">
            <span class="price">${service.price}</span>
            <span class="duration"><i class="fas fa-clock" aria-hidden="true"></i> ${service.duration}</span>
          </div>

          ${servicesDropdown}

          <div class="service-card-actions">
            <button class="action-btn view-salon-btn" data-view-salon="${service.salonId}">
              <i class="fas fa-user"></i> View Salon
            </button>
            <button class="action-btn book-online-btn" data-book-service="${service.id}" data-book-salon="${service.salonId}">
              <i class="fas fa-calendar-plus"></i> Book Online
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderServices() {
    filteredServices = getFilteredServices();
    visibleCount = PAGE_SIZE;

    updateCaption();
    updateCount();
    renderCurrentPage();
  }

  function renderCurrentPage() {
    const visible = filteredServices.slice(0, visibleCount);

    if (visible.length === 0) {
      servicesGrid.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-search"></i>
          <h3>No services found</h3>
          <p>Try adjusting your filters or search terms.</p>
          <button class="empty-clear-btn" id="emptyClearBtn">
            <i class="fas fa-undo"></i> Clear All Filters
          </button>
        </div>
      `;
      const emptyClearBtn = document.getElementById('emptyClearBtn');
      if (emptyClearBtn) emptyClearBtn.addEventListener('click', clearAllFilters);

      if (loadMoreContainer) loadMoreContainer.style.display = 'none';
      return;
    }

    servicesGrid.innerHTML = visible.map(buildServiceCardHTML).join('');

    // Load more visibility
    if (loadMoreContainer && loadMoreBtn) {
      if (visibleCount >= filteredServices.length) {
        loadMoreContainer.style.display = 'none';
      } else {
        loadMoreContainer.style.display = 'block';
        loadMoreBtn.style.display = 'inline-flex';
        loadMoreBtn.disabled = false;
        loadMoreBtn.classList.remove('loading');
        const txt = loadMoreBtn.querySelector('.btn-text');
        if (txt) txt.textContent = 'Load More Services';
      }
    }
  }

  function updateCount() {
    if (!resultsCountEl) return;
    const total = filteredServices.length;
    resultsCountEl.innerHTML = `Showing <strong>${total}</strong> service${total !== 1 ? 's' : ''}`;
  }

  // =============================================================
  // 12. LOAD MORE
  // =============================================================

  function loadMoreServices() {
    if (isLoading) return;
    if (visibleCount >= filteredServices.length) return;

    isLoading = true;
    if (loadMoreBtn) {
      loadMoreBtn.disabled = true;
      loadMoreBtn.classList.add('loading');
      const txt = loadMoreBtn.querySelector('.btn-text');
      if (txt) txt.textContent = 'Loading...';
    }

    setTimeout(function() {
      visibleCount += PAGE_SIZE;
      renderCurrentPage();
      isLoading = false;
    }, 500);
  }

  // =============================================================
  // 13. CLEAR / APPLY / RESET FILTERS
  // =============================================================

  function clearAllFilters() {
    document.querySelectorAll('input[name="serviceCategory"]').forEach(r => {
      r.checked = (r.value === 'all');
    });
    document.querySelectorAll('input[name="serviceType"], input[name="priceFilter"], input[name="durationFilter"], input[name="popularFilter"]')
      .forEach(cb => { cb.checked = false; });
    if (searchInput) searchInput.value = '';
    if (sortByEl) sortByEl.value = 'recommended';

    renderServices();
    window.showToast?.('All filters cleared ✅');
  }

  function resetFilters() {
    if (searchInput) searchInput.value = '';
    if (sortByEl) sortByEl.value = 'recommended';
    document.querySelectorAll('input[name="serviceCategory"]').forEach(r => {
      r.checked = (r.value === 'all');
    });
    document.querySelectorAll('input[name="serviceType"], input[name="priceFilter"], input[name="durationFilter"], input[name="popularFilter"]')
      .forEach(cb => { cb.checked = false; });

    renderServices();
    window.showToast?.('Filters reset ✅');
  }

  if (applyServiceFiltersBtn) {
    applyServiceFiltersBtn.addEventListener('click', function() {
      renderServices();
      window.showToast?.('Filters applied successfully ✅');
    });
  }

  if (resetServiceFiltersBtn) {
    resetServiceFiltersBtn.addEventListener('click', resetFilters);
  }

  // =============================================================
  // 14. POPULAR SERVICES (unchanged)
  // =============================================================

  function renderPopularServices() {
    if (!popularGrid) return;

    popularGrid.innerHTML = popularServices.map(item => `
      <div class="popular-item" data-service="${item.match}">
        <div class="icon">
          <i class="fas ${item.icon}" aria-hidden="true"></i>
        </div>
        <h4>${item.name}</h4>
        <span>${item.price}</span>
        <span class="price-tag">Book Now</span>
      </div>
    `).join('');

    document.querySelectorAll('.popular-item').forEach(item => {
      item.addEventListener('click', function() {
        const match = this.dataset.service;
        if (searchInput) {
          searchInput.value = match;
        }
        document.querySelectorAll('input[name="serviceCategory"]').forEach(r => {
          r.checked = (r.value === 'all');
        });
        document.querySelectorAll('input[name="serviceType"]').forEach(cb => {
          cb.checked = false;
        });
        renderServices();

        const grid = document.getElementById('servicesGrid');
        if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });

        window.showToast?.(`Showing "${match}" services`);
      });
    });
  }

  // =============================================================
  // 15. EVENT LISTENERS — Filters
  // =============================================================

  document.querySelectorAll('input[name="serviceCategory"]').forEach(r => {
    r.addEventListener('change', renderServices);
  });

  document.querySelectorAll('input[name="serviceType"], input[name="priceFilter"], input[name="durationFilter"], input[name="popularFilter"]')
    .forEach(cb => {
      cb.addEventListener('change', renderServices);
    });

  if (sortByEl) {
    sortByEl.addEventListener('change', renderServices);
  }

  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', clearAllFilters);
  }

  // =============================================================
  // 16. SEARCH
  // =============================================================

  function performSearch() {
    renderServices();
    const grid = document.getElementById('servicesGrid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (searchBtn) searchBtn.addEventListener('click', performSearch);
  if (searchInput) {
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        performSearch();
      }
    });
  }

  // =============================================================
  // 17. LOAD MORE
  // =============================================================

  if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMoreServices);

  // =============================================================
  // 18. SERVICE CARD ACTIONS (View Salon + Book Online)
  // =============================================================

  document.addEventListener('click', function(e) {
    const viewSalonBtn = e.target.closest('[data-view-salon]');
    if (viewSalonBtn) {
      e.preventDefault();
      const salonId = parseInt(viewSalonBtn.dataset.viewSalon);
      const salon = getSalon(salonId);
      if (salon) {
        window.showToast?.(`Opening ${salon.name}...`);
        setTimeout(() => {
          window.location.href = `profile.html?id=${salonId}`;
        }, 400);
      }
      return;
    }

    const bookBtn = e.target.closest('[data-book-service]');
    if (bookBtn) {
      // Ignore clicks that came from the Services dropdown rows — those
      // are handled by their own dedicated listener below.
      if (bookBtn.classList.contains('services-dd__item')) return;

      e.preventDefault();
      const serviceId = parseInt(bookBtn.dataset.bookService);
      const salonId = parseInt(bookBtn.dataset.bookSalon);
      openBookingModal(salonId, serviceId);
      return;
    }
  });

  // =============================================================
  // 18b. SERVICES DROPDOWN — toggle + row click
  // =============================================================

  document.addEventListener('click', function(e) {
    // Toggle open/close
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

    // Row click → open booking modal for the same salon + clicked service
    const row = e.target.closest('.services-dd__item[data-book-service]');
    if (row) {
      e.preventDefault();
      e.stopPropagation();

      const salonId = parseInt(row.dataset.bookSalon, 10);
      const serviceId = row.dataset.bookService; // string master ID
      if (isNaN(salonId)) return;

      openBookingModal(salonId, serviceId);
      return;
    }
  });

  // Keyboard support (Enter/Space) for dropdown rows
  document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('.services-dd__item[data-book-service]');
    if (!row) return;
    e.preventDefault();
    e.stopPropagation();

    const salonId = parseInt(row.dataset.bookSalon, 10);
    const serviceId = row.dataset.bookService;
    if (isNaN(salonId)) return;

    openBookingModal(salonId, serviceId);
  });

  // =============================================================
  // 19. BOOKING MODAL LOGIC (uses the EXISTING form — unchanged)
  //     UPDATED: accepts both numeric IDs (from the main Book Online
  //     button) and string master IDs (from the dropdown).
  //     Preselection now runs inside requestAnimationFrame().
  // =============================================================

  const BOOKING_ADVANCE = 500;
  const PLATFORM_FEE = 199;
  const BOOKING_STORAGE_KEY = 'pakbeauty_bookings';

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

  let currentBookingSalon = null;
  let uploadedBookingFile = null;
  let currentBookingFormData = null;

  function hasExistingBookings() {
    try {
      const existing = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]');
      return existing.length > 0;
    } catch (err) {
      return false;
    }
  }

  function openBookingModal(salonId, serviceId) {
    if (!bookingModalOverlay) return;

    currentBookingSalon = getSalon(parseInt(salonId));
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
      const offered = Array.isArray(currentBookingSalon.servicesOffered)
        ? currentBookingSalon.servicesOffered
        : [];

      offered.forEach(svc => {
        // Supports both object form { id, name, ... } and plain string IDs
        if (typeof svc === 'string') {
          const master = MASTER_SERVICES.find(m => m.id === svc);
          options += `<option value="${svc}">${master ? master.name : svc}</option>`;
        } else {
          options += `<option value="${svc.id}">${svc.name}</option>`;
        }
      });

      bookingService.innerHTML = options;

      // Resolve the master ID from the incoming serviceId
      let resolvedMasterId = null;

      if (serviceId != null && serviceId !== '') {
        const asString = String(serviceId);

        // Case 1: incoming value is already a valid string master ID
        if (MASTER_SERVICES.some(m => m.id === asString)) {
          resolvedMasterId = asString;
        } else {
          // Case 2: numeric ID from servicesData — use existing mapping
          const asNum = parseInt(serviceId, 10);
          if (!isNaN(asNum)) {
            const mapped = SERVICE_TO_MASTER[asNum];
            if (mapped && MASTER_SERVICES.some(m => m.id === mapped)) {
              resolvedMasterId = mapped;
            }
          }
        }
      }

      // Preselect after the options are painted
      if (resolvedMasterId) {
        requestAnimationFrame(function() {
          const match = Array.from(bookingService.options).some(o => o.value === resolvedMasterId);
          if (match) {
            bookingService.value = resolvedMasterId;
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
          const stored = JSON.parse(localStorage.getItem('pakbeauty_notifications') || '[]');
          stored.unshift(confirmedNotif);
          localStorage.setItem('pakbeauty_notifications', JSON.stringify(stored));
        } catch (err) {}

        window.showToast?.(`✅ Your booking at ${salonName} is CONFIRMED!`);
      }, 10000);

      setTimeout(() => closeBookingModal(), 5000);
    });
  }

  // =============================================================
  // 20. MOBILE FILTER TOGGLE
  // =============================================================

  if (mobileFilterToggle && servicesSidebar) {
    mobileFilterToggle.addEventListener('click', function() {
      const isOpen = servicesSidebar.classList.toggle('open');
      this.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // =============================================================
  // 21. INITIAL RENDER
  // =============================================================

  renderServices();
  renderPopularServices();

})();