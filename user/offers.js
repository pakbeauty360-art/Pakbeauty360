/* ============================================================
   OFFERS.JS — Offers Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 0. CONFIG
  // =============================================================

  const PLATFORM_FEE = 199;
  const PAGE_SIZE = 12;

  // =============================================================
  // 1. OFFERS DATA (Extended with new fields — backward compatible)
  // =============================================================

  const offersData = [
    {
      id: 1,
      title: '20% Off Your First Visit',
      serviceName: 'Full Salon Services',
      category: 'new-customer',
      city: 'lahore',
      area: 'dha',
      salon: 'Envy Salon & Spa',
      location: 'DHA Phase 6, Lahore',
      description: 'Enjoy 20% off on all services on your first visit to Envy Salon & Spa.',
      discount: '20% OFF',
      discountPercent: 20,
      code: 'ENVY20',
      originalPrice: 'Rs. 5,000',
      discountedPrice: 'Rs. 4,000',
      originalPriceNum: 5000,
      discountedPriceNum: 4000,
      salonOfferPriceNum: null,
      advancePayment: 500,
      expiryTime: '30 Sep 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
      expires: '2026-09-30',
      validFrom: '2026-09-01',
      validUntil: '2026-09-30',
      popular: true,
      featured: true,
      rating: 4.8,
      services: ['Haircut & Styling', 'Hair Color', 'Hair Treatment', 'Facial', 'Threading', 'Head Massage'],
      offerType: 'salon',
      isFlashDeal: true,
      isExclusive: false,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      availableTimes: ['10:00 AM', '12:00 PM', '03:00 PM', '06:00 PM'],
      terms: [
        'Advance booking required',
        'Cannot be combined with other promotions',
        'Valid for first-time customers only',
        'One offer per customer'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment. Cancellations within 4 hours may not be refunded.'
    },
    {
      id: 2,
      title: 'Bridal Package Special',
      serviceName: 'Complete Bridal Package',
      category: 'bridal',
      city: 'lahore',
      area: 'gulberg',
      salon: "Nabila's Salon",
      location: 'Gulberg, Lahore',
      description: 'Complete bridal package including makeup, hair, and nails at a special price.',
      discount: '15% OFF',
      discountPercent: 15,
      code: 'BRIDE15',
      originalPrice: 'Rs. 50,000',
      discountedPrice: 'Rs. 42,500',
      originalPriceNum: 50000,
      discountedPriceNum: 42500,
      salonOfferPriceNum: null,
      advancePayment: 3000,
      expiryTime: '15 Oct 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80',
      expires: '2026-10-15',
      validFrom: '2026-09-01',
      validUntil: '2026-10-15',
      popular: true,
      featured: false,
      rating: 4.9,
      services: ['Bridal Makeup', 'Bridal Hair Styling', 'Mehndi Design', 'Facial', 'Manicure', 'Pedicure', 'Full Body Waxing'],
      offerType: 'package',
      isFlashDeal: false,
      isExclusive: false,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      availableTimes: ['11:00 AM', '02:00 PM', '05:00 PM'],
      terms: [
        'Advance booking required at least 7 days in advance',
        '50% advance payment required for bridal bookings',
        'Cannot be combined with other promotions',
        'Trial session included'
      ],
      cancellation: 'Free cancellation up to 7 days before the event. Cancellations within 7 days may not be refunded.'
    },
    {
      id: 3,
      title: 'Summer Spa Package',
      serviceName: 'Spa & Body Treatment',
      category: 'massage',
      city: 'karachi',
      area: 'clifton',
      salon: 'Radiance Salon',
      location: 'Clifton, Karachi',
      description: 'Relax with our summer spa package including facial, massage, and body scrub.',
      discount: '25% OFF',
      discountPercent: 25,
      code: 'SUMMER25',
      originalPrice: 'Rs. 8,000',
      discountedPrice: 'Rs. 6,000',
      originalPriceNum: 8000,
      discountedPriceNum: 6000,
      salonOfferPriceNum: null,
      advancePayment: 800,
      expiryTime: '30 Nov 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      expires: '2026-11-30',
      validFrom: '2026-09-01',
      validUntil: '2026-11-30',
      popular: false,
      featured: false,
      rating: 4.7,
      services: ['Body Massage', 'Facial', 'Body Polisher', 'Head Massage', 'Steam Bath'],
      offerType: 'seasonal',
      isFlashDeal: true,
      isExclusive: false,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      availableTimes: ['11:00 AM', '01:00 PM', '04:00 PM', '07:00 PM'],
      terms: [
        'Advance booking required',
        'Cannot be combined with other promotions',
        'Valid for weekday bookings only'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    },
    {
      id: 4,
      title: 'Hair Color Special',
      serviceName: 'Premium Hair Coloring',
      category: 'hair',
      city: 'islamabad',
      area: 'f-7',
      salon: 'Glamour Studio',
      location: 'F-7 Markaz, Islamabad',
      description: 'Get premium hair coloring services at a special discounted rate.',
      discount: '30% OFF',
      discountPercent: 30,
      code: 'COLOR30',
      originalPrice: 'Rs. 12,000',
      discountedPrice: 'Rs. 8,400',
      originalPriceNum: 12000,
      discountedPriceNum: 8400,
      salonOfferPriceNum: null,
      advancePayment: 1000,
      expiryTime: '15 Sep 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      expires: '2026-09-15',
      validFrom: '2026-09-01',
      validUntil: '2026-09-15',
      popular: false,
      featured: false,
      rating: 4.8,
      services: ['Hair Color', 'Hair Treatment', 'Hair Blowdry'],
      offerType: 'salon',
      isFlashDeal: true,
      isExclusive: false,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      availableTimes: ['10:00 AM', '12:00 PM', '03:00 PM'],
      terms: [
        'Advance booking required',
        'Not valid on public holidays'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    },
    {
      id: 5,
      title: 'Nail Art & Manicure Combo',
      serviceName: 'Manicure + Nail Art',
      category: 'nails',
      city: 'lahore',
      area: 'model-town',
      salon: 'Sabs The Salon',
      location: 'Model Town, Lahore',
      description: 'Get manicure + nail art at a special combo price. Perfect for a pamper session.',
      discount: 'Rs. 500 OFF',
      discountPercent: 20,
      code: 'NAIL500',
      originalPrice: 'Rs. 2,500',
      discountedPrice: 'Rs. 2,000',
      originalPriceNum: 2500,
      discountedPriceNum: 2000,
      salonOfferPriceNum: 2200,
      advancePayment: 300,
      expiryTime: '10 Sep 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
      expires: '2026-09-10',
      validFrom: '2026-09-01',
      validUntil: '2026-09-10',
      popular: true,
      featured: false,
      rating: 4.6,
      services: ['Manicure', 'Pedicure', 'Nail Art', 'Acrylic Nail'],
      offerType: 'package',
      isFlashDeal: false,
      isExclusive: true,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      availableTimes: ['10:00 AM', '01:00 PM', '04:00 PM', '06:00 PM'],
      terms: [
        'Advance booking recommended',
        'Combo must be booked together',
        'Design selection from standard catalog'
      ],
      cancellation: 'Free cancellation up to 2 hours before appointment.'
    },
    {
      id: 6,
      title: 'Lashes & Brows Deal',
      serviceName: 'Lash Extensions + Brow Shaping',
      category: 'skincare',
      city: 'karachi',
      area: 'dha',
      salon: 'Blush Beauty Lounge',
      location: 'DHA Phase 5, Karachi',
      description: 'Get lash extensions and brow shaping at a discounted price.',
      discount: 'Rs. 1,000 OFF',
      discountPercent: 25,
      code: 'LASH1000',
      originalPrice: 'Rs. 4,000',
      discountedPrice: 'Rs. 3,000',
      originalPriceNum: 4000,
      discountedPriceNum: 3000,
      salonOfferPriceNum: null,
      advancePayment: 500,
      expiryTime: '20 Sep 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80',
      expires: '2026-09-20',
      validFrom: '2026-09-01',
      validUntil: '2026-09-20',
      popular: false,
      featured: false,
      rating: 4.7,
      services: ['Threading', 'Lash Extensions', 'Brow Shaping'],
      offerType: 'salon',
      isFlashDeal: true,
      isExclusive: false,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      availableTimes: ['11:00 AM', '02:00 PM', '05:00 PM'],
      terms: [
        'Advance booking required',
        'Patch test required for lash extensions'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    },
    {
      id: 7,
      title: 'Facial & Skin Care Package',
      serviceName: 'Facial & Skin Care',
      category: 'skincare',
      city: 'islamabad',
      area: 'f-7',
      salon: 'Pure Beauty Spa',
      location: 'Blue Area, Islamabad',
      description: 'Complete facial and skin care package with premium products.',
      discount: '20% OFF',
      discountPercent: 20,
      code: 'FACIAL20',
      originalPrice: 'Rs. 6,000',
      discountedPrice: 'Rs. 4,800',
      originalPriceNum: 6000,
      discountedPriceNum: 4800,
      salonOfferPriceNum: 5500,
      advancePayment: 600,
      expiryTime: '01 Oct 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      expires: '2026-10-01',
      validFrom: '2026-09-01',
      validUntil: '2026-10-01',
      popular: false,
      featured: false,
      rating: 4.6,
      services: ['Facial', 'Face Cleanup', 'Skin Polisher', 'Head Massage'],
      offerType: 'package',
      isFlashDeal: false,
      isExclusive: true,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      availableTimes: ['10:00 AM', '01:00 PM', '04:00 PM'],
      terms: [
        'Advance booking required',
        'Skin consultation included',
        'Not valid on public holidays'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    },
    {
      id: 8,
      title: 'Winter Glow Package',
      serviceName: 'Winter Glow Treatment',
      category: 'skincare',
      city: 'lahore',
      area: 'johar-town',
      salon: 'Aura Salon & Spa',
      location: 'Bahria Town, Lahore',
      description: 'Get ready for winter with our glow package including facial, body scrub, and massage.',
      discount: 'Rs. 1,500 OFF',
      discountPercent: 20,
      code: 'GLOW15',
      originalPrice: 'Rs. 7,500',
      discountedPrice: 'Rs. 6,000',
      originalPriceNum: 7500,
      discountedPriceNum: 6000,
      salonOfferPriceNum: 6800,
      advancePayment: 700,
      expiryTime: '30 Nov 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      expires: '2026-11-30',
      validFrom: '2026-09-15',
      validUntil: '2026-11-30',
      popular: false,
      featured: false,
      rating: 4.7,
      services: ['Facial', 'Body Polisher', 'Body Massage', 'Head Massage'],
      offerType: 'seasonal',
      isFlashDeal: false,
      isExclusive: true,
      availableDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      availableTimes: ['11:00 AM', '02:00 PM', '05:00 PM'],
      terms: [
        'Advance booking required',
        'Seasonal offer — valid September to November only'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    },
    {
      id: 9,
      title: 'Bridal Hair Styling',
      serviceName: 'Bridal Hair Styling',
      category: 'bridal',
      city: 'karachi',
      area: 'dha',
      salon: 'Lush Beauty Bar',
      location: 'Gulshan-e-Iqbal, Karachi',
      description: 'Professional bridal hair styling with accessories at a special price.',
      discount: 'Rs. 2,000 OFF',
      discountPercent: 13,
      code: 'HAIR2000',
      originalPrice: 'Rs. 15,000',
      discountedPrice: 'Rs. 13,000',
      originalPriceNum: 15000,
      discountedPriceNum: 13000,
      salonOfferPriceNum: null,
      advancePayment: 1500,
      expiryTime: '15 Nov 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
      expires: '2026-11-15',
      validFrom: '2026-09-01',
      validUntil: '2026-11-15',
      popular: false,
      featured: false,
      rating: 4.8,
      services: ['Bridal Hair Styling', 'Hair Extension', 'Hair Treatment', 'Hair Blowdry'],
      offerType: 'salon',
      isFlashDeal: false,
      isExclusive: false,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      availableTimes: ['10:00 AM', '12:00 PM', '03:00 PM', '06:00 PM'],
      terms: [
        'Advance booking required',
        'Trial session recommended',
        'Accessories included in price'
      ],
      cancellation: 'Free cancellation up to 7 days before event.'
    },
    {
      id: 10,
      title: 'New Member Welcome Pack',
      serviceName: 'Welcome Package',
      category: 'new-customer',
      city: 'lahore',
      area: 'dha',
      salon: 'Envy Salon & Spa',
      location: 'DHA Phase 6, Lahore',
      description: 'Welcome pack for new members including a complimentary facial and 15% off all services.',
      discount: '15% OFF + Free Facial',
      discountPercent: 15,
      code: 'WELCOME15',
      originalPrice: 'Rs. 8,000',
      discountedPrice: 'Rs. 6,800',
      originalPriceNum: 8000,
      discountedPriceNum: 6800,
      salonOfferPriceNum: 7500,
      advancePayment: 800,
      expiryTime: '31 Dec 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
      expires: '2026-12-31',
      validFrom: '2026-09-01',
      validUntil: '2026-12-31',
      popular: true,
      featured: false,
      rating: 4.9,
      services: ['Facial', 'Head Massage', 'Threading', 'Face Cleanup'],
      offerType: 'exclusive',
      isFlashDeal: false,
      isExclusive: true,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      availableTimes: ['10:00 AM', '01:00 PM', '04:00 PM'],
      terms: [
        'Valid for new members only',
        'Complimentary facial must be booked with a paid service',
        'One-time use only'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    },
    {
      id: 11,
      title: 'Spa & Massage Day',
      serviceName: 'Full Day Spa Experience',
      category: 'massage',
      city: 'islamabad',
      area: 'f-7',
      salon: 'Glamour Studio',
      location: 'F-7 Markaz, Islamabad',
      description: 'Full day spa experience including massage, facial, and body treatment.',
      discount: 'Rs. 3,000 OFF',
      discountPercent: 20,
      code: 'SPA3000',
      originalPrice: 'Rs. 15,000',
      discountedPrice: 'Rs. 12,000',
      originalPriceNum: 15000,
      discountedPriceNum: 12000,
      salonOfferPriceNum: 13500,
      advancePayment: 1500,
      expiryTime: '15 Oct 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      expires: '2026-10-15',
      validFrom: '2026-09-01',
      validUntil: '2026-10-15',
      popular: false,
      featured: false,
      rating: 4.8,
      services: ['Body Massage', 'Facial', 'Body Polisher', 'Head Massage', 'Steam Bath', 'Manicure', 'Pedicure'],
      offerType: 'package',
      isFlashDeal: false,
      isExclusive: true,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      availableTimes: ['10:00 AM', '01:00 PM', '04:00 PM'],
      terms: [
        'Advance booking required',
        'Full-day booking only',
        'Not valid on public holidays'
      ],
      cancellation: 'Free cancellation up to 24 hours before appointment.'
    },
    {
      id: 12,
      title: 'Weekend Waxing Special',
      serviceName: 'Full Body Waxing',
      category: 'waxing',
      city: 'karachi',
      area: 'dha',
      salon: 'Blush Beauty Lounge',
      location: 'DHA Phase 5, Karachi',
      description: 'Get full-body waxing at a special weekend price.',
      discount: 'Rs. 800 OFF',
      discountPercent: 23,
      code: 'WAX800',
      originalPrice: 'Rs. 3,500',
      discountedPrice: 'Rs. 2,700',
      originalPriceNum: 3500,
      discountedPriceNum: 2700,
      salonOfferPriceNum: null,
      advancePayment: 300,
      expiryTime: '30 Sep 2026, 11:59 PM',
      image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
      expires: '2026-09-30',
      validFrom: '2026-09-01',
      validUntil: '2026-09-30',
      popular: false,
      featured: false,
      rating: 4.6,
      services: ['Full Body Waxing', 'Threading', 'Face Waxing'],
      offerType: 'salon',
      isFlashDeal: true,
      isExclusive: false,
      availableDays: ['Saturday', 'Sunday'],
      availableTimes: ['10:00 AM', '01:00 PM', '04:00 PM', '06:00 PM'],
      terms: [
        'Weekend bookings only',
        'Advance booking recommended',
        'Cannot be combined with other promotions'
      ],
      cancellation: 'Free cancellation up to 4 hours before appointment.'
    }
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const offersGrid = document.getElementById('offersGrid');
  const flashDealsGrid = document.getElementById('flashDealsGrid');
  const flashDealsSection = document.getElementById('flashDealsSection');
  const exclusiveDealsGrid = document.getElementById('exclusiveDealsGrid');
  const exclusiveDealsSection = document.getElementById('exclusiveDealsSection');
  const offersCountBadge = document.getElementById('offersCountBadge');
  const offersEmptyState = document.getElementById('offersEmptyState');

  const flashDealsPagination = document.getElementById('flashDealsPagination');
  const exclusiveDealsPagination = document.getElementById('exclusiveDealsPagination');
  const offersPagination = document.getElementById('offersPagination');

  const filterCategory = document.getElementById('offerCategory');
  const filterCity = document.getElementById('offerCity');
  const filterSort = document.getElementById('offerSort');
  const filterArea = document.getElementById('offerArea');
  const filterDiscount = document.getElementById('offerDiscountFilter');
  const filterPrice = document.getElementById('offerPriceFilter');
  const filterType = document.getElementById('offerTypeFilter');
  const filterAvailability = document.getElementById('offerAvailabilityFilter');
  const filterSalon = document.getElementById('offerSalonFilter');

  const applyFiltersBtn = document.getElementById('applyOfferFilters');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const clearFiltersEmptyBtn = document.getElementById('clearFiltersEmptyBtn');

  const offersSearchInput = document.getElementById('offersSearchInput');
  const offersSearchBtn = document.getElementById('offersSearchBtn');

  // Offer Details modal
  const offerDetailsOverlay = document.getElementById('offerDetailsOverlay');
  const offerDetailsClose = document.getElementById('offerDetailsClose');
  const offerDetailsCloseBtn = document.getElementById('offerDetailsCloseBtn');
  const offerDetailsBookBtn = document.getElementById('offerDetailsBookBtn');

  const offerDetailsImage = document.getElementById('offerDetailsImage');
  const offerDetailsBadge = document.getElementById('offerDetailsBadge');
  const offerDetailsExclusive = document.getElementById('offerDetailsExclusive');
  const offerDetailsTitle = document.getElementById('offerDetailsTitle');
  const offerDetailsSalon = document.getElementById('offerDetailsSalon');
  const offerDetailsRating = document.getElementById('offerDetailsRating');
  const offerDetailsLocation = document.getElementById('offerDetailsLocation');
  const offerDetailsOriginalPrice = document.getElementById('offerDetailsOriginalPrice');
  const offerDetailsDiscountedPrice = document.getElementById('offerDetailsDiscountedPrice');
  const offerDetailsYouSave = document.getElementById('offerDetailsYouSave');
  const offerDetailsServices = document.getElementById('offerDetailsServices');
  const offerDetailsValidUntil = document.getElementById('offerDetailsValidUntil');
  const offerDetailsCountdownRow = document.getElementById('offerDetailsCountdownRow');
  const offerDetailsCountdown = document.getElementById('offerDetailsCountdown');
  const offerDetailsDays = document.getElementById('offerDetailsDays');
  const offerDetailsTimes = document.getElementById('offerDetailsTimes');
  const offerDetailsTerms = document.getElementById('offerDetailsTerms');
  const offerDetailsCancellation = document.getElementById('offerDetailsCancellation');

  // Claim modal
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

  // Banner
  const pendingClaimBanner = document.getElementById('pendingClaimBanner');
  const pendingClaimBannerText = document.getElementById('pendingClaimBannerText');
  const pendingClaimBannerBtn = document.getElementById('pendingClaimBannerBtn');
  const pendingClaimBannerClose = document.getElementById('pendingClaimBannerClose');
  const myPendingClaimBtn = document.getElementById('myPendingClaimBtn');

  // Booking modal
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
  // 3. STATE
  // =============================================================

  let currentPageFlash = 1;
  let currentPageExclusive = 1;
  let currentPageOffers = 1;

  let searchQuery = '';
  let currentOffer = null;
  let uploadedFile = null;

  let currentBookingOffer = null;
  let uploadedBookingFile = null;
  let currentBookingFormData = null;

  let offerDetailsCurrentOffer = null;
  let countdownIntervals = [];

  const CLAIM_STORAGE_KEY = 'pendingClaim';
  const FAV_STORAGE_KEY = 'pakbeauty_favorites';
  const NOTIF_STORAGE_KEY = 'pakbeauty_notifications';
  const BOOKING_STORAGE_KEY = 'pakbeauty_bookings';

  // =============================================================
  // 4. HELPER FUNCTIONS
  // =============================================================

  function getCategoryLabel(category) {
    const labels = {
      'hair': 'Hair',
      'makeup': 'Makeup',
      'nails': 'Nails',
      'skincare': 'Facial & Skin',
      'bridal': 'Bridal',
      'massage': 'Spa & Massage',
      'waxing': 'Waxing',
      'threading': 'Threading',
      'mens': "Men's Grooming",
      'package': 'Package',
      'discount': 'Discount',
      'seasonal': 'Seasonal',
      'new-customer': 'New Customer'
    };
    return labels[category] || category;
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}, ${parts[0]}`;
  }

  function formatPKR(num) {
    return `PKR ${num.toLocaleString()}`;
  }

  function calculateSaving(offer) {
    return offer.originalPriceNum - offer.discountedPriceNum;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return 'Expired';
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0 || days > 0) parts.push(`${String(hours).padStart(2, '0')}h`);
    parts.push(`${String(minutes).padStart(2, '0')}m`);
    return parts.join(' ');
  }

  function getCountdownText(offer) {
    if (!offer.expires) return '';
    const expiryDate = new Date(offer.expires + 'T23:59:59');
    const now = new Date();
    const diff = expiryDate - now;
    if (diff <= 0) return 'Expired';
    return formatCountdown(diff);
  }

  // =============================================================
  // 5. PAGINATION HELPER
  // =============================================================

  function buildPaginationHTML(totalItems, currentPage, containerId) {
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

    if (totalItems === 0) {
      return `
        <nav class="pagination" aria-label="Pagination">
          <button class="page-btn prev" disabled><i class="fas fa-chevron-left"></i></button>
          <button class="page-btn active" disabled>1</button>
          <button class="page-btn next" disabled><i class="fas fa-chevron-right"></i></button>
        </nav>
      `;
    }

    let html = `
      <nav class="pagination" aria-label="Pagination">
        <button class="page-btn prev" data-grid="${containerId}" data-page="prev" ${currentPage === 1 ? 'disabled' : ''}>
          <i class="fas fa-chevron-left"></i>
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-grid="${containerId}" data-page="${i}">${i}</button>`;
    }

    html += `
        <button class="page-btn next" data-grid="${containerId}" data-page="next" ${currentPage === totalPages ? 'disabled' : ''}>
          <i class="fas fa-chevron-right"></i>
        </button>
      </nav>
    `;

    return html;
  }

  function handlePaginationClick(e) {
    const btn = e.target.closest('.page-btn');
    if (!btn || btn.disabled) return;

    const grid = btn.dataset.grid;
    const pageVal = btn.dataset.page;
    let pageVar = null;
    let renderFn = null;

    if (grid === 'flashDealsPagination') {
      pageVar = 'currentPageFlash';
      renderFn = renderFlashDeals;
    } else if (grid === 'exclusiveDealsPagination') {
      pageVar = 'currentPageExclusive';
      renderFn = renderExclusiveDeals;
    } else if (grid === 'offersPagination') {
      pageVar = 'currentPageOffers';
      renderFn = renderOffers;
    }

    if (!pageVar) return;

    if (pageVal === 'prev') {
      if (window[pageVar] > 1) window[pageVar]--;
    } else if (pageVal === 'next') {
      window[pageVar]++;
    } else {
      const num = parseInt(pageVal, 10);
      if (!isNaN(num)) window[pageVar] = num;
    }

    if (renderFn) renderFn();
  }

  // =============================================================
  // 6. RENDER FLASH DEALS (with pagination)
  // =============================================================

  function renderFlashDeals() {
    if (!flashDealsGrid || !flashDealsSection) return;

    const flashOffers = offersData.filter(o => o.isFlashDeal === true);

    if (flashOffers.length === 0) {
      flashDealsSection.style.display = 'none';
      return;
    }

    flashDealsSection.style.display = 'block';

    const total = flashOffers.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPageFlash > totalPages) currentPageFlash = totalPages;

    const startIndex = (currentPageFlash - 1) * PAGE_SIZE;
    const endIndex = Math.min(startIndex + PAGE_SIZE, total);
    const itemsToShow = flashOffers.slice(startIndex, endIndex);

    flashDealsGrid.innerHTML = itemsToShow.map(offer => {
      const saving = calculateSaving(offer);
      const countdown = getCountdownText(offer);

      return `
        <div class="flash-deal-card" data-flash-id="${offer.id}">
          <div class="offer-img" style="background-image: url('${offer.image}')">
            <span class="flash-badge">
              <i class="fas fa-bolt"></i> Flash Deal
            </span>
            <span class="discount-badge">${offer.discount}</span>
            <button class="heart-btn" data-fav-type="offer" data-fav-id="${offer.id}" aria-label="Save offer">♡</button>
          </div>

          <div class="flash-body">
            <div class="flash-service-name">${offer.serviceName}</div>
            <div class="flash-salon-name">
              <i class="fas fa-store"></i> ${offer.salon}
            </div>
            <div class="flash-location">
              <i class="fas fa-location-dot"></i> ${offer.location}
            </div>
            <div class="flash-rating">
              <i class="fas fa-star"></i> ${offer.rating}
            </div>

            <div class="flash-price-row">
              <div class="flash-price-left">
                <span class="flash-price-original">${offer.originalPrice}</span>
                <span class="flash-price-new">${formatPKR(offer.discountedPriceNum)}</span>
              </div>
              <span class="flash-save-badge">
                <i class="fas fa-tag"></i> Save ${formatPKR(saving)}
              </span>
            </div>

            ${countdown && countdown !== 'Expired' ? `
              <div class="flash-countdown-row">
                <i class="fas fa-hourglass-half"></i>
                <span>Ends in <span class="flash-countdown-timer" data-countdown-for="${offer.id}">${countdown}</span></span>
              </div>
            ` : ''}

            <div class="flash-actions">
              <button class="flash-view-btn" data-view-details="${offer.id}">
                <i class="fas fa-eye"></i> Details
              </button>
              <button class="flash-book-btn" data-book-offer="${offer.id}">
                <i class="fas fa-calendar-plus"></i> Book Now
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (flashDealsPagination) {
      flashDealsPagination.innerHTML = buildPaginationHTML(total, currentPageFlash, 'flashDealsPagination');
    }

    updateFavHearts();
    startCountdowns();
  }

  // =============================================================
  // 7. RENDER PAKBEAUTY360 EXCLUSIVE DEALS (with pagination)
  // =============================================================

  function renderExclusiveDeals() {
    if (!exclusiveDealsGrid || !exclusiveDealsSection) return;

    const exclusiveOffers = offersData.filter(o => o.isExclusive === true);

    if (exclusiveOffers.length === 0) {
      exclusiveDealsSection.style.display = 'none';
      return;
    }

    exclusiveDealsSection.style.display = 'block';

    const total = exclusiveOffers.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPageExclusive > totalPages) currentPageExclusive = totalPages;

    const startIndex = (currentPageExclusive - 1) * PAGE_SIZE;
    const endIndex = Math.min(startIndex + PAGE_SIZE, total);
    const itemsToShow = exclusiveOffers.slice(startIndex, endIndex);

    exclusiveDealsGrid.innerHTML = itemsToShow.map(offer => {
      const saving = calculateSaving(offer);
      const salonOfferPrice = offer.salonOfferPriceNum || offer.originalPriceNum;

      return `
        <div class="exclusive-deal-card" data-exclusive-id="${offer.id}">
          <div class="offer-img" style="background-image: url('${offer.image}')">
            <span class="exclusive-badge-ribbon">
              <i class="fas fa-star"></i> Exclusive
            </span>
            <span class="discount-badge">${offer.discount}</span>
            <button class="heart-btn" data-fav-type="offer" data-fav-id="${offer.id}" aria-label="Save offer">♡</button>
          </div>

          <div class="exclusive-body">
            <div class="exclusive-service-name">${offer.serviceName}</div>
            <div class="exclusive-salon-name">
              <i class="fas fa-store"></i> ${offer.salon}
            </div>
            <div class="exclusive-location">
              <i class="fas fa-location-dot"></i> ${offer.location}
            </div>
            <div class="exclusive-rating">
              <i class="fas fa-star"></i> ${offer.rating}
            </div>

            <div class="price-comparison">
              <div class="price-comparison-row">
                <span class="price-comparison-label">
                  <i class="fas fa-tag"></i> Salon price
                </span>
                <span class="price-comparison-value strike">${formatPKR(offer.originalPriceNum)}</span>
              </div>
              <div class="price-comparison-row">
                <span class="price-comparison-label">
                  <i class="fas fa-percent"></i> Salon offer
                </span>
                <span class="price-comparison-value salon-offer">${formatPKR(salonOfferPrice)}</span>
              </div>
              <div class="price-comparison-row">
                <span class="price-comparison-label">
                  <i class="fas fa-star" style="color: #d4af37;"></i> PakBeauty360
                </span>
                <span class="price-comparison-value pb-price">${formatPKR(offer.discountedPriceNum)}</span>
              </div>
            </div>

            <div class="exclusive-save-badge">
              <i class="fas fa-gift"></i> You Save ${formatPKR(saving)}
            </div>

            <div class="exclusive-actions">
              <button class="exclusive-view-btn" data-view-details="${offer.id}">
                <i class="fas fa-eye"></i> Details
              </button>
              <button class="exclusive-book-btn" data-book-offer="${offer.id}">
                <i class="fas fa-calendar-plus"></i> Book Now
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (exclusiveDealsPagination) {
      exclusiveDealsPagination.innerHTML = buildPaginationHTML(total, currentPageExclusive, 'exclusiveDealsPagination');
    }

    updateFavHearts();
  }

  // =============================================================
  // 8. RENDER OFFERS (main grid — with pagination)
  // =============================================================

  function renderOffers() {
    const filtered = getFilteredOffers();

    applySort(filtered);

    // Exclude flash deals AND exclusive deals from main grid
    const nonFeaturedOffers = filtered.filter(o => !o.isFlashDeal && !o.isExclusive);

    const total = nonFeaturedOffers.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPageOffers > totalPages) currentPageOffers = totalPages;

    const startIndex = (currentPageOffers - 1) * PAGE_SIZE;
    const endIndex = Math.min(startIndex + PAGE_SIZE, total);
    const itemsToShow = nonFeaturedOffers.slice(startIndex, endIndex);

    if (offersCountBadge) {
      if (total === 0) {
        offersCountBadge.textContent = 'Showing 0 offers';
      } else {
        offersCountBadge.textContent = `Showing ${startIndex + 1}–${endIndex} of ${total} offers`;
      }
    }

    if (itemsToShow.length === 0) {
      offersGrid.innerHTML = '';
      offersGrid.style.display = 'none';
      if (offersEmptyState) offersEmptyState.style.display = 'block';
      if (offersPagination) offersPagination.innerHTML = buildPaginationHTML(0, 1, 'offersPagination');
      return;
    }

    offersGrid.style.display = 'grid';
    if (offersEmptyState) offersEmptyState.style.display = 'none';

    offersGrid.innerHTML = itemsToShow.map(offer => renderOfferCard(offer)).join('');

    if (offersPagination) {
      offersPagination.innerHTML = buildPaginationHTML(total, currentPageOffers, 'offersPagination');
    }

    updateFavHearts();
  }

  function renderOfferCard(offer) {
    const saving = calculateSaving(offer);
    const servicePreview = (offer.services || []).slice(0, 3);

    return `
      <div class="offer-card-grid" data-offer-id="${offer.id}">
        <div class="offer-img" style="background-image: url('${offer.image}')">
          <span class="offer-badge ${offer.category}">${getCategoryLabel(offer.category)}</span>
          <span class="save-badge">${offer.discount}</span>
          <button class="heart-btn" data-fav-type="offer" data-fav-id="${offer.id}" aria-label="Save offer">♡</button>
          <button class="share-btn-sm" data-offer-share="${offer.id}" aria-label="Share offer">
            <i class="fas fa-share-nodes"></i>
          </button>
        </div>
        <div class="offer-body">
          <h3>${offer.serviceName || offer.title}</h3>
          <div class="salon-name">
            <i class="fas fa-store"></i> ${offer.salon}
          </div>
          <div class="offer-location-line">
            <i class="fas fa-location-dot"></i> ${offer.location}
          </div>

          ${servicePreview.length > 0 ? `
            <ul class="offer-services-preview">
              ${servicePreview.map(s => `<li>${s}</li>`).join('')}
              ${offer.services.length > 3 ? `<li>+${offer.services.length - 3} more</li>` : ''}
            </ul>
          ` : ''}

          <div class="offer-price-section">
            <div class="price-left">
              <span class="price-original">${offer.originalPrice}</span>
              <span class="price-new">${formatPKR(offer.discountedPriceNum)}</span>
            </div>
            <span class="save-tag">
              <i class="fas fa-tag"></i> Save ${formatPKR(saving)}
            </span>
          </div>

          <div class="offer-validity">
            <i class="fas fa-calendar-alt"></i> Valid until ${formatDate(offer.expires)}
          </div>

          <div class="offer-actions-two">
            <button class="view-details-btn" data-view-details="${offer.id}">
              <i class="fas fa-eye"></i> Details
            </button>
            <button class="book-now-btn" data-book-offer="${offer.id}">
              <i class="fas fa-calendar-plus"></i> Book Now
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // =============================================================
  // 9. FILTERS
  // =============================================================

  function getFilteredOffers() {
    let result = [...offersData];

    if (filterCategory) {
      const category = filterCategory.value;
      if (category !== 'all') {
        result = result.filter(o => o.category === category);
      }
    }

    if (filterCity) {
      const city = filterCity.value;
      if (city !== 'all') {
        result = result.filter(o => o.city === city);
      }
    }

    if (filterArea) {
      const area = filterArea.value;
      if (area !== 'all') {
        result = result.filter(o => o.area === area);
      }
    }

    if (filterDiscount) {
      const discount = filterDiscount.value;
      if (discount !== 'all') {
        const minDiscount = parseInt(discount);
        result = result.filter(o => (o.discountPercent || 0) >= minDiscount);
      }
    }

    if (filterPrice) {
      const price = filterPrice.value;
      if (price !== 'all') {
        switch (price) {
          case 'under-1500':
            result = result.filter(o => o.discountedPriceNum < 1500);
            break;
          case 'under-3000':
            result = result.filter(o => o.discountedPriceNum < 3000);
            break;
          case 'under-5000':
            result = result.filter(o => o.discountedPriceNum < 5000);
            break;
          case '5000-plus':
            result = result.filter(o => o.discountedPriceNum >= 5000);
            break;
        }
      }
    }

    if (filterType) {
      const type = filterType.value;
      if (type !== 'all') {
        if (type === 'flash') {
          result = result.filter(o => o.isFlashDeal === true);
        } else if (type === 'exclusive') {
          result = result.filter(o => o.isExclusive === true);
        } else {
          result = result.filter(o => o.offerType === type);
        }
      }
    }

    if (filterAvailability) {
      const availability = filterAvailability.value;
      if (availability !== 'all') {
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        const weekendDays = ['Saturday', 'Sunday'];

        if (availability === 'today') {
          result = result.filter(o => (o.availableDays || []).includes(today));
        } else if (availability === 'weekend') {
          result = result.filter(o =>
            (o.availableDays || []).some(d => weekendDays.includes(d))
          );
        } else if (availability === 'week') {
          result = result.filter(o => (o.availableDays || []).length > 0);
        }
      }
    }

    if (filterSalon) {
      const salon = filterSalon.value;
      if (salon !== 'all') {
        result = result.filter(o => o.salon === salon);
      }
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(o =>
        (o.serviceName || '').toLowerCase().includes(q) ||
        (o.title || '').toLowerCase().includes(q) ||
        (o.salon || '').toLowerCase().includes(q) ||
        (o.services || []).some(s => s.toLowerCase().includes(q)) ||
        (o.category || '').toLowerCase().includes(q) ||
        (o.location || '').toLowerCase().includes(q)
      );
    }

    return result;
  }

  function applySort(arr) {
    if (!filterSort) return;
    const sort = filterSort.value;
    switch (sort) {
      case 'discount-high':
        arr.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
        break;
      case 'price-low':
        arr.sort((a, b) => a.discountedPriceNum - b.discountedPriceNum);
        break;
      case 'rating-high':
        arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'expiring':
        arr.sort((a, b) => new Date(a.expires) - new Date(b.expires));
        break;
      case 'newest':
        arr.sort((a, b) => new Date(b.validFrom || b.expires) - new Date(a.validFrom || a.expires));
        break;
      case 'popular':
        arr.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
        break;
      case 'recommended':
      default:
        arr.sort((a, b) => {
          if (a.featured !== b.featured) return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
          if (a.popular !== b.popular) return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
          return (b.rating || 0) - (a.rating || 0);
        });
        break;
    }
  }

  function resetAllPages() {
    currentPageFlash = 1;
    currentPageExclusive = 1;
    currentPageOffers = 1;
  }

  function clearAllFilters() {
    if (filterCategory) filterCategory.value = 'all';
    if (filterCity) filterCity.value = 'all';
    if (filterArea) filterArea.value = 'all';
    if (filterDiscount) filterDiscount.value = 'all';
    if (filterPrice) filterPrice.value = 'all';
    if (filterType) filterType.value = 'all';
    if (filterAvailability) filterAvailability.value = 'all';
    if (filterSalon) filterSalon.value = 'all';
    if (filterSort) filterSort.value = 'recommended';
    if (offersSearchInput) offersSearchInput.value = '';
    searchQuery = '';
    resetAllPages();
    renderFlashDeals();
    renderExclusiveDeals();
    renderOffers();
  }

  function populateSalonFilter() {
    if (!filterSalon) return;
    const salons = [...new Set(offersData.map(o => o.salon))].sort();
    let options = '<option value="all">All Salons</option>';
    salons.forEach(s => {
      options += `<option value="${s}">${s}</option>`;
    });
    filterSalon.innerHTML = options;
  }

  // =============================================================
  // 10. OFFER DETAILS MODAL
  // =============================================================

  function openOfferDetails(offerId) {
    const offer = offersData.find(o => o.id === offerId);
    if (!offer || !offerDetailsOverlay) return;

    offerDetailsCurrentOffer = offer;

    if (offerDetailsImage) offerDetailsImage.src = offer.image;
    if (offerDetailsBadge) offerDetailsBadge.textContent = offer.discount;
    if (offerDetailsExclusive) {
      offerDetailsExclusive.style.display = offer.isExclusive ? 'inline-flex' : 'none';
    }

    if (offerDetailsTitle) offerDetailsTitle.textContent = offer.serviceName || offer.title;
    if (offerDetailsSalon) offerDetailsSalon.textContent = offer.salon;
    if (offerDetailsRating) offerDetailsRating.textContent = offer.rating;
    if (offerDetailsLocation) offerDetailsLocation.textContent = offer.location;

    if (offerDetailsOriginalPrice) offerDetailsOriginalPrice.textContent = offer.originalPrice;
    if (offerDetailsDiscountedPrice) offerDetailsDiscountedPrice.textContent = formatPKR(offer.discountedPriceNum);
    if (offerDetailsYouSave) offerDetailsYouSave.textContent = formatPKR(calculateSaving(offer));

    if (offerDetailsServices) {
      offerDetailsServices.innerHTML = (offer.services || [])
        .map(s => `<li>${s}</li>`).join('');
    }

    if (offerDetailsValidUntil) offerDetailsValidUntil.textContent = formatDate(offer.expires);

    const countdown = getCountdownText(offer);
    if (offerDetailsCountdownRow && offerDetailsCountdown) {
      if (countdown && countdown !== 'Expired') {
        offerDetailsCountdownRow.style.display = 'flex';
        offerDetailsCountdown.textContent = countdown;
      } else {
        offerDetailsCountdownRow.style.display = 'none';
      }
    }

    if (offerDetailsDays) {
      offerDetailsDays.innerHTML = (offer.availableDays || [])
        .map(d => `<span>${d}</span>`).join('');
    }
    if (offerDetailsTimes) {
      offerDetailsTimes.innerHTML = (offer.availableTimes || [])
        .map(t => `<span>${t}</span>`).join('');
    }

    if (offerDetailsTerms) {
      offerDetailsTerms.innerHTML = (offer.terms || [])
        .map(t => `<li>${t}</li>`).join('');
    }

    if (offerDetailsCancellation) {
      offerDetailsCancellation.textContent = offer.cancellation || 'Contact salon for details.';
    }

    offerDetailsOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    startCountdowns();
  }

  function closeOfferDetails() {
    if (offerDetailsOverlay) offerDetailsOverlay.style.display = 'none';
    document.body.style.overflow = '';
    offerDetailsCurrentOffer = null;
  }

  if (offerDetailsClose) offerDetailsClose.addEventListener('click', closeOfferDetails);
  if (offerDetailsCloseBtn) offerDetailsCloseBtn.addEventListener('click', closeOfferDetails);

  if (offerDetailsOverlay) {
    offerDetailsOverlay.addEventListener('click', function(e) {
      if (e.target === offerDetailsOverlay) closeOfferDetails();
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && offerDetailsOverlay && offerDetailsOverlay.style.display === 'flex') {
      closeOfferDetails();
    }
  });

  if (offerDetailsBookBtn) {
    offerDetailsBookBtn.addEventListener('click', function() {
      if (!offerDetailsCurrentOffer) return;
      const offerId = offerDetailsCurrentOffer.id;
      closeOfferDetails();
      setTimeout(() => {
        openBookingModal(offerId);
      }, 200);
    });
  }

  // =============================================================
  // 11. COUNTDOWNS
  // =============================================================

  function startCountdowns() {
    countdownIntervals.forEach(id => clearInterval(id));
    countdownIntervals = [];

    document.querySelectorAll('[data-countdown-for]').forEach(el => {
      const offerId = parseInt(el.dataset.countdownFor);
      const offer = offersData.find(o => o.id === offerId);
      if (!offer) return;

      const update = () => {
        const txt = getCountdownText(offer);
        el.textContent = txt;
      };
      update();
      const intervalId = setInterval(update, 60000);
      countdownIntervals.push(intervalId);
    });

    if (offerDetailsCurrentOffer && offerDetailsCountdown) {
      const update = () => {
        const txt = getCountdownText(offerDetailsCurrentOffer);
        offerDetailsCountdown.textContent = txt;
      };
      update();
      const intervalId = setInterval(update, 60000);
      countdownIntervals.push(intervalId);
    }
  }

  // =============================================================
  // 12. BOOKING MODAL (3-Step)
  // =============================================================

  function hasExistingBookings() {
    try {
      const existing = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || '[]');
      return existing.length > 0;
    } catch (err) {
      return false;
    }
  }

  function openBookingModal(offerId) {
    if (!bookingModalOverlay) return;

    const offer = offersData.find(o => o.id === offerId);
    if (!offer) {
      if (window.showToast) window.showToast('Offer not found');
      return;
    }

    currentBookingOffer = offer;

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
      (offer.services || []).forEach(serviceName => {
        options += `<option value="${serviceName}">${serviceName}</option>`;
      });
      if (offer.services && offer.services.length > 0) {
        options = options.replace(
          `<option value="${offer.services[0]}">`,
          `<option value="${offer.services[0]}" selected>`
        );
      }
      bookingService.innerHTML = options;
    }

    if (firstBookingBadge) {
      firstBookingBadge.style.display = !hasExistingBookings() ? 'flex' : 'none';
    }

    const total = offer.advancePayment + PLATFORM_FEE;
    if (bookingAdvancePayment) bookingAdvancePayment.textContent = `Rs. ${offer.advancePayment.toLocaleString()}`;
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
    currentBookingOffer = null;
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
        offerId: currentBookingOffer.id,
        offerTitle: currentBookingOffer.serviceName || currentBookingOffer.title,
        salonName: currentBookingOffer.salon,
        offerCode: currentBookingOffer.code,
        discountedPrice: currentBookingOffer.discountedPrice,
        originalPrice: currentBookingOffer.originalPrice
      };

      const total = currentBookingOffer.advancePayment + PLATFORM_FEE;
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
        advancePaid: currentBookingOffer.advancePayment + PLATFORM_FEE,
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

        if (window.showToast) {
          window.showToast(`✅ Your booking at ${salonName} is CONFIRMED!`);
        }
      }, 10000);

      setTimeout(() => closeBookingModal(), 5000);
    });
  }

  // =============================================================
  // 13. CLAIM MODAL
  // =============================================================

  function openClaimModal(offerId) {
    const offer = offersData.find(o => o.id === offerId);
    if (!offer) return;

    currentOffer = offer;
    uploadedFile = null;

    claimCodeValue.textContent = offer.code;
    claimServiceName.textContent = offer.serviceName || offer.title;
    claimSalonName.textContent = offer.salon;
    claimLocation.textContent = offer.location;
    claimExpiryTime.textContent = offer.expiryTime;
    claimOriginalPrice.textContent = offer.originalPrice;
    claimDiscountedPrice.textContent = offer.discountedPrice;

    const origNum = offer.originalPriceNum || parseInt(offer.originalPrice.replace(/[^0-9]/g, '')) || 0;
    const discNum = offer.discountedPriceNum || parseInt(offer.discountedPrice.replace(/[^0-9]/g, '')) || 0;
    claimYouSave.textContent = `Rs. ${(origNum - discNum).toLocaleString()}`;

    const advNum = offer.advancePayment || 500;
    const totalNum = advNum + PLATFORM_FEE;
    claimAdvancePayment.textContent = `Rs. ${advNum.toLocaleString()}`;
    claimPlatformFee.textContent = `Rs. ${PLATFORM_FEE}`;
    claimTotalPayable.textContent = `Rs. ${totalNum.toLocaleString()}`;

    autoCopyCode(offer.code);

    showStep(1);
    claimModalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function autoCopyCode(code) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        showCopiedIndicator();
      }).catch(() => {});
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
    setTimeout(() => {
      claimCodeCopied.style.display = 'none';
    }, 2500);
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

      const advNum = currentOffer.advancePayment || 500;
      const totalNum = advNum + PLATFORM_FEE;

      const pendingData = {
        offerId: currentOffer.id,
        code: currentOffer.code,
        serviceName: currentOffer.serviceName,
        salonName: currentOffer.salon,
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
    claimBackBtn.addEventListener('click', function() {
      showStep(1);
    });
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

      setTimeout(function() {
        closeClaimModal();
      }, 5000);
    });
  }

  // =============================================================
  // 14. PENDING CLAIM BANNER
  // =============================================================

  function getPendingClaim() {
    try {
      const raw = localStorage.getItem(CLAIM_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (err) {
      return null;
    }
  }

  function clearPendingClaim() {
    try {
      localStorage.removeItem(CLAIM_STORAGE_KEY);
    } catch (err) {}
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

      const offer = offersData.find(o => o.id === pending.offerId);
      if (!offer) {
        clearPendingClaim();
        updatePendingClaimUI();
        return;
      }

      currentOffer = offer;
      uploadedFile = null;

      claimCodeValue.textContent = offer.code;
      claimServiceName.textContent = offer.serviceName || offer.title;
      claimSalonName.textContent = offer.salon;
      claimLocation.textContent = offer.location;
      claimExpiryTime.textContent = offer.expiryTime;
      claimOriginalPrice.textContent = offer.originalPrice;
      claimDiscountedPrice.textContent = offer.discountedPrice;

      const origNum = offer.originalPriceNum || 0;
      const discNum = offer.discountedPriceNum || 0;
      claimYouSave.textContent = `Rs. ${(origNum - discNum).toLocaleString()}`;

      const advNum = offer.advancePayment || 500;
      const totalNum = advNum + PLATFORM_FEE;
      claimAdvancePayment.textContent = `Rs. ${advNum.toLocaleString()}`;
      claimPlatformFee.textContent = `Rs. ${PLATFORM_FEE}`;
      claimTotalPayable.textContent = `Rs. ${totalNum.toLocaleString()}`;

      if (claimPaidAmount) {
        claimPaidAmount.textContent = `Rs. ${totalNum.toLocaleString()}`;
      }

      showStep(2);
      claimModalOverlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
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
    if (!pending) {
      updatePendingClaimUI();
      return;
    }

    if (isClaimExpired(pending)) {
      if (pendingClaimBanner) {
        pendingClaimBanner.style.display = 'block';
        if (pendingClaimBannerText) {
          pendingClaimBannerText.textContent = `⚠️ Your pending claim (${pending.code}) has expired.`;
        }
        if (pendingClaimBannerBtn) {
          pendingClaimBannerBtn.style.display = 'none';
        }
      }
      clearPendingClaim();
      setTimeout(() => updatePendingClaimUI(), 3000);
      return;
    }

    updatePendingClaimUI();
    setTimeout(function() {
      if (pendingClaimBannerBtn) pendingClaimBannerBtn.click();
    }, 2000);
  }

  checkPendingClaimOnLoad();

  // =============================================================
  // 15. FAVORITES SYSTEM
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
      if (window.showToast) window.showToast('Removed from favorites');
      return false;
    } else {
      const offer = offersData.find(o => o.id === id);
      if (!offer) return false;

      favs.push({
        type: 'offer',
        id,
        name: offer.serviceName || offer.title,
        subtext: offer.salon,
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
    if (type === 'offer') {
      const offer = offersData.find(o => o.id === id);
      if (!offer) {
        if (window.showToast) window.showToast('Offer not found');
        return;
      }
      const today = new Date();
      const expiry = new Date(offer.expires + 'T23:59:59');
      if (today > expiry) {
        if (window.showToast) window.showToast('⚠️ This offer has expired');
      } else {
        openOfferDetails(id);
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
  // 16. GLOBAL CLICK HANDLER
  // =============================================================

  document.addEventListener('click', function(e) {
    const favHeart = e.target.closest('[data-fav-type][data-fav-id]');
    if (favHeart) {
      e.stopPropagation();
      toggleFavoriteItem(favHeart.dataset.favType, parseInt(favHeart.dataset.favId));
      updateFavHearts();
      renderFavoritesList();
      return;
    }

    const offerShare = e.target.closest('[data-offer-share]');
    if (offerShare) {
      e.stopPropagation();
      const id = parseInt(offerShare.dataset.offerShare);
      const offer = offersData.find(o => o.id === id);
      const shareUrl = `${window.location.origin}/user/offers.html?id=${id}`;
      const shareTitle = offer ? `${offer.discount} at ${offer.salon}` : 'PakBeauty360 Offer';
      const shareText = offer ? `Check out ${offer.serviceName || offer.title} at ${offer.salon}!` : 'Check out this offer!';
      performShare(shareTitle, shareText, shareUrl);
      return;
    }

    const viewDetailsBtn = e.target.closest('[data-view-details]');
    if (viewDetailsBtn) {
      e.stopPropagation();
      const id = parseInt(viewDetailsBtn.dataset.viewDetails);
      openOfferDetails(id);
      return;
    }

    const bookOfferBtn = e.target.closest('[data-book-offer]');
    if (bookOfferBtn) {
      e.stopPropagation();
      const id = parseInt(bookOfferBtn.dataset.bookOffer);
      openBookingModal(id);
      return;
    }

    const claimBtn = e.target.closest('[data-claim]');
    if (claimBtn) {
      e.stopPropagation();
      const offerId = parseInt(claimBtn.dataset.claim);
      openClaimModal(offerId);
      return;
    }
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
  // 17. FILTER EVENT LISTENERS
  // =============================================================

  if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', function() {
      resetAllPages();
      renderFlashDeals();
      renderExclusiveDeals();
      renderOffers();
      if (window.showToast) window.showToast('Filters applied ✅');
    });
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', function() {
      clearAllFilters();
      if (window.showToast) window.showToast('Filters cleared');
    });
  }

  if (clearFiltersEmptyBtn) {
    clearFiltersEmptyBtn.addEventListener('click', function() {
      clearAllFilters();
    });
  }

  [filterCategory, filterCity, filterArea, filterDiscount, filterPrice, filterType, filterAvailability, filterSalon, filterSort]
    .forEach(el => {
      if (el) {
        el.addEventListener('change', function() {
          resetAllPages();
          renderFlashDeals();
          renderExclusiveDeals();
          renderOffers();
        });
      }
    });

  if (offersSearchBtn) {
    offersSearchBtn.addEventListener('click', function() {
      searchQuery = (offersSearchInput?.value || '').trim();
      resetAllPages();
      renderFlashDeals();
      renderExclusiveDeals();
      renderOffers();
      const target = document.getElementById('offersGrid');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (offersSearchInput) {
    offersSearchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (offersSearchBtn) offersSearchBtn.click();
      }
    });
  }

  // =============================================================
  // 18. PAGINATION CLICK LISTENERS
  // =============================================================

  [flashDealsPagination, exclusiveDealsPagination, offersPagination].forEach(container => {
    if (container) {
      container.addEventListener('click', handlePaginationClick);
    }
  });

  // =============================================================
  // 19. NOTIFICATIONS SYSTEM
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
  // 20. KEYBOARD SHORTCUTS
  // =============================================================

  document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'o') {
      e.preventDefault();
      if (filterCategory) filterCategory.focus();
    }
  });

  // =============================================================
  // 21. TOAST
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
  // 22. INITIAL RENDER
  // =============================================================

  populateSalonFilter();

  generateOfferExpiryNotifications();
  generateBookingCountdownNotifications();
  cleanupStaleNotifications();

  renderFlashDeals();
  renderExclusiveDeals();
  renderOffers();
  renderNotifications();
  renderFavoritesList();
  updateFavBadge();

})();