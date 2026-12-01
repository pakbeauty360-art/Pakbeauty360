/* ============================================================
   ADMIN/OFFERS.JS — Offers Management Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. OFFERS DATA
  // =============================================================

  const offersData = [
    { id: 1, title: '20% Off Summer Special', code: 'SUMMER20', discount: 20, description: 'Enjoy 20% off all services this summer!', startDate: '2026-06-01', endDate: '2026-08-31', status: 'active', salons: 'Envy Salon, Nabila\'s Salon' },
    { id: 2, title: 'Bridal Package Deal', code: 'BRIDE15', discount: 15, description: '15% off on all bridal packages', startDate: '2026-07-01', endDate: '2026-10-15', status: 'active', salons: 'Sabs The Salon, Glamour Studio' },
    { id: 3, title: 'New Customer Welcome', code: 'WELCOME20', discount: 20, description: '20% off for first-time customers', startDate: '2026-01-01', endDate: '2026-12-31', status: 'active', salons: 'All Salons' },
    { id: 4, title: 'Winter Glow Package', code: 'GLOW15', discount: 15, description: 'Special winter skincare package', startDate: '2026-11-01', endDate: '2026-12-31', status: 'upcoming', salons: 'Radiance Salon, Aura Salon' },
    { id: 5, title: 'Weekend Waxing Special', code: 'WAX25', discount: 25, description: '25% off waxing services on weekends', startDate: '2026-07-01', endDate: '2026-07-31', status: 'expired', salons: 'Blush Beauty Lounge' },
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const tableBody = document.getElementById('offersTableBody');
  const statusFilter = document.getElementById('offerStatusFilter');
  const searchInput = document.getElementById('offerSearch');
  const applyFiltersBtn = document.getElementById('applyOfferFilters');
  const resetFiltersBtn = document.getElementById('resetOfferFilters');
  const selectAll = document.getElementById('selectAll');

  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageNumbers = document.getElementById('pageNumbers');

  const modal = document.getElementById('addOfferModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const addOfferBtn = document.getElementById('addOfferBtn');
  const addOfferForm = document.getElementById('addOfferForm');

  // =============================================================
  // 3. STATE
  // =============================================================

  let currentPage = 1;
  const itemsPerPage = 8;
  let filteredOffers = [...offersData];
  let selectedOffers = new Set();

  // =============================================================
  // 4. RENDER OFFERS
  // =============================================================

  function renderOffers() {
    filteredOffers = getFilteredOffers();

    // Update stats
    document.getElementById('totalOffers').textContent = offersData.length;
    document.getElementById('activeOffers').textContent = offersData.filter(o => o.status === 'active').length;
    const expiring = offersData.filter(o => o.status === 'active' && new Date(o.endDate) < new Date(Date.now() + 7 * 86400000));
    document.getElementById('expiringSoon').textContent = expiring.length;
    document.getElementById('offersSalons').textContent = new Set(offersData.map(o => o.salons.split(', ').flat())).size;

    const total = filteredOffers.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredOffers.slice(start, end);

    if (pageItems.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--gray,#666);">
        <i class="fas fa-tags" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>No offers found</td></tr>`;
    } else {
      tableBody.innerHTML = pageItems.map(offer => `
        <tr>
          <td><input type="checkbox" class="offer-select" data-id="${offer.id}" ${selectedOffers.has(offer.id) ? 'checked' : ''} /></td>
          <td><strong>${offer.title}</strong></td>
          <td><span style="font-family:monospace;background:#f5f5f5;padding:2px 10px;border-radius:4px;">${offer.code}</span></td>
          <td><span style="font-weight:700;color:var(--pink,#d92d78);">${offer.discount}% OFF</span></td>
          <td>${formatDate(offer.endDate)}</td>
          <td><span class="status-badge ${offer.status}">${capitalize(offer.status)}</span></td>
          <td>${offer.salons}</td>
          <td>
            <div class="action-btns">
              <button class="edit-btn" onclick="editOffer(${offer.id})">Edit</button>
              <button class="delete-btn" onclick="deleteOffer(${offer.id})">Delete</button>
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
    if (totalPages <= 1) { pageNumbers.innerHTML = ''; return; }
    let html = '';
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    if (endPage - startPage < maxVisible - 1) startPage = Math.max(1, endPage - maxVisible + 1);
    for (let i = startPage; i <= endPage; i++) {
      html += `<button class="page-num ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    pageNumbers.innerHTML = html;
    document.querySelectorAll('.page-num').forEach(btn => {
      btn.addEventListener('click', function() {
        const page = parseInt(this.dataset.page);
        if (page !== currentPage) { currentPage = page; renderOffers(); }
      });
    });
  }

  // =============================================================
  // 5. FILTER FUNCTIONS
  // =============================================================

  function getFilteredOffers() {
    let result = [...offersData];
    const status = statusFilter.value;
    if (status !== 'all') result = result.filter(o => o.status === status);
    const search = searchInput.value.trim().toLowerCase();
    if (search) result = result.filter(o => o.title.toLowerCase().includes(search) || o.code.toLowerCase().includes(search));
    return result;
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}, ${parts[0]}`;
  }

  function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }

  function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.offer-select');
    const checked = document.querySelectorAll('.offer-select:checked');
    if (selectAll) selectAll.checked = checkboxes.length > 0 && checkboxes.length === checked.length;
  }

  // =============================================================
  // 6. GLOBAL FUNCTIONS
  // =============================================================

  window.editOffer = function(id) {
    const offer = offersData.find(o => o.id === id);
    if (!offer) return;
    document.getElementById('modalTitle').textContent = 'Edit Offer';
    document.getElementById('offerTitle').value = offer.title;
    document.getElementById('offerCode').value = offer.code;
    document.getElementById('offerDiscount').value = offer.discount;
    document.getElementById('offerDescription').value = offer.description || '';
    document.getElementById('offerStartDate').value = offer.startDate || '';
    document.getElementById('offerEndDate').value = offer.endDate;
    document.getElementById('offerSalons').value = offer.salons;
    document.getElementById('offerActive').checked = offer.status === 'active';
    modal.classList.add('show');
  };

  window.deleteOffer = function(id) {
    const offer = offersData.find(o => o.id === id);
    if (offer && confirm(`Delete "${offer.title}"?`)) {
      const index = offersData.findIndex(o => o.id === id);
      if (index !== -1) { offersData.splice(index, 1); renderOffers(); if (window.showToast) window.showToast(`"${offer.title}" deleted 🗑️`); }
    }
  };

  // =============================================================
  // 7. EVENT LISTENERS
  // =============================================================

  applyFiltersBtn.addEventListener('click', function() { currentPage = 1; renderOffers(); if (window.showToast) window.showToast('Filters applied ✅'); });
  resetFiltersBtn.addEventListener('click', function() { statusFilter.value = 'all'; searchInput.value = ''; currentPage = 1; renderOffers(); if (window.showToast) window.showToast('Filters reset ✅'); });
  searchInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') applyFiltersBtn.click(); });

  if (selectAll) {
    selectAll.addEventListener('change', function() {
      document.querySelectorAll('.offer-select').forEach(cb => {
        cb.checked = this.checked;
        const id = parseInt(cb.dataset.id);
        if (this.checked) selectedOffers.add(id); else selectedOffers.delete(id);
      });
    });
  }

  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('offer-select')) {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) selectedOffers.add(id); else selectedOffers.delete(id);
      updateSelectAllState();
    }
  });

  prevPageBtn.addEventListener('click', function() { if (currentPage > 1) { currentPage--; renderOffers(); } });
  nextPageBtn.addEventListener('click', function() { const totalPages = Math.ceil(filteredOffers.length / itemsPerPage); if (currentPage < totalPages) { currentPage++; renderOffers(); } });

  // =============================================================
  // 8. MODAL HANDLING
  // =============================================================

  function openModal() { modal.classList.add('show'); addOfferForm.reset(); document.getElementById('modalTitle').textContent = 'Create New Offer'; }
  function closeModal() { modal.classList.remove('show'); }

  if (addOfferBtn) addOfferBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) { if (e.target === this) closeModal(); });

  if (addOfferForm) {
    addOfferForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const title = document.getElementById('offerTitle').value.trim();
      const code = document.getElementById('offerCode').value.trim().toUpperCase();
      const discount = parseInt(document.getElementById('offerDiscount').value) || 0;
      const description = document.getElementById('offerDescription').value.trim();
      const startDate = document.getElementById('offerStartDate').value;
      const endDate = document.getElementById('offerEndDate').value;
      const salons = document.getElementById('offerSalons').value.trim() || 'All Salons';
      const isActive = document.getElementById('offerActive').checked;

      if (!title || !code || !endDate) { if (window.showToast) window.showToast('Please fill in all required fields'); return; }

      const newOffer = {
        id: Math.max(...offersData.map(o => o.id), 0) + 1,
        title,
        code,
        discount,
        description,
        startDate,
        endDate,
        status: isActive ? 'active' : 'upcoming',
        salons
      };
      offersData.push(newOffer);
      closeModal();
      renderOffers();
      if (window.showToast) window.showToast('Offer created successfully! 🎉');
    });
  }

  // =============================================================
  // 9. INITIAL RENDER
  // =============================================================

  renderOffers();

})();