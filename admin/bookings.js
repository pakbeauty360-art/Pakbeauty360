/* ============================================================
   ADMIN/BOOKINGS.JS — Booking Management Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. BOOKINGS DATA
  // =============================================================

  const bookingsData = [
    { id: 1, customer: 'Ayesha Khan', customerEmail: 'ayesha@email.com', salon: 'Envy Salon & Spa', service: 'Bridal Makeup', date: '2026-08-20', time: '10:00 AM', amount: '₹25,000', status: 'upcoming' },
    { id: 2, customer: 'Sana Tariq', customerEmail: 'sana@email.com', salon: 'Envy Salon & Spa', service: 'Hair Color', date: '2026-08-20', time: '02:30 PM', amount: '₹12,000', status: 'upcoming' },
    { id: 3, customer: 'Mehwish Ali', customerEmail: 'mehwish@email.com', salon: "Nabila's Salon", service: 'Facial', date: '2026-08-19', time: '11:00 AM', amount: '₹4,500', status: 'completed' },
    { id: 4, customer: 'Zara Ahmed', customerEmail: 'zara@email.com', salon: "Nabila's Salon", service: 'Manicure', date: '2026-08-19', time: '04:00 PM', amount: '₹1,500', status: 'completed' },
    { id: 5, customer: 'Fatima Noor', customerEmail: 'fatima@email.com', salon: 'Sabs The Salon', service: 'Haircut & Styling', date: '2026-08-21', time: '09:30 AM', amount: '₹3,500', status: 'upcoming' },
    { id: 6, customer: 'Hira Malik', customerEmail: 'hira@email.com', salon: 'Envy Salon & Spa', service: 'Bridal Makeup', date: '2026-08-18', time: '08:00 AM', amount: '₹25,000', status: 'cancelled' },
    { id: 7, customer: 'Nadia Sheikh', customerEmail: 'nadia@email.com', salon: 'Radiance Salon', service: 'Waxing', date: '2026-08-20', time: '12:00 PM', amount: '₹2,500', status: 'upcoming' },
    { id: 8, customer: 'Rabia Chughtai', customerEmail: 'rabia@email.com', salon: 'Glamour Studio', service: 'Nail Art', date: '2026-08-22', time: '03:00 PM', amount: '₹2,000', status: 'upcoming' },
    { id: 9, customer: 'Saima Javed', customerEmail: 'saima@email.com', salon: 'Radiance Salon', service: 'Spa & Massage', date: '2026-08-19', time: '06:00 PM', amount: '₹6,500', status: 'completed' },
    { id: 10, customer: 'Ammara Hassan', customerEmail: 'ammara@email.com', salon: 'Aura Salon & Spa', service: 'Lashes & Brows', date: '2026-08-23', time: '11:30 AM', amount: '₹3,000', status: 'upcoming' },
    { id: 11, customer: 'Sarah Ahmed', customerEmail: 'sarah@email.com', salon: 'Envy Salon & Spa', service: 'Hair Treatment', date: '2026-08-17', time: '02:00 PM', amount: '₹4,000', status: 'completed' },
    { id: 12, customer: 'Maria Khan', customerEmail: 'maria@email.com', salon: "Nabila's Salon", service: 'Bridal Makeup', date: '2026-08-16', time: '09:00 AM', amount: '₹35,000', status: 'completed' },
    { id: 13, customer: 'Hina Tariq', customerEmail: 'hina@email.com', salon: 'Glamour Studio', service: 'Hair Color', date: '2026-08-14', time: '03:30 PM', amount: '₹10,000', status: 'cancelled' },
    { id: 14, customer: 'Ayesha Malik', customerEmail: 'ayesham@email.com', salon: 'Sabs The Salon', service: 'Facial', date: '2026-08-15', time: '10:00 AM', amount: '₹3,500', status: 'completed' },
    { id: 15, customer: 'Zara Noor', customerEmail: 'zaran@email.com', salon: 'Blush Beauty Lounge', service: 'Manicure', date: '2026-08-24', time: '04:00 PM', amount: '₹1,500', status: 'upcoming' },
    { id: 16, customer: 'Fatima Ali', customerEmail: 'fatimaa@email.com', salon: 'Aura Salon & Spa', service: 'Bridal Package', date: '2026-08-25', time: '08:00 AM', amount: '₹55,000', status: 'upcoming' },
    { id: 17, customer: 'Mehwish Noor', customerEmail: 'mehwishn@email.com', salon: 'Radiance Salon', service: 'Waxing', date: '2026-08-13', time: '11:00 AM', amount: '₹2,000', status: 'completed' },
    { id: 18, customer: 'Sana Khan', customerEmail: 'sanak@email.com', salon: 'Envy Salon & Spa', service: 'Haircut & Styling', date: '2026-08-12', time: '02:00 PM', amount: '₹2,500', status: 'completed' },
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const tableBody = document.getElementById('bookingsTableBody');
  const statusFilter = document.getElementById('bookingStatusFilter');
  const salonFilter = document.getElementById('bookingSalonFilter');
  const dateFilter = document.getElementById('bookingDateFilter');
  const searchInput = document.getElementById('bookingSearch');
  const applyFiltersBtn = document.getElementById('applyBookingFilters');
  const resetFiltersBtn = document.getElementById('resetBookingFilters');
  const selectAll = document.getElementById('selectAll');

  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageNumbers = document.getElementById('pageNumbers');

  // Modal
  const viewModal = document.getElementById('viewBookingModal');
  const viewModalClose = document.getElementById('viewModalClose');
  const bookingDetails = document.getElementById('bookingDetails');

  // =============================================================
  // 3. STATE
  // =============================================================

  let currentPage = 1;
  const itemsPerPage = 8;
  let filteredBookings = [...bookingsData];
  let selectedBookings = new Set();

  // =============================================================
  // 4. RENDER BOOKINGS
  // =============================================================

  function renderBookings() {
    filteredBookings = getFilteredBookings();

    const total = filteredBookings.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredBookings.slice(start, end);

    if (pageItems.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="9" style="text-align:center;padding:40px;color:var(--gray,#666);">
            <i class="fas fa-calendar" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
            No bookings found
          </td>
        </tr>
      `;
    } else {
      tableBody.innerHTML = pageItems.map(booking => `
        <tr>
          <td>
            <input type="checkbox" class="booking-select" data-id="${booking.id}" ${selectedBookings.has(booking.id) ? 'checked' : ''} />
          </td>
          <td><span class="booking-id">#${String(booking.id).padStart(4, '0')}</span></td>
          <td>
            <div class="customer-cell">
              <img src="https://i.pravatar.cc/100?img=${booking.id + 15}" alt="${booking.customer}" loading="lazy" />
              <div>
                <div class="customer-name">${booking.customer}</div>
                <div class="customer-email">${booking.customerEmail}</div>
              </div>
            </div>
          </td>
          <td>${booking.salon}</td>
          <td>
            <div class="service-cell">${booking.service}</div>
          </td>
          <td>
            <div>${formatDate(booking.date)}</div>
            <small style="color:var(--gray,#666);font-size:11px;">${booking.time}</small>
          </td>
          <td><span class="amount">${booking.amount}</span></td>
          <td><span class="status-badge ${booking.status}">${capitalize(booking.status)}</span></td>
          <td>
            <div class="action-btns">
              <button class="view-btn" onclick="viewBooking(${booking.id})">View</button>
              ${booking.status !== 'cancelled' ? `<button class="cancel-btn" onclick="cancelBooking(${booking.id})">Cancel</button>` : ''}
            </div>
          </td>
        </tr>
      `).join('');
    }

    renderPagination(totalPages);
    prevPageBtn.disabled = currentPage <= 1;
    nextPageBtn.disabled = currentPage >= totalPages || totalPages === 0;

    updateSelectAllState();
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      pageNumbers.innerHTML = '';
      return;
    }

    let html = '';
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      html += `
        <button class="page-num ${i === currentPage ? 'active' : ''}" data-page="${i}">
          ${i}
        </button>
      `;
    }

    pageNumbers.innerHTML = html;

    document.querySelectorAll('.page-num').forEach(btn => {
      btn.addEventListener('click', function() {
        const page = parseInt(this.dataset.page);
        if (page !== currentPage) {
          currentPage = page;
          renderBookings();
        }
      });
    });
  }

  // =============================================================
  // 5. FILTER FUNCTIONS
  // =============================================================

  function getFilteredBookings() {
    let result = [...bookingsData];

    const status = statusFilter.value;
    if (status !== 'all') {
      result = result.filter(b => b.status === status);
    }

    const salon = salonFilter.value;
    if (salon !== 'all') {
      const salonMap = {
        'envy-salon': 'Envy Salon & Spa',
        'nabils-salon': "Nabila's Salon",
        'sabs-salon': 'Sabs The Salon',
        'glamour-studio': 'Glamour Studio'
      };
      const salonName = salonMap[salon];
      if (salonName) {
        result = result.filter(b => b.salon === salonName);
      }
    }

    const dateRange = dateFilter.value;
    if (dateRange !== 'all') {
      const now = new Date();
      let startDate = new Date();

      switch (dateRange) {
        case 'today':
          startDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          startDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(now.getMonth() - 1);
          break;
        default:
          startDate = null;
      }

      if (startDate) {
        result = result.filter(b => new Date(b.date) >= startDate);
      }
    }

    const search = searchInput.value.trim().toLowerCase();
    if (search) {
      result = result.filter(b =>
        b.customer.toLowerCase().includes(search) ||
        b.customerEmail.toLowerCase().includes(search) ||
        b.salon.toLowerCase().includes(search) ||
        b.service.toLowerCase().includes(search)
      );
    }

    return result;
  }

  // =============================================================
  // 6. HELPER FUNCTIONS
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

  function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.booking-select');
    const checked = document.querySelectorAll('.booking-select:checked');
    if (selectAll) {
      selectAll.checked = checkboxes.length > 0 && checkboxes.length === checked.length;
    }
  }

  // =============================================================
  // 7. GLOBAL FUNCTIONS (Used in HTML onclick)
  // =============================================================

  window.viewBooking = function(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (!booking) return;

    bookingDetails.innerHTML = `
      <div class="booking-detail-grid">
        <div class="detail-item">
          <label>Booking ID</label>
          <div class="value">#${String(booking.id).padStart(4, '0')}</div>
        </div>
        <div class="detail-item">
          <label>Status</label>
          <div class="value"><span class="status-badge ${booking.status}">${capitalize(booking.status)}</span></div>
        </div>
        <div class="detail-item">
          <label>Customer</label>
          <div class="value">${booking.customer}</div>
        </div>
        <div class="detail-item">
          <label>Email</label>
          <div class="value">${booking.customerEmail}</div>
        </div>
        <div class="detail-item">
          <label>Salon</label>
          <div class="value">${booking.salon}</div>
        </div>
        <div class="detail-item">
          <label>Service</label>
          <div class="value">${booking.service}</div>
        </div>
        <div class="detail-item">
          <label>Date</label>
          <div class="value">${formatDate(booking.date)}</div>
        </div>
        <div class="detail-item">
          <label>Time</label>
          <div class="value">${booking.time}</div>
        </div>
        <div class="detail-item">
          <label>Amount</label>
          <div class="value" style="color:var(--pink,#d92d78);font-size:20px;">${booking.amount}</div>
        </div>
        <div class="detail-divider"></div>
      </div>
      <div class="modal-actions-footer">
        <button class="btn-secondary" onclick="closeViewModal()">Close</button>
        ${booking.status !== 'cancelled' ? `<button class="btn-danger" onclick="cancelBooking(${booking.id}); closeViewModal();">Cancel Booking</button>` : ''}
        <button class="btn-success" onclick="window.showToast('Booking confirmed!'); closeViewModal();">Confirm Booking</button>
      </div>
    `;

    viewModal.classList.add('show');
  };

  window.closeViewModal = function() {
    viewModal.classList.remove('show');
  };

  window.cancelBooking = function(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (booking && confirm(`Cancel booking #${String(id).padStart(4, '0')} for ${booking.customer}?`)) {
      booking.status = 'cancelled';
      renderBookings();
      if (window.showToast) window.showToast(`Booking #${String(id).padStart(4, '0')} cancelled ❌`);
    }
  };

  // =============================================================
  // 8. EVENT LISTENERS
  // =============================================================

  applyFiltersBtn.addEventListener('click', function() {
    currentPage = 1;
    renderBookings();
    if (window.showToast) window.showToast('Filters applied ✅');
  });

  resetFiltersBtn.addEventListener('click', function() {
    statusFilter.value = 'all';
    salonFilter.value = 'all';
    dateFilter.value = 'all';
    searchInput.value = '';
    currentPage = 1;
    renderBookings();
    if (window.showToast) window.showToast('Filters reset ✅');
  });

  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      applyFiltersBtn.click();
    }
  });

  if (selectAll) {
    selectAll.addEventListener('change', function() {
      document.querySelectorAll('.booking-select').forEach(cb => {
        cb.checked = this.checked;
        const id = parseInt(cb.dataset.id);
        if (this.checked) {
          selectedBookings.add(id);
        } else {
          selectedBookings.delete(id);
        }
      });
    });
  }

  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('booking-select')) {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) {
        selectedBookings.add(id);
      } else {
        selectedBookings.delete(id);
      }
      updateSelectAllState();
    }
  });

  prevPageBtn.addEventListener('click', function() {
    if (currentPage > 1) {
      currentPage--;
      renderBookings();
    }
  });

  nextPageBtn.addEventListener('click', function() {
    const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderBookings();
    }
  });

  // Close modal on backdrop click
  viewModal.addEventListener('click', function(e) {
    if (e.target === this) {
      closeViewModal();
    }
  });

  if (viewModalClose) {
    viewModalClose.addEventListener('click', closeViewModal);
  }

  // =============================================================
  // 9. INITIAL RENDER
  // =============================================================

  renderBookings();

})();