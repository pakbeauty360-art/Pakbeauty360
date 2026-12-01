/* ============================================================
   BLOG.JS — Blog Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. BLOG DATA
  // =============================================================

  const blogData = [
    {
      id: 1,
      title: 'The Ultimate Bridal Makeup Guide for 2026',
      category: 'bridal',
      excerpt: 'Discover the latest bridal makeup trends, tips for flawless skin, and how to choose the perfect look for your big day.',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80',
      author: 'Sarah Ahmed',
      authorImage: 'https://i.pravatar.cc/100?img=1',
      date: '2026-08-15',
      readTime: '5 min read',
      featured: true,
      content: 'Full article content here...'
    },
    {
      id: 2,
      title: '10 Skincare Tips for Glowing Skin',
      category: 'skincare',
      excerpt: 'Simple and effective skincare tips to achieve glowing, healthy skin. From cleansing to moisturizing, here is everything you need to know.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      author: 'Maria Khan',
      authorImage: 'https://i.pravatar.cc/100?img=5',
      date: '2026-08-12',
      readTime: '4 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 3,
      title: 'Top 5 Hair Trends for 2026',
      category: 'hair',
      excerpt: 'From curtain bangs to copper tones, discover the hottest hair trends that will dominate 2026. Plus, tips on how to style them.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      author: 'Ayesha Malik',
      authorImage: 'https://i.pravatar.cc/100?img=47',
      date: '2026-08-10',
      readTime: '6 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 4,
      title: 'How to Choose the Perfect Lipstick Shade',
      category: 'makeup',
      excerpt: 'Find your perfect lipstick shade based on your skin tone and undertone. Expert tips from professional makeup artists.',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80',
      author: 'Hina Tariq',
      authorImage: 'https://i.pravatar.cc/100?img=9',
      date: '2026-08-08',
      readTime: '3 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 5,
      title: 'The Benefits of Regular Spa Treatments',
      category: 'wellness',
      excerpt: 'Discover the physical and mental health benefits of regular spa treatments. From stress relief to improved circulation.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      author: 'Zara Ahmed',
      authorImage: 'https://i.pravatar.cc/100?img=33',
      date: '2026-08-06',
      readTime: '5 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 6,
      title: 'Bridal Hair Styling Ideas for Every Bride',
      category: 'bridal',
      excerpt: 'From classic updos to romantic loose waves, explore bridal hair styling ideas for every bride. Find the perfect look for your wedding day.',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
      author: 'Sarah Ahmed',
      authorImage: 'https://i.pravatar.cc/100?img=1',
      date: '2026-08-04',
      readTime: '4 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 7,
      title: 'Skincare Routine for Busy Women',
      category: 'skincare',
      excerpt: 'A quick and effective skincare routine for women with busy schedules. Get glowing skin in just 10 minutes a day.',
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
      author: 'Maria Khan',
      authorImage: 'https://i.pravatar.cc/100?img=5',
      date: '2026-08-02',
      readTime: '3 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 8,
      title: 'Nail Art Trends: What\'s Hot in 2026',
      category: 'nails',
      excerpt: 'From minimalist designs to bold patterns, discover the hottest nail art trends for 2026. Perfect for every occasion.',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
      author: 'Ayesha Malik',
      authorImage: 'https://i.pravatar.cc/100?img=47',
      date: '2026-07-30',
      readTime: '4 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 9,
      title: 'How to Maintain Healthy Hair',
      category: 'hair',
      excerpt: 'Expert tips on maintaining healthy, shiny hair. From proper washing techniques to the best products for your hair type.',
      image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
      author: 'Hina Tariq',
      authorImage: 'https://i.pravatar.cc/100?img=9',
      date: '2026-07-28',
      readTime: '5 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 10,
      title: 'Wedding Makeup Tips for Every Bride',
      category: 'makeup',
      excerpt: 'Expert wedding makeup tips to ensure you look flawless on your big day. From preparation to product selection.',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80',
      author: 'Sarah Ahmed',
      authorImage: 'https://i.pravatar.cc/100?img=1',
      date: '2026-07-25',
      readTime: '6 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 11,
      title: 'The Benefits of Regular Facial Treatments',
      category: 'skincare',
      excerpt: 'Discover how regular facial treatments can improve your skin health and give you a youthful glow.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      author: 'Maria Khan',
      authorImage: 'https://i.pravatar.cc/100?img=5',
      date: '2026-07-22',
      readTime: '4 min read',
      featured: false,
      content: 'Full article content here...'
    },
    {
      id: 12,
      title: 'Self-Care and Wellness Tips for Women',
      category: 'wellness',
      excerpt: 'Practical self-care and wellness tips for women to maintain mental and physical health in a busy world.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      author: 'Zara Ahmed',
      authorImage: 'https://i.pravatar.cc/100?img=33',
      date: '2026-07-20',
      readTime: '5 min read',
      featured: false,
      content: 'Full article content here...'
    }
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const blogGrid = document.getElementById('blogGrid');
  const featuredContainer = document.getElementById('featuredPost');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const categoryTabs = document.querySelectorAll('.cat-tab');

  // =============================================================
  // 3. STATE
  // =============================================================

  let visibleCount = 6;
  const loadStep = 6;
  let currentCategory = 'all';

  // =============================================================
  // 4. RENDER FEATURED POST
  // =============================================================

  function renderFeatured() {
    const featured = blogData.find(p => p.featured === true);
    if (!featured || !featuredContainer) return;

    featuredContainer.innerHTML = `
      <div class="featured-card">
        <div class="featured-img" style="background-image: url('${featured.image}')"></div>
        <div class="featured-body">
          <span class="featured-badge">⭐ Featured</span>
          <span class="category-tag">${featured.category.charAt(0).toUpperCase() + featured.category.slice(1)}</span>
          <h2>${featured.title}</h2>
          <p>${featured.excerpt}</p>
          <div class="featured-meta">
            <div class="author">
              <img src="${featured.authorImage}" alt="${featured.author}" loading="lazy" />
              <span>${featured.author}</span>
            </div>
            <span><i class="far fa-calendar-alt"></i> ${formatDate(featured.date)}</span>
            <span><i class="far fa-clock"></i> ${featured.readTime}</span>
            <button class="read-btn" onclick="readPost(${featured.id})">Read Article</button>
          </div>
        </div>
      </div>
    `;
  }

  // =============================================================
  // 5. RENDER BLOG POSTS
  // =============================================================

  function renderBlogPosts() {
    // Filter by category
    let filtered = currentCategory === 'all'
      ? blogData
      : blogData.filter(p => p.category === currentCategory);

    // Exclude featured from grid
    filtered = filtered.filter(p => !p.featured);

    // Show only visible count
    const visible = filtered.slice(0, visibleCount);

    if (visible.length === 0) {
      blogGrid.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-pen-fancy"></i>
          <h3>No articles found</h3>
          <p>Try selecting a different category.</p>
        </div>
      `;
      loadMoreBtn.style.display = 'none';
      return;
    }

    blogGrid.innerHTML = visible.map(post => `
      <div class="blog-card" data-id="${post.id}">
        <div class="blog-img" style="background-image: url('${post.image}')">
          <span class="category-badge">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
        </div>
        <div class="blog-body">
          <h3>${post.title}</h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <div class="blog-footer">
            <span class="meta">
              <i class="far fa-calendar-alt"></i> ${formatDate(post.date)}
              <i class="far fa-clock" style="margin-left:12px;"></i> ${post.readTime}
            </span>
            <button class="read-btn-sm" onclick="readPost(${post.id})">Read More</button>
          </div>
        </div>
      </div>
    `).join('');

    // Show/hide load more button
    if (visibleCount >= filtered.length) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'inline-flex';
    }
  }

  // =============================================================
  // 6. HELPER FUNCTIONS
  // =============================================================

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}, ${parts[0]}`;
  }

  // =============================================================
  // 7. GLOBAL FUNCTIONS (Used in HTML onclick)
  // =============================================================

  window.readPost = function(id) {
    const post = blogData.find(p => p.id === id);
    if (post && window.showToast) {
      window.showToast(`📖 Reading "${post.title}"...`);
    }
  };

  // =============================================================
  // 8. CATEGORY TABS
  // =============================================================

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Update active tab
      categoryTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      // Update category and re-render
      currentCategory = this.dataset.category;
      visibleCount = loadStep;
      renderBlogPosts();

      // Scroll to blog grid
      blogGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // =============================================================
  // 9. LOAD MORE
  // =============================================================

  loadMoreBtn.addEventListener('click', function() {
    visibleCount += loadStep;
    renderBlogPosts();
    // Scroll to see new posts
    const lastCard = document.querySelector('.blog-card:last-child');
    if (lastCard) {
      lastCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // =============================================================
  // 10. NEWSLETTER FORM
  // =============================================================

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const email = newsletterEmail.value.trim();
      if (!email) {
        if (window.showToast) window.showToast('Please enter your email address');
        return;
      }

      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(email)) {
        if (window.showToast) window.showToast('Please enter a valid email address');
        return;
      }

      // Show loading
      const btn = this.querySelector('button');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        newsletterEmail.value = '';
        if (window.showToast) {
          window.showToast('🎉 Thank you for subscribing! Check your email.');
        }
      }, 1500);
    });
  }

  // =============================================================
  // 11. KEYBOARD SHORTCUTS
  // =============================================================

  document.addEventListener('keydown', function(e) {
    // Number keys 1-6 to switch categories
    const keyMap = {
      '1': 'all',
      '2': 'makeup',
      '3': 'hair',
      '4': 'skincare',
      '5': 'bridal',
      '6': 'wellness'
    };

    if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey) {
      const category = keyMap[e.key];
      if (category) {
        const tab = document.querySelector(`.cat-tab[data-category="${category}"]`);
        if (tab) {
          tab.click();
        }
      }
    }
  });

  // =============================================================
  // 12. INITIAL RENDER
  // =============================================================

  renderFeatured();
  renderBlogPosts();

})();