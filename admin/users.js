/* ============================================================
   ADMIN/USERS.JS — User Management Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. USER DATA
  // =============================================================

  const usersData = [
    { id: 1, name: 'Ayesha Khan', email: 'ayesha@email.com', phone: '0321-1234567', type: 'customer', status: 'active', joined: '2026-08-01', bookings: 12 },
    { id: 2, name: 'Sarah Ahmed', email: 'sarah@envysalon.pk', phone: '0322-2345678', type: 'salon-owner', status: 'active', joined: '2026-07-15', bookings: 45 },
    { id: 3, name: 'Maria Khan', email: 'maria@nabilsalon.pk', phone: '0323-3456789', type: 'salon-owner', status: 'active', joined: '2026-07-20', bookings: 38 },
    { id: 4, name: 'Admin User', email: 'admin@pakbeauty360.com', phone: '0300-0000000', type: 'admin', status: 'active', joined: '2026-01-01', bookings: 0 },
    { id: 5, name: 'Mehwish Ali', email: 'mehwish@email.com', phone: '0324-4567890', type: 'customer', status: 'inactive', joined: '2026-08-05', bookings: 3 },
    { id: 6, name: 'Zara Ahmed', email: 'zara@email.com', phone: '0325-5678901', type: 'customer', status: 'active', joined: '2026-08-10', bookings: 7 },
    { id: 7, name: 'Hina Tariq', email: 'hina@glamour.pk', phone: '0326-6789012', type: 'salon-owner', status: 'suspended', joined: '2026-07-25', bookings: 12 },
    { id: 8, name: 'Fatima Noor', email: 'fatima@email.com', phone: '0327-7890123', type: 'customer', status: 'active', joined: '2026-08-12', bookings: 5 },
    { id: 9, name: 'Rabia Chughtai', email: 'rabia@radiance.pk', phone: '0328-8901234', type: 'salon-owner', status: 'active', joined: '2026-08-01', bookings: 28 },
    { id: 10, name: 'Saima Javed', email: 'saima@email.com', phone: '0329-9012345', type: 'customer', status: 'inactive', joined: '2026-07-28', bookings: 2 },
    { id: 11, name: 'Ammara Hassan', email: 'ammara@email.com', phone: '0330-0123456', type: 'customer', status: 'active', joined: '2026-08-15', bookings: 4 },
    { id: 12, name: 'Nadia Sheikh', email: 'nadia@beauty.pk', phone: '0331-1234567', type: 'salon-owner', status: 'active', joined: '2026-08-10', bookings: 19 },
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const tableBody = document.getElementById('usersTableBody');
  const userTypeFilter = document.getElementById('userTypeFilter');
  const userStatusFilter = document.getElementById('userStatusFilter');
  const userSearch = document.getElementById('userSearch');
  const applyFiltersBtn = document.getElementById('applyUserFilters');
  const resetFiltersBtn = document.getElementById('resetUserFilters');
  const selectAll = document.getElementById('selectAll');

  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageNumbers = document.getElementById('pageNumbers');

  // Modal
  const modal = document.getElementById('addUserModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const addUserBtn = document.getElementById('addUserBtn');
  const addUserForm = document.getElementById('addUserForm');

  // =============================================================
  // 3. STATE
  // =============================================================

  let currentPage = 1;
  const itemsPerPage = 8;
  let filteredUsers = [...usersData];
  let selectedUsers = new Set();

  // =============================================================
  // 4. RENDER USERS
  // =============================================================

  function renderUsers() {
    // Apply filters
    filteredUsers = getFilteredUsers();

    const total = filteredUsers.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredUsers.slice(start, end);

    if (pageItems.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center;padding:40px;color:var(--gray,#666);">
            <i class="fas fa-users" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>
            No users found
          </td>
        </tr>
      `;
    } else {
      tableBody.innerHTML = pageItems.map(user => `
        <tr>
          <td>
            <input type="checkbox" class="user-select" data-id="${user.id}" ${selectedUsers.has(user.id) ? 'checked' : ''} />
          </td>
          <td>
            <div class="user-cell">
              <img src="https://i.pravatar.cc/100?img=${user.id + 10}" alt="${user.name}" class="user-avatar" loading="lazy" />
              <div>
                <div class="user-name">${user.name}</div>
                <div class="user-email-small">${user.phone || ''}</div>
              </div>
            </div>
          </td>
          <td>${user.email}</td>
          <td><span class="type-badge ${user.type}">${getTypeLabel(user.type)}</span></td>
          <td><span class="status-badge ${user.status}">${capitalize(user.status)}</span></td>
          <td>${formatDate(user.joined)}</td>
          <td>${user.bookings}</td>
          <td>
            <div class="action-btns">
              <button class="edit-btn" onclick="editUser(${user.id})">Edit</button>
              ${user.status === 'suspended' ? `<button class="edit-btn" onclick="unsuspendUser(${user.id})" style="background:#e6f7ed;color:#28a745;">Unsuspend</button>` : `<button class="suspend-btn" onclick="suspendUser(${user.id})">Suspend</button>`}
              <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    renderPagination(totalPages);
    prevPageBtn.disabled = currentPage <= 1;
    nextPageBtn.disabled = currentPage >= totalPages || totalPages === 0;

    // Update select all state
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
          renderUsers();
        }
      });
    });
  }

  // =============================================================
  // 5. FILTER FUNCTIONS
  // =============================================================

  function getFilteredUsers() {
    let result = [...usersData];

    const type = userTypeFilter.value;
    if (type !== 'all') {
      result = result.filter(u => u.type === type);
    }

    const status = userStatusFilter.value;
    if (status !== 'all') {
      result = result.filter(u => u.status === status);
    }

    const search = userSearch.value.trim().toLowerCase();
    if (search) {
      result = result.filter(u =>
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search) ||
        (u.phone && u.phone.includes(search))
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

  function getTypeLabel(type) {
    const labels = {
      'customer': 'Customer',
      'salon-owner': 'Salon Owner',
      'admin': 'Admin'
    };
    return labels[type] || type;
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}, ${parts[0]}`;
  }

  function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.user-select');
    const checked = document.querySelectorAll('.user-select:checked');
    if (selectAll) {
      selectAll.checked = checkboxes.length > 0 && checkboxes.length === checked.length;
    }
  }

  // =============================================================
  // 7. GLOBAL FUNCTIONS (Used in HTML onclick)
  // =============================================================

  window.editUser = function(id) {
    const user = usersData.find(u => u.id === id);
    if (user && window.showToast) {
      window.showToast(`Editing user: ${user.name}...`);
    }
  };

  window.suspendUser = function(id) {
    const user = usersData.find(u => u.id === id);
    if (user && confirm(`Are you sure you want to suspend ${user.name}?`)) {
      user.status = 'suspended';
      renderUsers();
      if (window.showToast) window.showToast(`User ${user.name} suspended ❌`);
    }
  };

  window.unsuspendUser = function(id) {
    const user = usersData.find(u => u.id === id);
    if (user) {
      user.status = 'active';
      renderUsers();
      if (window.showToast) window.showToast(`User ${user.name} reinstated ✅`);
    }
  };

  window.deleteUser = function(id) {
    const user = usersData.find(u => u.id === id);
    if (user && confirm(`Are you sure you want to permanently delete ${user.name}? This action cannot be undone.`)) {
      const index = usersData.findIndex(u => u.id === id);
      if (index !== -1) {
        usersData.splice(index, 1);
        renderUsers();
        if (window.showToast) window.showToast(`User ${user.name} deleted 🗑️`);
      }
    }
  };

  // =============================================================
  // 8. EVENT LISTENERS
  // =============================================================

  // Apply filters
  applyFiltersBtn.addEventListener('click', function() {
    currentPage = 1;
    renderUsers();
    if (window.showToast) window.showToast('Filters applied ✅');
  });

  // Reset filters
  resetFiltersBtn.addEventListener('click', function() {
    userTypeFilter.value = 'all';
    userStatusFilter.value = 'all';
    userSearch.value = '';
    currentPage = 1;
    renderUsers();
    if (window.showToast) window.showToast('Filters reset ✅');
  });

  // Enter key on search
  userSearch.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      applyFiltersBtn.click();
    }
  });

  // Select all
  if (selectAll) {
    selectAll.addEventListener('change', function() {
      document.querySelectorAll('.user-select').forEach(cb => {
        cb.checked = this.checked;
        const id = parseInt(cb.dataset.id);
        if (this.checked) {
          selectedUsers.add(id);
        } else {
          selectedUsers.delete(id);
        }
      });
    });
  }

  // Individual checkbox
  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('user-select')) {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) {
        selectedUsers.add(id);
      } else {
        selectedUsers.delete(id);
      }
      updateSelectAllState();
    }
  });

  // Pagination
  prevPageBtn.addEventListener('click', function() {
    if (currentPage > 1) {
      currentPage--;
      renderUsers();
    }
  });

  nextPageBtn.addEventListener('click', function() {
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderUsers();
    }
  });

  // =============================================================
  // 9. MODAL HANDLING
  // =============================================================

  function openModal() {
    modal.classList.add('show');
    addUserForm.reset();
  }

  function closeModal() {
    modal.classList.remove('show');
  }

  if (addUserBtn) addUserBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);

  modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  // Add user form
  if (addUserForm) {
    addUserForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('userFullName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const phone = document.getElementById('userPhone').value.trim();
      const type = document.getElementById('userType').value;
      const password = document.getElementById('userPassword').value;

      if (!name || !email || !password) {
        if (window.showToast) window.showToast('Please fill in all required fields');
        return;
      }

      const newUser = {
        id: Math.max(...usersData.map(u => u.id), 0) + 1,
        name,
        email,
        phone: phone || '-',
        type,
        status: 'active',
        joined: new Date().toISOString().split('T')[0],
        bookings: 0
      };

      usersData.push(newUser);
      closeModal();
      renderUsers();

      if (window.showToast) {
        window.showToast(`User ${name} added successfully! ✅`);
      }
    });
  }

  // =============================================================
  // 10. INITIAL RENDER
  // =============================================================

  renderUsers();

})();