/* ============================================================
   ADMIN/SALONS.JS — Salon Management Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. SALON DATA
  // =============================================================

  const salonsData = [
    {
      id: 1,
      name: 'Envy Salon & Spa',
      owner: 'Sarah Ahmed',
      email: 'sarah@envysalon.pk',
      phone: '0321-1234567',
      address: 'House # 35, Commercial Zone, DHA Phase 6',
      city: 'lahore',
      status: 'approved',
      services: 12,
      bookings: 45,
      joined: '2026-07-15'
    },
    {
      id: 2,
      name: "Nabila's Salon",
      owner: 'Maria Khan',
      email: 'maria@nabilsalon.pk',
      phone: '0322-2345678',
      address: 'Plot # 12, Gulberg III',
      city: 'lahore',
      status: 'approved',
      services: 8,
      bookings: 38,
      joined: '2026-07-20'
    },
    {
      id: 3,
      name: 'Sabs The Salon',
      owner: 'Hina Tariq',
      email: 'hina@sabssalon.pk',
      phone: '0323-3456789',
      address: 'House # 45, Model Town',
      city: 'lahore',
      status: 'approved',
      services: 10,
      bookings: 28,
      joined: '2026-07-25'
    },
    {
      id: 4,
      name: 'Glamour Studio',
      owner: 'Zara Ahmed',
      email: 'zara@glamour.pk',
      phone: '0324-4567890',
      address: 'F-7 Markaz, Islamabad',
      city: 'islamabad',
      status: 'pending',
      services: 6,
      bookings: 0,
      joined: '2026-08-10'
    },
    {
      id: 5,
      name: 'Radiance Salon',
      owner: 'Rabia Chughtai',
      email: 'rabia@radiance.pk',
      phone: '0325-5678901',
      address: 'Clifton Block 8, Karachi',
      city: 'karachi',
      status: 'approved',
      services: 9,
      bookings: 32,
      joined: '2026-08-01'
    },
    {
      id: 6,
      name: 'Blush Beauty Lounge',
      owner: 'Nadia Sheikh',
      email: 'nadia@blush.pk',
      phone: '0326-6789012',
      address: 'Defence Phase 5, Karachi',
      city: 'karachi',
      status: 'approved',
      services: 7,
      bookings: 19,
      joined: '2026-08-10'
    },
    {
      id: 7,
      name: 'Pure Beauty Spa',
      owner: 'Saima Javed',
      email: 'saima@purebeauty.pk',
      phone: '0327-7890123',
      address: 'F-8, Islamabad',
      city: 'islamabad',
      status: 'pending',
      services: 5,
      bookings: 0,
      joined: '2026-08-12'
    },
    {
      id: 8,
      name: 'Aura Salon & Spa',
      owner: 'Ammara Hassan',
      email: 'ammara@aurasalon.pk',
      phone: '0328-8901234',
      address: 'DHA Phase 6, Lahore',
      city: 'lahore',
      status: 'approved',
      services: 11,
      bookings: 41,
      joined: '2026-08-05'
    },
    {
      id: 9,
      name: 'Lush Beauty Bar',
      owner: 'Fatima Noor',
      email: 'fatima@lush.pk',
      phone: '0329-9012345',
      address: 'Clifton Block 2, Karachi',
      city: 'karachi',
      status: 'rejected',
      services: 4,
      bookings: 0,
      joined: '2026-08-08'
    },
    {
      id: 10,
      name: 'Serenity Spa',
      owner: 'Mehwish Ali',
      email: 'mehwish@serenity.pk',
      phone: '0330-0123456',
      address: 'Model Town, Lahore',
      city: 'lahore',
      status: 'suspended',
      services: 6,
      bookings: 12,
      joined: '2026-07-28'
    },
    {
      id: 11,
      name: 'Elegance Salon',
      owner: 'Ayesha Malik',
      email: 'ayesha@elegance.pk',
      phone: '0331-1234567',
      address: 'Gulberg III, Lahore',
      city: 'lahore',
      status: 'pending',
      services: 5,
      bookings: 0,
      joined: '2026-08-14'
    },
    {
      id: 12,
      name: 'Glamour Nails Studio',
      owner: 'Hira Noor',
      email: 'hira@glamournails.pk',
      phone: '0332-2345678',
      address: 'F-7, Islamabad',
      city: 'islamabad',
      status: 'approved',
      services: 8,
      bookings: 15,
      joined: '2026-08-09'
    }
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const tableBody = document.getElementById('salonsTableBody');
  const statusFilter = document.getElementById('salonStatusFilter');
  const cityFilter = document.getElementById('salonCityFilter');
  const searchInput = document.getElementById('salonSearch');
  const applyFiltersBtn = document.getElementById('applySalonFilters');
  const resetFiltersBtn = document.getElementById('resetSalonFilters');
  const selectAll = document.getElementById('selectAll');

  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageNumbers = document.getElementById('pageNumbers');

  const pendingAlert = document.getElementById('pendingAlert');
  const closeAlertBtn = document.getElementById('closeAlert');

  // Modal
  const modal = document.getElementById('addSalonModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const addSalonBtn = document.getElementById('addSalonBtn');
  const addSalonForm = document.getElementById('addSalonForm');

  // =============================================================
  // 3. STATE
  // =============================================================

  let currentPage = 1;
  const itemsPerPage = 8;
  let filteredSalons = [...salonsData];
  let selectedSalons = new Set();

  // =============================================================
  // 4. RENDER SALONS
  // =============================================================

  function renderSalons() {
    filteredSalons = getFilteredSalons();

    const total = filteredSalons.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredSalons.slice(start, end);

    if (pageItems.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center;padding:40px;color:var(--gray,#666);">
            <i class="fas fa-store" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
            No salons found
          </td>
        </tr>
      `;
    } else {
      tableBody.innerHTML = pageItems.map(salon => `
        <tr>
          <td>
            <input type="checkbox" class="salon-select" data-id="${salon.id}" ${selectedSalons.has(salon.id) ? 'checked' : ''} />
          </td>
          <td>
            <div class="salon-cell">
              <div class="salon-logo">${getInitials(salon.name)}</div>
              <div>
                <div class="salon-name">${salon.name}</div>
                <div class="salon-location">${formatCity(salon.city)}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:500;">${salon.owner}</div>
            <div style="font-size:11px;color:var(--gray,#666);">${salon.email}</div>
          </td>
          <td style="font-size:13px;">${formatAddress(salon.address)}</td>
          <td><span class="status-badge ${salon.status}">${capitalize(salon.status)}</span></td>
          <td><span class="service-count">${salon.services} services</span></td>
          <td>${salon.bookings}</td>
          <td>
            <div class="action-btns">
              ${salon.status === 'pending' ? `
                <button class="approve-btn" onclick="approveSalon(${salon.id})">Approve</button>
                <button class="reject-btn" onclick="rejectSalon(${salon.id})">Reject</button>
              ` : `
                <button class="view-btn" onclick="viewSalon(${salon.id})">View</button>
                <button class="edit-btn" onclick="editSalon(${salon.id})">Edit</button>
                ${salon.status === 'suspended' ? `<button class="approve-btn" onclick="unsuspendSalon(${salon.id})">Unsuspend</button>` : `<button class="suspend-btn" onclick="suspendSalon(${salon.id})">Suspend</button>`}
                <button class="delete-btn" onclick="deleteSalon(${salon.id})">Delete</button>
              `}
            </div>
          </td>
        </tr>
      `).join('');
    }

    renderPagination(totalPages);
    prevPageBtn.disabled = currentPage <= 1;
    nextPageBtn.disabled = currentPage >= totalPages || totalPages === 0;

    updateSelectAllState();
    updatePendingAlert();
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
          renderSalons();
        }
      });
    });
  }

  // =============================================================
  // 5. FILTER FUNCTIONS
  // =============================================================

  function getFilteredSalons() {
    let result = [...salonsData];

    const status = statusFilter.value;
    if (status !== 'all') {
      result = result.filter(s => s.status === status);
    }

    const city = cityFilter.value;
    if (city !== 'all') {
      result = result.filter(s => s.city === city);
    }

    const search = searchInput.value.trim().toLowerCase();
    if (search) {
      result = result.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.owner.toLowerCase().includes(search) ||
        s.email.toLowerCase().includes(search)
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

  function getInitials(name) {
    return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  }

  function formatCity(city) {
    const cities = {
      'lahore': 'Lahore',
      'islamabad': 'Islamabad',
      'karachi': 'Karachi',
      'rawalpindi': 'Rawalpindi'
    };
    return cities[city] || city;
  }

  function formatAddress(address) {
    if (address.length > 25) {
      return address.substring(0, 25) + '...';
    }
    return address;
  }

  function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.salon-select');
    const checked = document.querySelectorAll('.salon-select:checked');
    if (selectAll) {
      selectAll.checked = checkboxes.length > 0 && checkboxes.length === checked.length;
    }
  }

  function updatePendingAlert() {
    const pendingCount = salonsData.filter(s => s.status === 'pending').length;
    const alert = document.getElementById('pendingAlert');
    if (alert) {
      if (pendingCount > 0) {
        alert.style.display = 'flex';
        alert.querySelector('strong').textContent = pendingCount;
      } else {
        alert.style.display = 'none';
      }
    }
  }

  // =============================================================
  // 7. GLOBAL FUNCTIONS (Used in HTML onclick)
  // =============================================================

  window.approveSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon) {
      salon.status = 'approved';
      renderSalons();
      if (window.showToast) window.showToast(`✅ ${salon.name} approved successfully!`);
    }
  };

  window.rejectSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon && confirm(`Reject ${salon.name}? This will notify the salon owner.`)) {
      salon.status = 'rejected';
      renderSalons();
      if (window.showToast) window.showToast(`❌ ${salon.name} rejected.`);
    }
  };

  window.viewSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon && window.showToast) {
      window.showToast(`👁️ Viewing ${salon.name} details...`);
    }
  };

  window.editSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon && window.showToast) {
      window.showToast(`✏️ Editing ${salon.name}...`);
    }
  };

  window.suspendSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon && confirm(`Suspend ${salon.name}? The salon will be temporarily disabled.`)) {
      salon.status = 'suspended';
      renderSalons();
      if (window.showToast) window.showToast(`⛔ ${salon.name} suspended.`);
    }
  };

  window.unsuspendSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon) {
      salon.status = 'approved';
      renderSalons();
      if (window.showToast) window.showToast(`✅ ${salon.name} reinstated.`);
    }
  };

  window.deleteSalon = function(id) {
    const salon = salonsData.find(s => s.id === id);
    if (salon && confirm(`⚠️ Permanently delete ${salon.name}? This action cannot be undone.`)) {
      const index = salonsData.findIndex(s => s.id === id);
      if (index !== -1) {
        salonsData.splice(index, 1);
        renderSalons();
        if (window.showToast) window.showToast(`🗑️ ${salon.name} deleted.`);
      }
    }
  };

  // =============================================================
  // 8. EVENT LISTENERS
  // =============================================================

  applyFiltersBtn.addEventListener('click', function() {
    currentPage = 1;
    renderSalons();
    if (window.showToast) window.showToast('Filters applied ✅');
  });

  resetFiltersBtn.addEventListener('click', function() {
    statusFilter.value = 'all';
    cityFilter.value = 'all';
    searchInput.value = '';
    currentPage = 1;
    renderSalons();
    if (window.showToast) window.showToast('Filters reset ✅');
  });

  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      applyFiltersBtn.click();
    }
  });

  if (selectAll) {
    selectAll.addEventListener('change', function() {
      document.querySelectorAll('.salon-select').forEach(cb => {
        cb.checked = this.checked;
        const id = parseInt(cb.dataset.id);
        if (this.checked) {
          selectedSalons.add(id);
        } else {
          selectedSalons.delete(id);
        }
      });
    });
  }

  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('salon-select')) {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) {
        selectedSalons.add(id);
      } else {
        selectedSalons.delete(id);
      }
      updateSelectAllState();
    }
  });

  prevPageBtn.addEventListener('click', function() {
    if (currentPage > 1) {
      currentPage--;
      renderSalons();
    }
  });

  nextPageBtn.addEventListener('click', function() {
    const totalPages = Math.ceil(filteredSalons.length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderSalons();
    }
  });

  // Close pending alert
  if (closeAlertBtn) {
    closeAlertBtn.addEventListener('click', function() {
      pendingAlert.style.display = 'none';
    });
  }

  // =============================================================
  // 9. MODAL HANDLING
  // =============================================================

  function openModal() {
    modal.classList.add('show');
    addSalonForm.reset();
  }

  function closeModal() {
    modal.classList.remove('show');
  }

  if (addSalonBtn) addSalonBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);

  modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  if (addSalonForm) {
    addSalonForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('salonName').value.trim();
      const owner = document.getElementById('salonOwner').value.trim();
      const email = document.getElementById('salonEmail').value.trim();
      const address = document.getElementById('salonAddress').value.trim();
      const city = document.getElementById('salonCity').value;
      const phone = document.getElementById('salonPhone').value.trim();
      const status = document.getElementById('salonStatus').value;

      if (!name || !owner || !email || !address || !city) {
        if (window.showToast) window.showToast('Please fill in all required fields');
        return;
      }

      const newSalon = {
        id: Math.max(...salonsData.map(s => s.id), 0) + 1,
        name,
        owner,
        email,
        phone: phone || '-',
        address,
        city,
        status,
        services: 0,
        bookings: 0,
        joined: new Date().toISOString().split('T')[0]
      };

      salonsData.push(newSalon);
      closeModal();
      renderSalons();

      if (window.showToast) {
        window.showToast(`Salon ${name} added successfully! ✅`);
      }
    });
  }

  // =============================================================
  // 10. INITIAL RENDER
  // =============================================================

  renderSalons();

})();