/* ============================================================
   DASHBOARD.JS — Salon Dashboard Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. BOOKINGS DATA (With more demo data)
  // =============================================================

  const bookingsData = [
    { id: 1, customer: 'Ayesha Khan', customerEmail: 'ayesha@email.com', service: 'Bridal Makeup', date: '2026-08-20', time: '10:00 AM', status: 'upcoming', advance: 5000, remaining: 20000, total: 25000 },
    { id: 2, customer: 'Sana Tariq', customerEmail: 'sana@email.com', service: 'Hair Color', date: '2026-08-20', time: '02:30 PM', status: 'today', advance: 3000, remaining: 9000, total: 12000 },
    { id: 3, customer: 'Mehwish Ali', customerEmail: 'mehwish@email.com', service: 'Facial', date: '2026-08-19', time: '11:00 AM', status: 'completed', advance: 1000, remaining: 3500, total: 4500 },
    { id: 4, customer: 'Zara Ahmed', customerEmail: 'zara@email.com', service: 'Manicure', date: '2026-08-19', time: '04:00 PM', status: 'completed', advance: 0, remaining: 1500, total: 1500 },
    { id: 5, customer: 'Fatima Noor', customerEmail: 'fatima@email.com', service: 'Haircut & Styling', date: '2026-08-21', time: '09:30 AM', status: 'upcoming', advance: 1000, remaining: 2500, total: 3500 },
    { id: 6, customer: 'Hira Malik', customerEmail: 'hira@email.com', service: 'Bridal Makeup', date: '2026-08-18', time: '08:00 AM', status: 'cancelled', advance: 0, remaining: 0, total: 0 },
    { id: 7, customer: 'Nadia Sheikh', customerEmail: 'nadia@email.com', service: 'Waxing', date: '2026-08-20', time: '12:00 PM', status: 'today', advance: 500, remaining: 2000, total: 2500 },
    { id: 8, customer: 'Rabia Chughtai', customerEmail: 'rabia@email.com', service: 'Nail Art', date: '2026-08-22', time: '03:00 PM', status: 'upcoming', advance: 500, remaining: 1500, total: 2000 },
    { id: 9, customer: 'Saima Javed', customerEmail: 'saima@email.com', service: 'Spa & Massage', date: '2026-08-19', time: '06:00 PM', status: 'completed', advance: 2000, remaining: 4500, total: 6500 },
    { id: 10, customer: 'Ammara Hassan', customerEmail: 'ammara@email.com', service: 'Lashes & Brows', date: '2026-08-23', time: '11:30 AM', status: 'upcoming', advance: 1000, remaining: 2000, total: 3000 },
  ];

  let nextId = 11;
  let lastBookingCount = bookingsData.length;
  let notificationCount = 0;

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const salonGrid = document.getElementById('salonGrid');
  const toast = document.getElementById('toast');
  const serviceSelect = document.getElementById('serviceSelect');
  const dateInput = document.getElementById('dateInput');

  // =============================================================
  // 3. SOUND NOTIFICATION (Ding)
  // =============================================================

  function playDingSound() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      console.log('🔔 Ding! New booking arrived!');
    }
  }

  // =============================================================
  // 4. TOAST NOTIFICATION
  // =============================================================

  function showToast(message, duration = 5000) {
    if (!toast) return;
    
    toast.textContent = message;
    toast.classList.add('show');
    
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // =============================================================
  // 5. ALERT BANNER (Top of Dashboard)
  // =============================================================

  function showAlertBanner(booking) {
    let alertBanner = document.getElementById('newBookingAlert');
    
    if (alertBanner) {
      alertBanner.innerHTML = `
        <div class="alert-banner-content">
          <div class="alert-icon">🔔</div>
          <div class="alert-message">
            <strong>New Booking Alert!</strong>
            <span>${booking.customer} booked <strong>${booking.service}</strong> for ${formatDate(booking.date)} at ${booking.time}</span>
          </div>
          <div class="alert-actions">
            <button class="alert-view-btn" onclick="scrollToBookings()">View Booking</button>
            <button class="alert-dismiss-btn" onclick="dismissAlert()">×</button>
          </div>
        </div>
      `;
      return;
    }

    alertBanner = document.createElement('div');
    alertBanner.id = 'newBookingAlert';
    alertBanner.className = 'alert-banner';
    alertBanner.innerHTML = `
      <div class="alert-banner-content">
        <div class="alert-icon">🔔</div>
        <div class="alert-message">
          <strong>New Booking Alert!</strong>
          <span>${booking.customer} booked <strong>${booking.service}</strong> for ${formatDate(booking.date)} at ${booking.time}</span>
        </div>
        <div class="alert-actions">
          <button class="alert-view-btn" onclick="scrollToBookings()">View Booking</button>
          <button class="alert-dismiss-btn" onclick="dismissAlert()">×</button>
        </div>
      </div>
    `;

    const dashboardMain = document.querySelector('.dashboard-main');
    if (dashboardMain) {
      dashboardMain.insertBefore(alertBanner, dashboardMain.firstChild);
    }

    setTimeout(() => {
      dismissAlert();
    }, 30000);
  }

  // =============================================================
  // 6. DISMISS ALERT
  // =============================================================

  window.dismissAlert = function() {
    const alertBanner = document.getElementById('newBookingAlert');
    if (alertBanner) {
      alertBanner.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      alertBanner.style.opacity = '0';
      alertBanner.style.transform = 'translateY(-20px)';
      setTimeout(() => {
        alertBanner.remove();
      }, 500);
    }
  };

  window.scrollToBookings = function() {
    const bookingsSection = document.getElementById('section-bookings');
    if (bookingsSection) {
      bookingsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const bookingsLink = document.querySelector('.sidebar-nav a[data-section="bookings"]');
    if (bookingsLink) {
      bookingsLink.click();
    }
    dismissAlert();
  };

  // =============================================================
  // 7. CHECK FOR NEW BOOKINGS (Auto-refresh)
  // =============================================================

  function checkForNewBookings() {
    const currentCount = bookingsData.length;
    
    if (currentCount > lastBookingCount) {
      const newBooking = bookingsData[bookingsData.length - 1];
      
      playDingSound();
      showToast(`🔔 New Booking: ${newBooking.customer} - ${newBooking.service} (${formatDate(newBooking.date)})`, 6000);
      showAlertBanner(newBooking);
      updateStats();
      
      lastBookingCount = currentCount;
      notificationCount++;
    }
  }

  // =============================================================
  // 8. CREATE NEW BOOKING (Manual)
  // =============================================================

  function createNewBooking(bookingData) {
    const newBooking = {
      id: nextId++,
      customer: bookingData.customer,
      customerEmail: bookingData.email || 'customer@example.com',
      service: bookingData.service,
      date: bookingData.date,
      time: bookingData.time,
      status: bookingData.status || 'upcoming',
      advance: bookingData.advance || 0,
      remaining: bookingData.remaining || 0,
      total: bookingData.total || 0
    };
    
    bookingsData.push(newBooking);
    
    lastBookingCount = bookingsData.length - 1;
    checkForNewBookings();
    
    const activeFilter = document.querySelector('.filter-tab.active')?.dataset?.filter || 'all';
    const search = document.getElementById('bookingSearch')?.value || '';
    renderAllBookings(activeFilter, search);
    renderRecentBookings();
    updateSidebarBadges();
    
    return newBooking;
  }

  // =============================================================
  // 9. RENDER RECENT BOOKINGS
  // =============================================================

  function renderRecentBookings() {
    const tbody = document.getElementById('recentBookings');
    if (!tbody) return;

    const recent = bookingsData.slice(-5).reverse();
    
    if (recent.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--gray,#666);">No bookings yet</td></tr>`;
      return;
    }

    tbody.innerHTML = recent.map(b => `
      <tr>
        <td><strong>${b.customer}</strong></td>
        <td>${b.service}</td>
        <td>${formatDate(b.date)}</td>
        <td>${b.time}</td>
        <td><span class="status-badge ${b.status}">${capitalize(b.status)}</span></td>
        <td>Rs. ${b.total.toLocaleString()}</td>
      </tr>
    `).join('');
  }

  // =============================================================
  // 10. RENDER ALL BOOKINGS
  // =============================================================

  function renderAllBookings(filter = 'all', search = '') {
    const tbody = document.getElementById('allBookings');
    if (!tbody) return;

    let filtered = [...bookingsData];

    if (filter !== 'all') {
      filtered = filtered.filter(b => b.status === filter);
    }

    if (search.trim()) {
      const term = search.trim().toLowerCase();
      filtered = filtered.filter(b =>
        b.customer.toLowerCase().includes(term) ||
        b.service.toLowerCase().includes(term)
      );
    }

    // Update badge with filtered count (BEFORE rendering)
    const badge = document.getElementById('bookingBadge');
    if (badge) {
      const filterLabel = filter !== 'all' ? capitalize(filter) : 'All';
      badge.textContent = filtered.length;
      badge.title = `${filterLabel}: ${filtered.length} bookings`;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="10" style="text-align:center;padding:30px;color:var(--gray,#666);">
            <i class="fas fa-calendar" style="font-size:24px;display:block;margin-bottom:8px;color:var(--pink,#d92d78);"></i>
            No bookings found
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map((b, index) => `
      <tr>
        <td>${index + 1}</td>
        <td><strong>${b.customer}</strong></td>
        <td>${b.service}</td>
        <td>${formatDate(b.date)}</td>
        <td>${b.time}</td>
        <td><span class="status-badge ${b.status}">${capitalize(b.status)}</span></td>
        <td>Rs. ${b.advance.toLocaleString()}</td>
        <td>Rs. ${b.remaining.toLocaleString()}</td>
        <td>Rs. ${b.total.toLocaleString()}</td>
        <td>
          <div class="action-btns">
            <button class="edit-btn" onclick="editBooking(${b.id})">Edit</button>
            ${b.status !== 'cancelled' ? `<button class="cancel-btn" onclick="cancelBooking(${b.id})">Cancel</button>` : ''}
          </div>
        </td>
      </tr>
    `).join('');
  }

  // =============================================================
  // 11. UPDATE STATS
  // =============================================================

  function updateStats() {
    const total = bookingsData.length;
    const today = bookingsData.filter(b => b.status === 'today').length;
    const upcoming = bookingsData.filter(b => b.status === 'upcoming').length;
    const completed = bookingsData.filter(b => b.status === 'completed').length;
    const cancelled = bookingsData.filter(b => b.status === 'cancelled').length;

    const statValues = document.querySelectorAll('.stat-value');
    if (statValues.length >= 4) {
      statValues[0].textContent = total;
      statValues[1].textContent = today;
      
      let revenue = 0;
      bookingsData.forEach(b => {
        if (b.status !== 'cancelled') {
          revenue += b.total;
        }
      });
      statValues[2].textContent = 'Rs. ' + revenue.toLocaleString();
      
      const avgRating = 4.8;
      statValues[3].textContent = avgRating.toFixed(1);
    }
  }

  // =============================================================
  // 12. HELPER FUNCTIONS
  // =============================================================

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}, ${parts[0]}`;
  }

  function formatTimeDisplay(timeVal) {
    if (!timeVal) return '-';
    const parts = timeVal.split(':');
    const hours = parseInt(parts[0]);
    const minutes = parts[1];
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  }

  function convertToTimeInput(timeStr) {
    const match = timeStr.match(/(\d{1,2}):(\d{2})\s?(AM|PM)/i);
    if (!match) return '10:00';
    let hours = parseInt(match[1]);
    const minutes = match[2];
    const ampm = match[3].toUpperCase();
    if (ampm === 'PM' && hours !== 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
    return `${String(hours).padStart(2, '0')}:${minutes}`;
  }

  // =============================================================
  // 13. CANCEL BOOKING
  // =============================================================

  window.cancelBooking = function(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (booking && confirm(`Cancel booking for ${booking.customer}?`)) {
      booking.status = 'cancelled';
      const activeFilter = document.querySelector('.filter-tab.active')?.dataset?.filter || 'all';
      const search = document.getElementById('bookingSearch')?.value || '';
      renderAllBookings(activeFilter, search);
      renderRecentBookings();
      updateStats();
      updateSidebarBadges();
      if (window.showToast) window.showToast(`❌ Booking for ${booking.customer} cancelled`);
    }
  };

  // =============================================================
  // 14. EDIT BOOKING — COMPLETE FIX
  // =============================================================

  const editModal = document.getElementById('editBookingModal');
  const editModalClose = document.getElementById('editModalClose');
  const editModalCancel = document.getElementById('editModalCancel');
  const editForm = document.getElementById('editBookingForm');

  // Open edit modal with booking data
  window.editBooking = function(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (!booking) {
      if (window.showToast) window.showToast('Booking not found');
      return;
    }

    document.getElementById('editBookingId').value = booking.id;
    document.getElementById('editCustomer').value = booking.customer;
    document.getElementById('editCustomerEmail').value = booking.customerEmail || 'customer@example.com';
    document.getElementById('editService').value = booking.service;
    document.getElementById('editDate').value = booking.date;
    document.getElementById('editTime').value = booking.time;
    document.getElementById('editAdvance').value = booking.advance || 0;
    document.getElementById('editRemaining').value = booking.remaining || 0;
    document.getElementById('editTotal').value = booking.total || 0;
    document.getElementById('editStatus').value = booking.status;

    editModal.classList.add('show');
  };

  function closeEditModal() {
    editModal.classList.remove('show');
    if (editForm) editForm.reset();
  }

  if (editModalClose) editModalClose.addEventListener('click', closeEditModal);
  if (editModalCancel) editModalCancel.addEventListener('click', closeEditModal);

  if (editModal) {
    editModal.addEventListener('click', function(e) {
      if (e.target === this) closeEditModal();
    });
  }

  if (editForm) {
    editForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const id = parseInt(document.getElementById('editBookingId').value);
      const customer = document.getElementById('editCustomer').value.trim();
      const email = document.getElementById('editCustomerEmail').value.trim();
      const service = document.getElementById('editService').value;
      const date = document.getElementById('editDate').value;
      const time = document.getElementById('editTime').value;
      const advance = parseInt(document.getElementById('editAdvance').value) || 0;
      const remaining = parseInt(document.getElementById('editRemaining').value) || 0;
      const total = parseInt(document.getElementById('editTotal').value);
      const status = document.getElementById('editStatus').value;

      if (!customer || !date || !total) {
        if (window.showToast) window.showToast('Please fill in all required fields');
        return;
      }

      const booking = bookingsData.find(b => b.id === id);
      if (booking) {
        booking.customer = customer;
        booking.customerEmail = email;
        booking.service = service;
        booking.date = date;
        booking.time = time;
        booking.advance = advance;
        booking.remaining = remaining;
        booking.total = total;
        booking.status = status;

        closeEditModal();
        const activeFilter = document.querySelector('.filter-tab.active')?.dataset?.filter || 'all';
        const search = document.getElementById('bookingSearch')?.value || '';
        renderAllBookings(activeFilter, search);
        renderRecentBookings();
        updateStats();
        updateSidebarBadges();

        if (window.showToast) {
          window.showToast(`✅ Booking for ${customer} updated successfully!`);
        }
      }
    });
  }

  // =============================================================
  // 15. SERVICES DATA
  // =============================================================

  const servicesData = [
    { id: 1, name: 'Bridal Makeup', price: '25,000', duration: '120', category: 'makeup', desc: 'Complete bridal makeup with premium products.' },
    { id: 2, name: 'Hair Color', price: '12,000', duration: '90', category: 'hair', desc: 'Professional hair coloring with premium brands.' },
    { id: 3, name: 'Facial', price: '4,500', duration: '50', category: 'spa', desc: 'Deep cleansing and rejuvenating facial.' },
    { id: 4, name: 'Manicure', price: '1,500', duration: '30', category: 'nails', desc: 'Professional nail care and polish.' },
    { id: 5, name: 'Haircut & Styling', price: '3,500', duration: '45', category: 'hair', desc: 'Expert haircut and professional styling.' },
    { id: 6, name: 'Pedicure', price: '2,500', duration: '40', category: 'nails', desc: 'Complete foot care and nail treatment.' },
  ];

  // =============================================================
  // 16. STAFF DATA
  // =============================================================

  const staffData = [
    { id: 1, name: 'Sarah Ahmed', role: 'Senior Makeup Artist', image: 'https://i.pravatar.cc/100?img=1', phone: '0321-1111111', experience: 8 },
    { id: 2, name: 'Maria Khan', role: 'Hair Stylist', image: 'https://i.pravatar.cc/100?img=5', phone: '0321-2222222', experience: 5 },
    { id: 3, name: 'Hina Tariq', role: 'Nail Technician', image: 'https://i.pravatar.cc/100?img=9', phone: '0321-3333333', experience: 3 },
    { id: 4, name: 'Ayesha Malik', role: 'Spa Therapist', image: 'https://i.pravatar.cc/100?img=20', phone: '0321-4444444', experience: 6 },
  ];

  // =============================================================
  // 17. OFFERS DATA
  // =============================================================

  const offersData = [
    { id: 1, title: '20% OFF', description: 'On first booking at Envy Salon', code: 'ENVY20', discount: 20, startDate: '2026-08-01', endDate: '2026-09-30', startTime: '00:00', endTime: '23:59', status: 'active' },
    { id: 2, title: 'Bridal Special', description: '15% off on bridal packages', code: 'BRIDE15', discount: 15, startDate: '2026-08-01', endDate: '2026-10-15', startTime: '00:00', endTime: '23:59', status: 'active' },
  ];

  // =============================================================
  // 18. REVIEWS DATA
  // =============================================================

  const reviewsData = [
    { id: 1, user: 'Ayesha Malik', rating: 5, date: '2026-08-15', comment: 'Excellent service! The staff is very professional and the environment is so relaxing. Highly recommended!', avatar: 'https://i.pravatar.cc/100?img=47' },
    { id: 2, user: 'Sana Tariq', rating: 4, date: '2026-08-12', comment: 'Great experience overall. The hair color turned out exactly as I wanted. Will come back again.', avatar: 'https://i.pravatar.cc/100?img=45' },
    { id: 3, user: 'Mehwish Ali', rating: 5, date: '2026-08-10', comment: 'Absolutely loved the bridal makeup! Made my big day even more special. Thank you team Envy!', avatar: 'https://i.pravatar.cc/100?img=60' },
    { id: 4, user: 'Zara Ahmed', rating: 3, date: '2026-08-08', comment: 'Good service but a bit pricey compared to other salons. The quality was good though.', avatar: 'https://i.pravatar.cc/100?img=33' },
    { id: 5, user: 'Nadia Sheikh', rating: 4, date: '2026-08-05', comment: 'Lovely experience! The staff was friendly and professional. Will definitely come back.', avatar: 'https://i.pravatar.cc/100?img=12' },
    { id: 6, user: 'Rabia Chughtai', rating: 5, date: '2026-08-02', comment: 'Best salon in town! Highly recommend their bridal makeup services.', avatar: 'https://i.pravatar.cc/100?img=25' },
    { id: 7, user: 'Saima Javed', rating: 4, date: '2026-07-30', comment: 'Great service and very clean environment. The facial was amazing!', avatar: 'https://i.pravatar.cc/100?img=30' },
    { id: 8, user: 'Ammara Hassan', rating: 5, date: '2026-07-28', comment: 'Absolutely perfect! The staff knew exactly what I wanted. Will come again.', avatar: 'https://i.pravatar.cc/100?img=35' },
  ];

  // =============================================================
  // 19. CITY AREAS MAPPING
  // =============================================================

  const cityAreas = {
    'lahore': ['DHA Phase 6', 'Gulberg III', 'Model Town', 'Johar Town', 'Defence', 'Cantt', 'Anarkali', 'Liberty', 'Garden Town', 'Iqbal Town'],
    'islamabad': ['F-7', 'F-8', 'G-10', 'G-11', 'E-11', 'DHA Phase 1', 'DHA Phase 2', 'Blue Area', 'I-8', 'G-9'],
    'karachi': ['Clifton', 'Defence', 'Gulshan-e-Iqbal', 'Korangi', 'Saddar', 'Nazimabad', 'North Nazimabad', 'Malir', 'Landhi'],
    'rawalpindi': ['Saddar', 'Cantt', 'Westridge', 'Chaklala', 'Satellite Town', 'Gulshan-e-Abbas', 'Bahria Town'],
    'multan': ['New Multan', 'Multan Cantt', 'Bosan Road', 'Shah Rukn-e-Alam', 'Gulshan-e-Ravi'],
    'faisalabad': ['City Center', 'Gulshan Colony', 'Peoples Colony', 'Madina Town', 'Jinnah Colony'],
    'peshawar': ['Cantt', 'Hayatabad', 'University Town', 'City Center', 'Faqirabad'],
    'quetta': ['Cantt', 'Zarghoon Road', 'Satellite Town', 'City Center', 'Nawan Killi']
  };

  // =============================================================
  // 20. POPULATE DATALISTS
  // =============================================================

  function populateDatalists() {
    const serviceNames = servicesData.map(s => s.name);
    const datalists = ['serviceNameList', 'bookingServiceList', 'editServiceList'];
    
    datalists.forEach(id => {
      const datalist = document.getElementById(id);
      if (datalist) {
        datalist.innerHTML = serviceNames.map(name => `<option value="${name}">`).join('');
      }
    });
  }

  // =============================================================
  // 21. AREA DATALIST POPULATION
  // =============================================================

  function populateAreas(city) {
    const areaInput = document.getElementById('profileArea');
    const areaList = document.getElementById('areaList');
    if (!areaInput || !areaList) return;

    const areas = cityAreas[city] || [];
    areaList.innerHTML = areas.map(area => `<option value="${area}">`).join('');
    
    const currentArea = areaInput.getAttribute('data-current-value') || '';
    if (currentArea) {
      areaInput.value = currentArea;
    }
  }

  // =============================================================
  // 22. LOCATION / MAP PICKER
  // =============================================================

  const pickLocationBtn = document.getElementById('pickLocationBtn');
  const mapContainer = document.getElementById('mapContainer');
  const locationInput = document.getElementById('profileLocation');
  const locationCoords = document.getElementById('locationCoords');
  const latDisplay = document.getElementById('latDisplay');
  const lngDisplay = document.getElementById('lngDisplay');

  let currentLat = 31.4458;
  let currentLng = 74.3137;

  if (pickLocationBtn) {
    pickLocationBtn.addEventListener('click', function() {
      if (mapContainer.style.display === 'none') {
        mapContainer.style.display = 'block';
        locationCoords.style.display = 'flex';
        this.innerHTML = '<i class="fas fa-times"></i> Close Map';
      } else {
        mapContainer.style.display = 'none';
        locationCoords.style.display = 'none';
        this.innerHTML = '<i class="fas fa-map-pin"></i> Pick on Map';
      }
    });
  }

  if (locationInput) {
    locationInput.addEventListener('change', function() {
      if (this.value.trim()) {
        const randomLat = (31.3 + Math.random() * 0.2).toFixed(6);
        const randomLng = (74.2 + Math.random() * 0.2).toFixed(6);
        currentLat = parseFloat(randomLat);
        currentLng = parseFloat(randomLng);
        updateLocationDisplay();
        updateMap();
      }
    });
  }

  function updateLocationDisplay() {
    if (latDisplay) latDisplay.textContent = `Lat: ${currentLat.toFixed(6)}`;
    if (lngDisplay) lngDisplay.textContent = `Lng: ${currentLng.toFixed(6)}`;
  }

  function updateMap() {
    const mapFrame = document.getElementById('locationMap');
    if (mapFrame) {
      mapFrame.src = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27206.527746140395!2d${currentLng}!3d${currentLat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919015b2d0e5d2b%3A0x5c8b8a7c8e8e8e8e!2sDHA%20Phase%206%2C%20Lahore%2C%20Punjab!5e0!3m2!1sen!2s!4v1700000000000`;
    }
  }

  // =============================================================
  // 23. UPDATE SIDEBAR BADGES (Does NOT update bookings badge)
  // =============================================================

  function updateSidebarBadges() {
    const servicesBadge = document.getElementById('servicesBadge');
    if (servicesBadge) {
      servicesBadge.textContent = servicesData.length;
    }
    
    const staffBadge = document.getElementById('staffBadge');
    if (staffBadge) {
      staffBadge.textContent = staffData.length;
    }
    
    const offersBadge = document.getElementById('offersBadge');
    if (offersBadge) {
      offersBadge.textContent = offersData.length;
    }
    
    const reviewsBadge = document.getElementById('reviewsBadge');
    if (reviewsBadge) {
      reviewsBadge.textContent = reviewsData.length;
    }

    // ⚠️ DO NOT update bookings badge here — it's handled in renderAllBookings()
  }

  // =============================================================
  // 24. STAFF PHOTO UPLOAD
  // =============================================================

  const staffPhotoFile = document.getElementById('staffPhotoFile');
  const staffPhotoCamera = document.getElementById('staffPhotoCamera');
  const staffPhotoImg = document.getElementById('staffPhotoImg');
  const staffPhotoPreview = document.getElementById('staffPhotoPreview');
  const galleryBtn = document.getElementById('galleryBtn');
  const cameraBtn = document.getElementById('cameraBtn');
  const removePhotoBtn = document.getElementById('removePhotoBtn');

  let staffPhotoDataURL = null;

  // Gallery button - open file picker
  if (galleryBtn && staffPhotoFile) {
    galleryBtn.addEventListener('click', function() {
      staffPhotoFile.click();
    });
  }

  // Camera button - open camera
  if (cameraBtn && staffPhotoCamera) {
    cameraBtn.addEventListener('click', function() {
      staffPhotoCamera.click();
    });
  }

  // Handle file selection from gallery
  if (staffPhotoFile) {
    staffPhotoFile.addEventListener('change', function(e) {
      const file = this.files[0];
      if (file) {
        handleStaffPhotoFile(file);
      }
    });
  }

  // Handle file from camera
  if (staffPhotoCamera) {
    staffPhotoCamera.addEventListener('change', function(e) {
      const file = this.files[0];
      if (file) {
        handleStaffPhotoFile(file);
      }
    });
  }

  // Handle photo file
  function handleStaffPhotoFile(file) {
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      if (window.showToast) window.showToast('⚠️ Image size must be less than 5MB');
      return;
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      if (window.showToast) window.showToast('⚠️ Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      staffPhotoDataURL = e.target.result;
      staffPhotoImg.src = staffPhotoDataURL;
      staffPhotoPreview.classList.add('has-image');
      if (removePhotoBtn) removePhotoBtn.style.display = 'inline-flex';
    };
    reader.readAsDataURL(file);
  }

  // Remove photo
  if (removePhotoBtn) {
    removePhotoBtn.addEventListener('click', function() {
      staffPhotoDataURL = null;
      staffPhotoImg.src = 'https://i.pravatar.cc/150?img=default';
      staffPhotoPreview.classList.remove('has-image');
      removePhotoBtn.style.display = 'none';
      if (staffPhotoFile) staffPhotoFile.value = '';
      if (staffPhotoCamera) staffPhotoCamera.value = '';
    });
  }

  // Reset photo when modal closes
  function resetStaffPhoto() {
    staffPhotoDataURL = null;
    staffPhotoImg.src = 'https://i.pravatar.cc/150?img=default';
    staffPhotoPreview.classList.remove('has-image');
    if (removePhotoBtn) removePhotoBtn.style.display = 'none';
    if (staffPhotoFile) staffPhotoFile.value = '';
    if (staffPhotoCamera) staffPhotoCamera.value = '';
  }

  // =============================================================
  // 25. RENDER FUNCTIONS
  // =============================================================

  window.editService = function(id) {
    const service = servicesData.find(s => s.id === id);
    if (service) {
      openModal('Edit Service', service);
    }
  };

  window.deleteService = function(id) {
    const index = servicesData.findIndex(s => s.id === id);
    if (index !== -1 && window.showToast) {
      if (confirm('Are you sure you want to delete this service?')) {
        servicesData.splice(index, 1);
        window.showToast('Service deleted 🗑️');
        renderServices();
        updateSidebarBadges();
      }
    }
  };

  window.editStaff = function(id) {
    const staff = staffData.find(s => s.id === id);
    if (staff) {
      openStaffModal('Edit Staff', staff);
    }
  };

  window.deleteStaff = function(id) {
    const index = staffData.findIndex(s => s.id === id);
    if (index !== -1 && window.showToast) {
      if (confirm('Are you sure you want to remove this staff member?')) {
        staffData.splice(index, 1);
        window.showToast('Staff removed 🗑️');
        renderStaff();
        updateSidebarBadges();
      }
    }
  };

  window.replyReview = function(id) {
    const review = reviewsData.find(r => r.id === id);
    if (review) {
      openReplyModal(review);
    }
  };

  function renderServices() {
    const grid = document.getElementById('salonServices');
    if (!grid) return;

    if (servicesData.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--gray,#666);">
          <i class="fas fa-scissors" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
          No services added yet.
        </div>
      `;
      return;
    }

    grid.innerHTML = servicesData.map(s => `
      <div class="service-card-dash">
        <h3>${s.name}</h3>
        <div class="service-meta">
          <span><i class="fas fa-rupee-sign"></i> ${s.price}</span>
          <span><i class="fas fa-clock"></i> ${s.duration} min</span>
          <span><i class="fas fa-tag"></i> ${capitalize(s.category)}</span>
        </div>
        <p style="font-size:12px;color:var(--gray,#666);margin-bottom:10px;">${s.desc || ''}</p>
        <div class="service-actions">
          <button class="edit-svc" onclick="editService(${s.id})">Edit</button>
          <button class="delete-svc" onclick="deleteService(${s.id})">Delete</button>
        </div>
      </div>
    `).join('');

    updateSidebarBadges();
  }

  function renderStaff() {
    const grid = document.getElementById('staffGrid');
    if (!grid) return;

    if (staffData.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--gray,#666);">
          <i class="fas fa-users" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
          No staff members added yet.
        </div>
      `;
      return;
    }

    grid.innerHTML = staffData.map(s => `
      <div class="staff-card">
        <img src="${s.image || 'https://i.pravatar.cc/100?img=' + s.id}" alt="${s.name}" loading="lazy" />
        <h3>${s.name}</h3>
        <p>${s.role || 'Staff Member'}</p>
        ${s.phone ? `<p style="font-size:10px;color:var(--gray,#666);">${s.phone}</p>` : ''}
        ${s.experience ? `<p style="font-size:10px;color:var(--gray,#666);">${s.experience} years exp.</p>` : ''}
        <div class="staff-actions">
          <button class="edit-staff" onclick="editStaff(${s.id})">Edit</button>
          <button class="delete-staff" onclick="deleteStaff(${s.id})">Delete</button>
        </div>
      </div>
    `).join('');

    updateSidebarBadges();
  }

  function renderOffers() {
    const grid = document.getElementById('offersGrid');
    if (!grid) return;

    if (offersData.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--gray,#666);">
          <i class="fas fa-tags" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
          No offers created yet.
        </div>
      `;
      return;
    }

    grid.innerHTML = offersData.map(o => `
      <div class="offer-card">
        <span class="offer-badge ${o.status !== 'active' ? 'inactive' : ''}">${capitalize(o.status)}</span>
        <h3>${o.title}</h3>
        <p>${o.description || ''}</p>
        <div class="offer-meta">
          ${o.discount ? `<span><i class="fas fa-percent"></i> ${o.discount}% OFF</span>` : ''}
          ${o.code ? `<span><i class="fas fa-code"></i> ${o.code}</span>` : ''}
          <span><i class="fas fa-calendar-alt"></i> ${formatDate(o.startDate)} - ${formatDate(o.endDate)}</span>
        </div>
        <div class="offer-actions">
          ${o.status === 'active' 
            ? `<button class="deactivate-btn" onclick="deactivateOffer(${o.id})"><i class="fas fa-pause"></i> Deactivate</button>`
            : `<button class="activate-btn" onclick="activateOffer(${o.id})"><i class="fas fa-play"></i> Activate</button>`
          }
          <button class="remove-btn" onclick="removeOffer(${o.id})"><i class="fas fa-trash"></i> Remove</button>
        </div>
      </div>
    `).join('');

    updateSidebarBadges();
  }

  // =============================================================
  // 26. REVIEWS RENDER WITH VIEW ALL
  // =============================================================

  let showAllReviews = false;

  function renderReviews(showAll = false) {
    const list = document.getElementById('reviewsList');
    const viewAllBtn = document.getElementById('viewAllReviewsBtn');
    if (!list) return;

    const reviewsToShow = showAll ? reviewsData : reviewsData.slice(0, 5);
    const hasMore = reviewsData.length > 5;

    if (reviewsData.length === 0) {
      list.innerHTML = `
        <div style="text-align:center;padding:40px;color:var(--gray,#666);">
          <i class="fas fa-star" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
          No reviews yet.
        </div>
      `;
      if (viewAllBtn) viewAllBtn.style.display = 'none';
      return;
    }

    list.innerHTML = reviewsToShow.map(r => `
      <div class="review-item">
        <div class="review-header">
          <img src="${r.avatar}" alt="${r.user}" loading="lazy" />
          <div>
            <strong>${r.user}</strong>
            <span>${formatDate(r.date)}</span>
          </div>
        </div>
        <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <p>${r.comment}</p>
        ${r.reply ? `<p style="margin-top:8px;padding:8px 12px;background:var(--light-pink,#fff2f7);border-radius:8px;font-size:12px;color:var(--pink,#d92d78);"><strong>Your Reply:</strong> ${r.reply}</p>` : ''}
        <div class="review-actions">
          <button class="reply-btn" onclick="replyReview(${r.id})">${r.reply ? 'Edit Reply' : 'Reply'}</button>
        </div>
      </div>
    `).join('');

    if (viewAllBtn) {
      if (hasMore && !showAll) {
        viewAllBtn.style.display = 'inline-flex';
        viewAllBtn.innerHTML = `<i class="fas fa-arrow-right"></i> View All (${reviewsData.length})`;
      } else if (showAll) {
        viewAllBtn.style.display = 'inline-flex';
        viewAllBtn.innerHTML = `<i class="fas fa-arrow-up"></i> Show Less`;
      } else {
        viewAllBtn.style.display = 'none';
      }
    }

    updateSidebarBadges();
  }

  document.getElementById('viewAllReviewsBtn')?.addEventListener('click', function() {
    showAllReviews = !showAllReviews;
    renderReviews(showAllReviews);
  });

  // =============================================================
  // 27. OFFER ACTIONS
  // =============================================================

  window.deactivateOffer = function(id) {
    const offer = offersData.find(o => o.id === id);
    if (offer) {
      offer.status = 'inactive';
      renderOffers();
      updateSidebarBadges();
      if (window.showToast) window.showToast(`Offer "${offer.title}" deactivated ❌`);
    }
  };

  window.activateOffer = function(id) {
    const offer = offersData.find(o => o.id === id);
    if (offer) {
      offer.status = 'active';
      renderOffers();
      updateSidebarBadges();
      if (window.showToast) window.showToast(`Offer "${offer.title}" activated ✅`);
    }
  };

  window.removeOffer = function(id) {
    const offer = offersData.find(o => o.id === id);
    if (offer && confirm(`Remove "${offer.title}"?`)) {
      const index = offersData.findIndex(o => o.id === id);
      if (index !== -1) {
        offersData.splice(index, 1);
        renderOffers();
        updateSidebarBadges();
        if (window.showToast) window.showToast(`Offer "${offer.title}" removed 🗑️`);
      }
    }
  };

  // =============================================================
  // 28. NAVIGATION — SIDEBAR
  // =============================================================

  const sections = document.querySelectorAll('.dashboard-section');
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const bookingSearch = document.getElementById('bookingSearch');

  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const sectionId = this.dataset.section;

      sidebarLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');

      sections.forEach(s => s.classList.remove('active'));
      const target = document.getElementById(`section-${sectionId}`);
      if (target) target.classList.add('active');

      const navMenu = document.getElementById('navMenu');
      if (navMenu && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
      }

      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =============================================================
  // 29. FILTER BOOKINGS
  // =============================================================

  filterTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      filterTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      const search = bookingSearch ? bookingSearch.value : '';
      renderAllBookings(filter, search);
    });
  });

  if (bookingSearch) {
    bookingSearch.addEventListener('input', function() {
      const activeFilter = document.querySelector('.filter-tab.active');
      const filter = activeFilter ? activeFilter.dataset.filter : 'all';
      renderAllBookings(filter, this.value);
    });
  }

  // =============================================================
  // 30. MODAL HANDLING (Services)
  // =============================================================

  const serviceModal = document.getElementById('serviceModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const addServiceBtn = document.getElementById('addServiceBtn');
  const serviceForm = document.getElementById('serviceForm');

  let editingServiceId = null;

  function openModal(title = 'Add New Service', data = null) {
    editingServiceId = data?.id || null;
    document.getElementById('modalTitle').textContent = title;

    if (data) {
      document.getElementById('serviceNameInput').value = data.name || '';
      document.getElementById('servicePriceInput').value = data.price || '';
      document.getElementById('serviceDurationInput').value = data.duration || '';
      document.getElementById('serviceCategoryInput').value = data.category || 'hair';
      document.getElementById('serviceDescInput').value = data.desc || '';
    } else {
      serviceForm.reset();
    }

    serviceModal.classList.add('show');
  }

  function closeModal() {
    serviceModal.classList.remove('show');
    editingServiceId = null;
    serviceForm.reset();
  }

  if (addServiceBtn) {
    addServiceBtn.addEventListener('click', () => openModal());
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);

  serviceModal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  if (serviceForm) {
    serviceForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('serviceNameInput').value.trim();
      const price = document.getElementById('servicePriceInput').value;
      const duration = document.getElementById('serviceDurationInput').value;
      const category = document.getElementById('serviceCategoryInput').value;
      const desc = document.getElementById('serviceDescInput').value.trim();

      if (!name || !price || !duration) {
        if (window.showToast) window.showToast('Please fill in all required fields');
        return;
      }

      if (editingServiceId) {
        const index = servicesData.findIndex(s => s.id === editingServiceId);
        if (index !== -1) {
          servicesData[index] = { ...servicesData[index], name, price, duration, category, desc };
        }
        if (window.showToast) window.showToast('Service updated successfully! ✅');
      } else {
        const newId = Math.max(...servicesData.map(s => s.id), 0) + 1;
        servicesData.push({ id: newId, name, price, duration, category, desc });
        if (window.showToast) window.showToast('Service added successfully! ✅');
      }

      closeModal();
      populateDatalists();
      renderServices();
      updateSidebarBadges();
    });
  }

  // =============================================================
  // 31. STAFF MODAL
  // =============================================================

  const staffModal = document.getElementById('addStaffModal');
  const staffModalClose = document.getElementById('staffModalClose');
  const staffModalCancel = document.getElementById('staffModalCancel');
  const addStaffBtn = document.getElementById('addStaffBtn');
  const staffForm = document.getElementById('addStaffForm');
  const staffSubmitBtn = document.getElementById('staffSubmitBtn');

  let editingStaffId = null;

  function openStaffModal(title = 'Add New Staff', data = null) {
    editingStaffId = data?.id || null;
    document.getElementById('staffModalTitle').textContent = title;
    staffSubmitBtn.textContent = data ? 'Update Staff' : 'Add Staff';

    // Reset photo
    resetStaffPhoto();

    if (data) {
      document.getElementById('editStaffId').value = data.id;
      document.getElementById('staffName').value = data.name || '';
      document.getElementById('staffRole').value = data.role || '';
      document.getElementById('staffPhone').value = data.phone || '';
      document.getElementById('staffExperience').value = data.experience || '';
      
      // Set photo if exists
      if (data.image && data.image !== 'https://i.pravatar.cc/100?img=' + data.id) {
        staffPhotoDataURL = data.image;
        staffPhotoImg.src = data.image;
        staffPhotoPreview.classList.add('has-image');
        if (removePhotoBtn) removePhotoBtn.style.display = 'inline-flex';
      } else {
        staffPhotoImg.src = 'https://i.pravatar.cc/150?img=default';
      }
    } else {
      staffForm.reset();
      document.getElementById('editStaffId').value = '';
      resetStaffPhoto();
    }

    staffModal.classList.add('show');
  }

  function closeStaffModal() {
    staffModal.classList.remove('show');
    editingStaffId = null;
    staffForm.reset();
    resetStaffPhoto();
  }

  if (addStaffBtn) addStaffBtn.addEventListener('click', () => openStaffModal());
  if (staffModalClose) staffModalClose.addEventListener('click', closeStaffModal);
  if (staffModalCancel) staffModalCancel.addEventListener('click', closeStaffModal);

  staffModal.addEventListener('click', function(e) {
    if (e.target === this) closeStaffModal();
  });

  if (staffForm) {
    staffForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('staffName').value.trim();
      const role = document.getElementById('staffRole').value.trim();
      const phone = document.getElementById('staffPhone').value.trim();
      const experience = parseInt(document.getElementById('staffExperience').value) || 0;
      // Use uploaded photo or default
      const image = staffPhotoDataURL || 'https://i.pravatar.cc/100?img=' + Date.now();

      if (!name) {
        if (window.showToast) window.showToast('Please enter staff name');
        return;
      }

      if (editingStaffId) {
        const index = staffData.findIndex(s => s.id === editingStaffId);
        if (index !== -1) {
          staffData[index] = { ...staffData[index], name, role, phone, experience, image };
        }
        if (window.showToast) window.showToast('Staff updated successfully! ✅');
      } else {
        const newId = Math.max(...staffData.map(s => s.id), 0) + 1;
        staffData.push({ id: newId, name, role, phone, experience, image });
        if (window.showToast) window.showToast('Staff added successfully! ✅');
      }

      closeStaffModal();
      renderStaff();
      updateSidebarBadges();
    });
  }

  // =============================================================
  // 32. OFFER MODAL
  // =============================================================

  const offerModal = document.getElementById('createOfferModal');
  const offerModalClose = document.getElementById('offerModalClose');
  const offerModalCancel = document.getElementById('offerModalCancel');
  const addOfferBtn = document.getElementById('addOfferBtn');
  const offerForm = document.getElementById('createOfferForm');
  const offerSubmitBtn = document.getElementById('offerSubmitBtn');

  let editingOfferId = null;

  function openOfferModal(title = 'Create New Offer', data = null) {
    editingOfferId = data?.id || null;
    document.getElementById('offerModalTitle').textContent = title;
    offerSubmitBtn.textContent = data ? 'Update Offer' : 'Create Offer';

    if (data) {
      document.getElementById('editOfferId').value = data.id;
      document.getElementById('offerTitle').value = data.title || '';
      document.getElementById('offerDescription').value = data.description || '';
      document.getElementById('offerDiscount').value = data.discount || '';
      document.getElementById('offerCode').value = data.code || '';
      document.getElementById('offerStartDate').value = data.startDate || '';
      document.getElementById('offerEndDate').value = data.endDate || '';
      document.getElementById('offerStartTime').value = data.startTime || '00:00';
      document.getElementById('offerEndTime').value = data.endTime || '23:59';
    } else {
      offerForm.reset();
      document.getElementById('editOfferId').value = '';
    }

    offerModal.classList.add('show');
  }

  function closeOfferModal() {
    offerModal.classList.remove('show');
    editingOfferId = null;
    offerForm.reset();
  }

  if (addOfferBtn) addOfferBtn.addEventListener('click', () => openOfferModal());
  if (offerModalClose) offerModalClose.addEventListener('click', closeOfferModal);
  if (offerModalCancel) offerModalCancel.addEventListener('click', closeOfferModal);

  offerModal.addEventListener('click', function(e) {
    if (e.target === this) closeOfferModal();
  });

  if (offerForm) {
    offerForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const title = document.getElementById('offerTitle').value.trim();
      const description = document.getElementById('offerDescription').value.trim();
      const discount = parseInt(document.getElementById('offerDiscount').value) || 0;
      const code = document.getElementById('offerCode').value.trim().toUpperCase();
      const startDate = document.getElementById('offerStartDate').value;
      const endDate = document.getElementById('offerEndDate').value;
      const startTime = document.getElementById('offerStartTime').value || '00:00';
      const endTime = document.getElementById('offerEndTime').value || '23:59';

      if (!title) {
        if (window.showToast) window.showToast('Please enter offer title');
        return;
      }

      const offerData = {
        title,
        description,
        discount,
        code: code || title.replace(/\s/g, '').substring(0, 8).toUpperCase(),
        startDate: startDate || new Date().toISOString().split('T')[0],
        endDate: endDate || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
        startTime,
        endTime,
        status: 'active'
      };

      if (editingOfferId) {
        const index = offersData.findIndex(o => o.id === editingOfferId);
        if (index !== -1) {
          offersData[index] = { ...offersData[index], ...offerData };
        }
        if (window.showToast) window.showToast('Offer updated successfully! ✅');
      } else {
        const newId = Math.max(...offersData.map(o => o.id), 0) + 1;
        offersData.push({ id: newId, ...offerData });
        if (window.showToast) window.showToast('Offer created successfully! 🎉');
      }

      closeOfferModal();
      renderOffers();
      updateSidebarBadges();
    });
  }

  // =============================================================
  // 33. REPLY REVIEW MODAL
  // =============================================================

  const replyModal = document.getElementById('replyReviewModal');
  const replyModalClose = document.getElementById('replyModalClose');
  const replyModalCancel = document.getElementById('replyModalCancel');
  const replyForm = document.getElementById('replyReviewForm');

  function openReplyModal(review) {
    document.getElementById('replyReviewId').value = review.id;
    document.getElementById('replyReviewUser').value = review.user;
    document.getElementById('replyReviewComment').value = review.comment;
    document.getElementById('replyResponse').value = review.reply || '';
    replyModal.classList.add('show');
  }

  function closeReplyModal() {
    replyModal.classList.remove('show');
    replyForm.reset();
  }

  if (replyModalClose) replyModalClose.addEventListener('click', closeReplyModal);
  if (replyModalCancel) replyModalCancel.addEventListener('click', closeReplyModal);

  replyModal.addEventListener('click', function(e) {
    if (e.target === this) closeReplyModal();
  });

  if (replyForm) {
    replyForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const id = parseInt(document.getElementById('replyReviewId').value);
      const response = document.getElementById('replyResponse').value.trim();

      if (!response) {
        if (window.showToast) window.showToast('Please write a response');
        return;
      }

      const review = reviewsData.find(r => r.id === id);
      if (review) {
        review.reply = response;
        closeReplyModal();
        renderReviews(showAllReviews);
        updateSidebarBadges();
        if (window.showToast) window.showToast(`✅ Reply sent to ${review.user}`);
      }
    });
  }

  // =============================================================
  // 34. PROFILE EDIT MODE TOGGLE
  // =============================================================

  const editProfileBtn = document.getElementById('editProfileBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  const displayMode = document.getElementById('profileDisplayMode');
  const editMode = document.getElementById('profileEditMode');

  if (editProfileBtn) {
    editProfileBtn.addEventListener('click', function() {
      document.getElementById('profileSalonName').value = document.getElementById('displaySalonName').textContent;
      document.getElementById('profilePhone').value = document.getElementById('displayPhone').textContent;
      document.getElementById('profileCity').value = document.getElementById('displayCity').textContent.toLowerCase();
      document.getElementById('profileArea').value = document.getElementById('displayArea').textContent;
      document.getElementById('profileAddress').value = document.getElementById('displayAddress').textContent;
      document.getElementById('profileLocation').value = document.getElementById('displayLocation').textContent;
      document.getElementById('profileDescription').value = document.getElementById('displayDescription').textContent;
      
      const openTime = document.getElementById('displayOpenTime').textContent;
      const closeTime = document.getElementById('displayCloseTime').textContent;
      document.getElementById('profileOpenTime').value = convertToTimeInput(openTime);
      document.getElementById('profileCloseTime').value = convertToTimeInput(closeTime);
      
      displayMode.style.display = 'none';
      editMode.style.display = 'block';
      editProfileBtn.style.display = 'none';
    });
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', function() {
      displayMode.style.display = 'block';
      editMode.style.display = 'none';
      editProfileBtn.style.display = 'inline-flex';
    });
  }

  // =============================================================
  // 35. SALON PROFILE FORM
  // =============================================================

  document.getElementById('salonProfileForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const salonName = document.getElementById('profileSalonName').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();
    const city = document.getElementById('profileCity').value;
    const area = document.getElementById('profileArea').value.trim();
    const address = document.getElementById('profileAddress').value.trim();
    const location = document.getElementById('profileLocation').value.trim();
    const description = document.getElementById('profileDescription').value.trim();
    const openTime = document.getElementById('profileOpenTime').value;
    const closeTime = document.getElementById('profileCloseTime').value;

    if (!salonName) {
      if (window.showToast) window.showToast('Please enter salon name');
      return;
    }

    document.getElementById('displaySalonName').textContent = salonName;
    document.getElementById('displayPhone').textContent = phone || '-';
    document.getElementById('displayCity').textContent = capitalize(city);
    document.getElementById('displayArea').textContent = area || '-';
    document.getElementById('displayAddress').textContent = address || '-';
    document.getElementById('displayLocation').textContent = location || address || '-';
    document.getElementById('displayDescription').textContent = description || '-';
    document.getElementById('displayOpenTime').textContent = formatTimeDisplay(openTime);
    document.getElementById('displayCloseTime').textContent = formatTimeDisplay(closeTime);

    const sidebarName = document.getElementById('sidebarSalonName');
    if (sidebarName) sidebarName.textContent = salonName;

    const navName = document.getElementById('profileNameDisplay');
    if (navName) navName.textContent = salonName;

    const welcomeName = document.getElementById('welcomeSalonName');
    if (welcomeName) welcomeName.textContent = salonName;

    const profileTitle = document.getElementById('profileSectionTitle');
    if (profileTitle) profileTitle.textContent = salonName;

    const sidebarLocation = document.getElementById('sidebarSalonLocation');
    if (sidebarLocation) {
      const displayArea = area || 'Unknown Area';
      sidebarLocation.textContent = displayArea + ', ' + capitalize(city);
    }

    displayMode.style.display = 'block';
    editMode.style.display = 'none';
    editProfileBtn.style.display = 'inline-flex';

    if (window.showToast) {
      window.showToast('✅ Profile updated successfully!');
    }
  });

  // =============================================================
  // 36. CITY -> AREA DATALIST LINKING
  // =============================================================

  const profileCity = document.getElementById('profileCity');
  const profileArea = document.getElementById('profileArea');

  if (profileCity) {
    profileCity.addEventListener('change', function() {
      const city = this.value;
      const currentArea = profileArea ? profileArea.value : '';
      profileArea.setAttribute('data-current-value', currentArea);
      populateAreas(city);
    });

    const initialCity = profileCity.value || 'lahore';
    const initialArea = profileArea ? profileArea.value : '';
    profileArea.setAttribute('data-current-value', initialArea);
    populateAreas(initialCity);
  }

  // =============================================================
  // 37. NAVBAR DROPDOWN MENU
  // =============================================================

  const userDropdown = document.getElementById('dashboardUserDropdown');
  const dropdownMenu = document.getElementById('userDropdownMenu');
  const dropdownArrow = document.getElementById('dropdownArrow');

  if (userDropdown && dropdownMenu) {
    userDropdown.addEventListener('click', function(e) {
      e.stopPropagation();
      dropdownMenu.classList.toggle('open');
      if (dropdownArrow) dropdownArrow.classList.toggle('rotated');
    });

    document.addEventListener('click', function(e) {
      if (!userDropdown.contains(e.target)) {
        dropdownMenu.classList.remove('open');
        if (dropdownArrow) dropdownArrow.classList.remove('rotated');
      }
    });

    // Dropdown links navigation
    document.querySelector('.dropdown-profile-link')?.addEventListener('click', function(e) {
      e.preventDefault();
      const profileLink = document.querySelector('.sidebar-nav a[data-section="profile"]');
      if (profileLink) profileLink.click();
      dropdownMenu.classList.remove('open');
      if (dropdownArrow) dropdownArrow.classList.remove('rotated');
    });

    document.querySelector('.dropdown-settings-link')?.addEventListener('click', function(e) {
      e.preventDefault();
      const settingsLink = document.querySelector('.sidebar-nav a[data-section="settings"]');
      if (settingsLink) settingsLink.click();
      dropdownMenu.classList.remove('open');
      if (dropdownArrow) dropdownArrow.classList.remove('rotated');
    });
  }

  // =============================================================
  // 38. CREATE BOOKING MODAL
  // =============================================================

  const createBookingModal = document.getElementById('createBookingModal');
  const createBookingBtn = document.getElementById('createBookingBtn');
  const bookingModalClose = document.getElementById('bookingModalClose');
  const bookingModalCancel = document.getElementById('bookingModalCancel');
  const createBookingForm = document.getElementById('createBookingForm');

  if (createBookingBtn) {
    createBookingBtn.addEventListener('click', function() {
      createBookingModal.classList.add('show');
      const dateInput = document.getElementById('bookingDate');
      if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
      }
    });
  }

  function closeBookingModal() {
    createBookingModal.classList.remove('show');
    if (createBookingForm) createBookingForm.reset();
  }

  if (bookingModalClose) bookingModalClose.addEventListener('click', closeBookingModal);
  if (bookingModalCancel) bookingModalCancel.addEventListener('click', closeBookingModal);

  createBookingModal.addEventListener('click', function(e) {
    if (e.target === this) closeBookingModal();
  });

  document.getElementById('bookingTotal')?.addEventListener('input', function() {
    const total = parseInt(this.value) || 0;
    const advance = parseInt(document.getElementById('bookingAdvance')?.value) || 0;
    const remaining = document.getElementById('bookingRemaining');
    if (remaining) {
      remaining.value = Math.max(0, total - advance);
    }
  });

  document.getElementById('bookingAdvance')?.addEventListener('input', function() {
    const advance = parseInt(this.value) || 0;
    const total = parseInt(document.getElementById('bookingTotal')?.value) || 0;
    const remaining = document.getElementById('bookingRemaining');
    if (remaining) {
      remaining.value = Math.max(0, total - advance);
    }
  });

  if (createBookingForm) {
    createBookingForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const customer = document.getElementById('bookingCustomer').value.trim();
      const email = document.getElementById('bookingCustomerEmail').value.trim();
      const service = document.getElementById('bookingService').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      const advance = parseInt(document.getElementById('bookingAdvance').value) || 0;
      const remaining = parseInt(document.getElementById('bookingRemaining').value) || 0;
      const total = parseInt(document.getElementById('bookingTotal').value);
      const status = document.getElementById('bookingStatus').value;

      if (!customer || !email || !date || !total) {
        if (window.showToast) window.showToast('Please fill in all required fields');
        return;
      }

      const newBooking = createNewBooking({
        customer: customer,
        email: email,
        service: service,
        date: date,
        time: time,
        advance: advance,
        remaining: remaining,
        total: total,
        status: status
      });

      closeBookingModal();

      if (window.showToast) {
        window.showToast(`✅ Booking created for ${customer}!`);
      }
    });
  }

  // =============================================================
  // 39. QUICK ACTIONS
  // =============================================================

  const quickNewBooking = document.getElementById('quickNewBooking');
  if (quickNewBooking) {
    quickNewBooking.addEventListener('click', function() {
      const bookingsLink = document.querySelector('.sidebar-nav a[data-section="bookings"]');
      if (bookingsLink) bookingsLink.click();
      setTimeout(() => {
        if (createBookingBtn) createBookingBtn.click();
      }, 400);
    });
  }

  const quickAddService = document.getElementById('quickAddService');
  if (quickAddService) {
    quickAddService.addEventListener('click', function() {
      const servicesLink = document.querySelector('.sidebar-nav a[data-section="services"]');
      if (servicesLink) servicesLink.click();
      setTimeout(() => {
        if (addServiceBtn) addServiceBtn.click();
      }, 400);
    });
  }

  const quickCreateOffer = document.getElementById('quickCreateOffer');
  if (quickCreateOffer) {
    quickCreateOffer.addEventListener('click', function() {
      const offersLink = document.querySelector('.sidebar-nav a[data-section="offers"]');
      if (offersLink) offersLink.click();
      setTimeout(() => {
        if (addOfferBtn) addOfferBtn.click();
      }, 400);
    });
  }

  const quickAddStaff = document.getElementById('quickAddStaff');
  if (quickAddStaff) {
    quickAddStaff.addEventListener('click', function() {
      const staffLink = document.querySelector('.sidebar-nav a[data-section="staff"]');
      if (staffLink) staffLink.click();
      setTimeout(() => {
        if (addStaffBtn) addStaffBtn.click();
      }, 400);
    });
  }

  // =============================================================
  // 40. VIEW ALL BOOKINGS LINK
  // =============================================================

  const viewAllBookings = document.querySelector('.section-header-small .view-all-link');
  if (viewAllBookings) {
    viewAllBookings.addEventListener('click', function(e) {
      e.preventDefault();
      const bookingsLink = document.querySelector('.sidebar-nav a[data-section="bookings"]');
      if (bookingsLink) bookingsLink.click();
    });
  }

  // =============================================================
  // 41. TOAST SHOW FUNCTION (Fallback)
  // =============================================================

  if (typeof window.showToast !== 'function') {
    window.showToast = function(message) {
      if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(window.toastTimer);
        window.toastTimer = setTimeout(() => {
          toast.classList.remove('show');
        }, 3000);
      }
    };
  }

  // =============================================================
  // 42. AUTO-REFRESH (Every 15 seconds)
  // =============================================================

  function autoRefresh() {
    checkForNewBookings();
    renderRecentBookings();
    updateStats();
    updateSidebarBadges();
    
    // Refresh bookings with current filter
    const activeFilter = document.querySelector('.filter-tab.active')?.dataset?.filter || 'all';
    const search = bookingSearch ? bookingSearch.value : '';
    renderAllBookings(activeFilter, search);
  }

  lastBookingCount = bookingsData.length;
  setInterval(autoRefresh, 15000);

  // =============================================================
  // 43. INITIAL RENDER
  // =============================================================

  populateDatalists();
  renderRecentBookings();
  renderAllBookings('all');
  renderServices();
  renderStaff();
  renderOffers();
  renderReviews(false);
  updateStats();
  updateSidebarBadges();

  setTimeout(() => {
    if (window.showToast) {
      window.showToast('👋 Welcome back, Envy Salon!', 3000);
    }
  }, 1000);

})();