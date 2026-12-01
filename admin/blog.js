/* ============================================================
   ADMIN/BLOG.JS — Blog Management Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. BLOG DATA
  // =============================================================

  const blogPosts = [
    { id: 1, title: 'The Ultimate Bridal Makeup Guide for 2026', category: 'bridal', author: 'Sarah Ahmed', date: '2026-08-15', views: 1245, excerpt: 'Discover the latest bridal makeup trends and tips for flawless skin.', content: 'Full content here...', image: '', status: 'published' },
    { id: 2, title: '10 Skincare Tips for Glowing Skin', category: 'skincare', author: 'Maria Khan', date: '2026-08-12', views: 876, excerpt: 'Simple and effective skincare tips for glowing, healthy skin.', content: 'Full content here...', image: '', status: 'published' },
    { id: 3, title: 'Top 5 Hair Trends for 2026', category: 'hair', author: 'Ayesha Malik', date: '2026-08-10', views: 654, excerpt: 'From curtain bangs to copper tones, discover the hottest hair trends.', content: 'Full content here...', image: '', status: 'published' },
    { id: 4, title: 'How to Choose the Perfect Lipstick Shade', category: 'makeup', author: 'Hina Tariq', date: '2026-08-08', views: 432, excerpt: 'Find your perfect lipstick shade based on your skin tone.', content: 'Full content here...', image: '', status: 'published' },
    { id: 5, title: 'The Benefits of Regular Spa Treatments', category: 'wellness', author: 'Zara Ahmed', date: '2026-08-06', views: 321, excerpt: 'Discover the physical and mental health benefits of regular spa treatments.', content: 'Full content here...', image: '', status: 'draft' },
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const tableBody = document.getElementById('blogTableBody');
  const categoryFilter = document.getElementById('blogCategoryFilter');
  const statusFilter = document.getElementById('blogStatusFilter');
  const searchInput = document.getElementById('blogSearch');
  const applyFiltersBtn = document.getElementById('applyBlogFilters');
  const resetFiltersBtn = document.getElementById('resetBlogFilters');
  const selectAll = document.getElementById('selectAll');

  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageNumbers = document.getElementById('pageNumbers');

  const modal = document.getElementById('addBlogModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const addBlogBtn = document.getElementById('addBlogBtn');
  const addBlogForm = document.getElementById('addBlogForm');

  // =============================================================
  // 3. STATE
  // =============================================================

  let currentPage = 1;
  const itemsPerPage = 8;
  let filteredPosts = [...blogPosts];
  let selectedPosts = new Set();

  // =============================================================
  // 4. RENDER BLOG POSTS
  // =============================================================

  function renderBlog() {
    filteredPosts = getFilteredPosts();

    // Update stats
    document.getElementById('totalPosts').textContent = blogPosts.length;
    document.getElementById('totalCategoriesBlog').textContent = new Set(blogPosts.map(p => p.category)).size;
    document.getElementById('totalViews').textContent = blogPosts.reduce((sum, p) => sum + p.views, 0);
    document.getElementById('draftPosts').textContent = blogPosts.filter(p => p.status === 'draft').length;

    const total = filteredPosts.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredPosts.slice(start, end);

    if (pageItems.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--gray,#666);">
        <i class="fas fa-pen-fancy" style="font-size:32px;display:block;margin-bottom:10px;color:var(--pink,#d92d78);opacity:0.3;"></i>No posts found</td></tr>`;
    } else {
      tableBody.innerHTML = pageItems.map(post => `
        <tr>
          <td><input type="checkbox" class="blog-select" data-id="${post.id}" ${selectedPosts.has(post.id) ? 'checked' : ''} /></td>
          <td><strong>${post.title}</strong></td>
          <td><span class="service-category ${post.category}">${capitalize(post.category)}</span></td>
          <td>${post.author}</td>
          <td>${formatDate(post.date)}</td>
          <td>${post.views.toLocaleString()}</td>
          <td><span class="status-badge ${post.status}">${capitalize(post.status)}</span></td>
          <td>
            <div class="action-btns">
              <button class="edit-btn" onclick="editPost(${post.id})">Edit</button>
              <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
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
        if (page !== currentPage) { currentPage = page; renderBlog(); }
      });
    });
  }

  // =============================================================
  // 5. FILTER FUNCTIONS
  // =============================================================

  function getFilteredPosts() {
    let result = [...blogPosts];
    const category = categoryFilter.value;
    if (category !== 'all') result = result.filter(p => p.category === category);
    const status = statusFilter.value;
    if (status !== 'all') result = result.filter(p => p.status === status);
    const search = searchInput.value.trim().toLowerCase();
    if (search) result = result.filter(p => p.title.toLowerCase().includes(search) || p.author.toLowerCase().includes(search));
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
    const checkboxes = document.querySelectorAll('.blog-select');
    const checked = document.querySelectorAll('.blog-select:checked');
    if (selectAll) selectAll.checked = checkboxes.length > 0 && checkboxes.length === checked.length;
  }

  // =============================================================
  // 6. GLOBAL FUNCTIONS
  // =============================================================

  window.editPost = function(id) {
    const post = blogPosts.find(p => p.id === id);
    if (!post) return;
    document.getElementById('modalTitle').textContent = 'Edit Post';
    document.getElementById('blogTitle').value = post.title;
    document.getElementById('blogCategory').value = post.category;
    document.getElementById('blogAuthor').value = post.author;
    document.getElementById('blogExcerpt').value = post.excerpt || '';
    document.getElementById('blogContent').value = post.content || '';
    document.getElementById('blogImage').value = post.image || '';
    document.getElementById('blogStatusBlog').value = post.status;
    modal.classList.add('show');
  };

  window.deletePost = function(id) {
    const post = blogPosts.find(p => p.id === id);
    if (post && confirm(`Delete "${post.title}"?`)) {
      const index = blogPosts.findIndex(p => p.id === id);
      if (index !== -1) { blogPosts.splice(index, 1); renderBlog(); if (window.showToast) window.showToast(`"${post.title}" deleted 🗑️`); }
    }
  };

  // =============================================================
  // 7. EVENT LISTENERS
  // =============================================================

  applyFiltersBtn.addEventListener('click', function() { currentPage = 1; renderBlog(); if (window.showToast) window.showToast('Filters applied ✅'); });
  resetFiltersBtn.addEventListener('click', function() { categoryFilter.value = 'all'; statusFilter.value = 'all'; searchInput.value = ''; currentPage = 1; renderBlog(); if (window.showToast) window.showToast('Filters reset ✅'); });
  searchInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') applyFiltersBtn.click(); });

  if (selectAll) {
    selectAll.addEventListener('change', function() {
      document.querySelectorAll('.blog-select').forEach(cb => {
        cb.checked = this.checked;
        const id = parseInt(cb.dataset.id);
        if (this.checked) selectedPosts.add(id); else selectedPosts.delete(id);
      });
    });
  }

  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('blog-select')) {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) selectedPosts.add(id); else selectedPosts.delete(id);
      updateSelectAllState();
    }
  });

  prevPageBtn.addEventListener('click', function() { if (currentPage > 1) { currentPage--; renderBlog(); } });
  nextPageBtn.addEventListener('click', function() { const totalPages = Math.ceil(filteredPosts.length / itemsPerPage); if (currentPage < totalPages) { currentPage++; renderBlog(); } });

  // =============================================================
  // 8. MODAL HANDLING
  // =============================================================

  function openModal() { modal.classList.add('show'); addBlogForm.reset(); document.getElementById('modalTitle').textContent = 'Write New Post'; }
  function closeModal() { modal.classList.remove('show'); }

  if (addBlogBtn) addBlogBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) { if (e.target === this) closeModal(); });

  if (addBlogForm) {
    addBlogForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const title = document.getElementById('blogTitle').value.trim();
      const category = document.getElementById('blogCategory').value;
      const author = document.getElementById('blogAuthor').value.trim();
      const excerpt = document.getElementById('blogExcerpt').value.trim();
      const content = document.getElementById('blogContent').value.trim();
      const image = document.getElementById('blogImage').value.trim();
      const status = document.getElementById('blogStatusBlog').value;

      if (!title || !author || !content) { if (window.showToast) window.showToast('Please fill in all required fields'); return; }

      const newPost = {
        id: Math.max(...blogPosts.map(p => p.id), 0) + 1,
        title, category, author, date: new Date().toISOString().split('T')[0],
        views: 0, excerpt, content, image, status
      };
      blogPosts.push(newPost);
      closeModal();
      renderBlog();
      if (window.showToast) window.showToast(`Post "${title}" published! 🎉`);
    });
  }

  // =============================================================
  // 9. INITIAL RENDER
  // =============================================================

  renderBlog();

})();