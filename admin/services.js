/* ============================================================
   ADMIN/SERVICES.JS — Services Management Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. SERVICES DATA
  // =============================================================

  const servicesData = [
    { id: 1, name: 'Bridal Makeup', category: 'bridal', priceMin: 25000, priceMax: 60000, duration: 120, salons: 24, popular: true, description: 'Complete bridal makeup with premium products and airbrush.' },
    { id: 2, name: 'Haircut & Styling', category: 'hair', priceMin: 1500, priceMax: 3500, duration: 45, salons: 42, popular: true, description: 'Professional haircut with styling and blow-dry.' },
    { id: 3, name: 'Hair Color', category: 'hair', priceMin: 4000, priceMax: 12000, duration: 90, salons: 38, popular: true, description: 'Full hair coloring with premium professional brands.' },
    { id: 4, name: 'Facial & Skin Care', category: 'spa', priceMin: 2500, priceMax: 6000, duration: 50, salons: 45, popular: true, description: 'Deep cleansing, exfoliating, and rejuvenating facial.' },
    { id: 5, name: 'Manicure', category: 'nails', priceMin: 800, priceMax: 1500, duration: 30, salons: 50, popular: false, description: 'Professional nail care, shaping, and polish application.' },
    { id: 6, name: 'Pedicure', category: 'nails', priceMin: 1200, priceMax: 2500, duration: 40, salons: 35, popular: false, description: 'Complete foot care, exfoliation, and nail treatment.' },
    { id: 7, name: 'Nail Art', category: 'nails', priceMin: 1500, priceMax: 3000, duration: 45, salons: 28, popular: true, description: 'Creative nail art designs and patterns.' },
    { id: 8, name: 'Spa & Massage', category: 'spa', priceMin: 3500, priceMax: 8000, duration: 60, salons: 18, popular: false, description: 'Relaxing full-body massage and spa therapy.' },
    { id: 9, name: 'Waxing', category: 'spa', priceMin: 1500, priceMax: 4000, duration: 30, salons: 32, popular: false, description: 'Gentle hair removal with premium wax products.' },
    { id: 10, name: 'Lashes & Brows', category: 'spa', priceMin: 2000, priceMax: 5000, duration: 40, salons: 22, popular: true, description: 'Professional lash extensions and brow shaping.' },
    { id: 11, name: 'Keratin Treatment', category: 'hair', priceMin: 8000, priceMax: 15000, duration: 120, salons: 12, popular: false, description: 'Smoothing keratin treatment for frizz-free hair.' },
    { id: 12, name: 'Party Makeup', category: 'makeup', priceMin: 6000, priceMax: 15000, duration: 60, salons: 30, popular: false, description: 'Glamorous makeup for parties, weddings, and events.' },
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const tableBody = document.getElementById('servicesTableBody');
  const categoryFilter = document.getElementById('serviceCategoryFilter');
  const searchInput = document.getElementById('serviceSearch');
  const applyFiltersBtn = document.getElementById('applyServiceFilters');
  const resetFiltersBtn = document.getElementById('resetServiceFilters');
  const selectAll = document.getElementById('selectAll');

  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageNumbers = document.getElementById('pageNumbers');

  // Modal
  const modal = document.getElementById('addServiceModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const addServiceBtn = document.getElementById('addServiceBtn');
  const addServiceForm = document.getElementById('addServiceForm');
  const modalTitle = document.getElementById('modalTitle');

  // =============================================================
  // 3. STATE
  // =============================================================

  let currentPage = 1;
  const itemsPerPage = 8;
  let filteredServices = [...servicesData];
  let selectedServices = new Set();
  let editingServiceId = null;

  // =============================================================
  // 4. RENDER SERVICES
  // =============================================================

  function renderServices() {
    filteredServices = getFilteredServices();

    const total = filteredServices.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredServices.slice(start, end);

    // Update stats
    document.getElementById('totalServices').textContent = servicesData.length;
    const categories = new Set(servicesData.map(s => s.category));
    document.getElementById('totalCategories').textContent = categories.size;
    document.getElementById('popularServices').textContent = servicesData.filter(s => s.popular).length;
    document.getElementById('salonsOffering').textContent = new Set(servicesData.map(s => s.salons)).size;

    if (pageItems.length === 0) {
      tableBody.innerHTML = `
        <tr><td colspan="8" style="text-align:center;padding:40px;color:var(--gray,#666);">
          <i class="fas fa-scissors" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
          No services found
        </td></tr>
      `;
    } else {
      tableBody.innerHTML = pageItems.map(service => `
        <tr>
          <td><input type="checkbox" class="service-select" data-id="${service.id}" ${selectedServices.has(service.id) ? 'checked' : ''} /></td>
          <td><span class="service-name">${service.name}</span></td>
          <td><span class="service-category ${service.category}">${capitalize(service.category)}</span></td>
          <td><span class="service-price">Rs. ${formatPrice(service.priceMin)} - ${formatPrice(service.priceMax)}</span></td>
          <td>${service.duration} min</td>
          <td>${service.salons}</td>
          <td><span class="popular-badge-sm ${service.popular ? '' : 'inactive'}">${service.popular ? '🔥 Popular' : '—'}</span></td>
          <td>
            <div class="action-btns">
              <button class="edit-btn" onclick="editService(${service.id})">Edit</button>
              <button class="delete-btn" onclick="deleteService(${service.id})">Delete</button>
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
        if (page !== currentPage) { currentPage = page; renderServices(); }
      });
    });
  }

  // =============================================================
  // 5. FILTER FUNCTIONS
  // =============================================================

  function getFilteredServices() {
    let result = [...servicesData];
    const category = categoryFilter.value;
    if (category !== 'all') result = result.filter(s => s.category === category);
    const search = searchInput.value.trim().toLowerCase();
    if (search) result = result.filter(s => s.name.toLowerCase().includes(search) || s.category.includes(search));
    return result;
  }

  // =============================================================
  // 6. HELPER FUNCTIONS
  // =============================================================

  function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }
  function formatPrice(price) { return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.service-select');
    const checked = document.querySelectorAll('.service-select:checked');
    if (selectAll) selectAll.checked = checkboxes.length > 0 && checkboxes.length === checked.length;
  }

  // =============================================================
  // 7. GLOBAL FUNCTIONS
  // =============================================================

  window.editService = function(id) {
    const service = servicesData.find(s => s.id === id);
    if (!service) return;
    editingServiceId = id;
    modalTitle.textContent = 'Edit Service';
    document.getElementById('serviceName').value = service.name;
    document.getElementById('serviceCategory').value = service.category;
    document.getElementById('servicePriceMin').value = service.priceMin;
    document.getElementById('servicePriceMax').value = service.priceMax;
    document.getElementById('serviceDuration').value = service.duration;
    document.getElementById('serviceDescription').value = service.description || '';
    document.getElementById('servicePopular').checked = service.popular;
    modal.classList.add('show');
  };

  window.deleteService = function(id) {
    const service = servicesData.find(s => s.id === id);
    if (service && confirm(`Delete "${service.name}"? This will remove it from all salons.`)) {
      const index = servicesData.findIndex(s => s.id === id);
      if (index !== -1) { servicesData.splice(index, 1); renderServices(); if (window.showToast) window.showToast(`"${service.name}" deleted 🗑️`); }
    }
  };

  // =============================================================
  // 8. EVENT LISTENERS
  // =============================================================

  applyFiltersBtn.addEventListener('click', function() { currentPage = 1; renderServices(); if (window.showToast) window.showToast('Filters applied ✅'); });
  resetFiltersBtn.addEventListener('click', function() { categoryFilter.value = 'all'; searchInput.value = ''; currentPage = 1; renderServices(); if (window.showToast) window.showToast('Filters reset ✅'); });
  searchInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') applyFiltersBtn.click(); });

  if (selectAll) {
    selectAll.addEventListener('change', function() {
      document.querySelectorAll('.service-select').forEach(cb => {
        cb.checked = this.checked;
        const id = parseInt(cb.dataset.id);
        if (this.checked) selectedServices.add(id); else selectedServices.delete(id);
      });
    });
  }

  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('service-select')) {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) selectedServices.add(id); else selectedServices.delete(id);
      updateSelectAllState();
    }
  });

  prevPageBtn.addEventListener('click', function() { if (currentPage > 1) { currentPage--; renderServices(); } });
  nextPageBtn.addEventListener('click', function() { const totalPages = Math.ceil(filteredServices.length / itemsPerPage); if (currentPage < totalPages) { currentPage++; renderServices(); } });

  // =============================================================
  // 9. MODAL HANDLING
  // =============================================================

  function openModal() { modal.classList.add('show'); addServiceForm.reset(); editingServiceId = null; modalTitle.textContent = 'Add New Service'; }
  function closeModal() { modal.classList.remove('show'); editingServiceId = null; }

  if (addServiceBtn) addServiceBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) { if (e.target === this) closeModal(); });

  if (addServiceForm) {
    addServiceForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('serviceName').value.trim();
      const category = document.getElementById('serviceCategory').value;
      const priceMin = parseInt(document.getElementById('servicePriceMin').value) || 0;
      const priceMax = parseInt(document.getElementById('servicePriceMax').value) || 0;
      const duration = parseInt(document.getElementById('serviceDuration').value) || 30;
      const description = document.getElementById('serviceDescription').value.trim();
      const popular = document.getElementById('servicePopular').checked;

      if (!name) { if (window.showToast) window.showToast('Service name is required'); return; }

      if (editingServiceId) {
        const index = servicesData.findIndex(s => s.id === editingServiceId);
        if (index !== -1) {
          servicesData[index] = { ...servicesData[index], name, category, priceMin, priceMax, duration, description, popular };
          if (window.showToast) window.showToast('Service updated ✅');
        }
      } else {
        const newService = { id: Math.max(...servicesData.map(s => s.id), 0) + 1, name, category, priceMin, priceMax, duration, salons: 0, popular, description };
        servicesData.push(newService);
        if (window.showToast) window.showToast('Service added ✅');
      }
      closeModal();
      renderServices();
    });
  }

  // =============================================================
  // 10. INITIAL RENDER
  // =============================================================

  renderServices();

})();