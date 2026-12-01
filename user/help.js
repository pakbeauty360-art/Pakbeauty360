/* ============================================================
   HELP.JS — Help Center Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. FAQ DATA
  // =============================================================

  const faqData = [
    // Booking
    {
      id: 1,
      category: 'booking',
      question: 'How do I book an appointment?',
      answer: 'Booking an appointment is easy! Simply follow these steps:\n\n1. Search for a salon using our search bar on the home page\n2. Browse the salon profile and select your desired service\n3. Choose a date and time that works for you\n4. Click "Book Now" and confirm your appointment\n\nYou\'ll receive a confirmation email and SMS with your booking details.'
    },
    {
      id: 2,
      category: 'booking',
      question: 'Can I cancel or reschedule my booking?',
      answer: 'Yes, you can cancel or reschedule your booking up to 24 hours before your appointment. To do this:\n\n1. Log in to your account\n2. Go to "My Bookings"\n3. Find your appointment and select "Cancel" or "Reschedule"\n\nPlease note that cancellations within 24 hours may be subject to a cancellation fee.'
    },
    {
      id: 3,
      category: 'booking',
      question: 'How do I know if my booking is confirmed?',
      answer: 'You\'ll receive a confirmation email and SMS immediately after booking. You can also view your booking status in the "My Bookings" section of your account dashboard.'
    },

    // Account
    {
      id: 4,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Creating an account is quick and free:\n\n1. Click the "Sign Up" button in the top right corner\n2. Choose whether you\'re a customer or salon owner\n3. Fill in your details (name, email, phone, password)\n4. Agree to our terms and click "Create Account"\n\nYou\'ll be ready to start booking in minutes!'
    },
    {
      id: 5,
      category: 'account',
      question: 'I forgot my password. How do I reset it?',
      answer: 'To reset your password:\n\n1. Go to the Login page\n2. Click the "Forgot Password?" link\n3. Enter your registered email address\n4. Check your email for a password reset link\n5. Follow the link and create a new password\n\nIf you don\'t receive the email, check your spam folder or contact our support team.'
    },
    {
      id: 6,
      category: 'account',
      question: 'How do I update my profile information?',
      answer: 'To update your profile:\n\n1. Log in to your account\n2. Go to "My Profile" or "Settings"\n3. Update your personal information, phone number, or email\n4. Click "Save Changes"\n\nFor salon owners, you can also update your salon details, services, and pricing from the dashboard.'
    },

    // Salons
    {
      id: 7,
      category: 'salons',
      question: 'How can I list my salon on PakBeauty360?',
      answer: 'Listing your salon is easy:\n\n1. Go to the "For Salons" page\n2. Click "Register Your Salon" or "List Your Salon"\n3. Fill in your salon details (name, address, services, photos)\n4. Submit your application\n5. Our team will review and approve your listing within 24-48 hours\n\nOnce approved, you\'ll get access to the salon dashboard to manage your business.'
    },
    {
      id: 8,
      category: 'salons',
      question: 'How do I manage my salon services?',
      answer: 'Salon owners can manage services from the dashboard:\n\n1. Log in to your salon account\n2. Go to "Manage Services" in the sidebar\n3. Add new services with name, price, duration, and category\n4. Edit or delete existing services as needed\n\nYou can also set service availability and special offers from the dashboard.'
    },
    {
      id: 9,
      category: 'salons',
      question: 'What are the benefits of listing on PakBeauty360?',
      answer: 'Listing your salon on PakBeauty360 offers many benefits:\n\n✅ Reach thousands of potential customers\n✅ Easy appointment management\n✅ Build your online reputation\n✅ Increase visibility and bookings\n✅ Access to customer reviews and feedback\n✅ Staff management tools\n✅ Promotional and marketing opportunities\n\nIt\'s the best way to grow your salon business in Pakistan!'
    },

    // Payments
    {
      id: 10,
      category: 'payments',
      question: 'How do I pay for my appointment?',
      answer: 'Payments are handled directly at the salon. Here\'s how it works:\n\n1. Book your appointment through PakBeauty360\n2. Visit the salon at your scheduled time\n3. Enjoy your service\n4. Pay the salon directly using cash, card, or mobile payment\n\nWe don\'t handle payments online, so you\'ll always pay the salon directly for your services.'
    },
    {
      id: 11,
      category: 'payments',
      question: 'Do I need to pay a deposit when booking?',
      answer: 'Most salons on our platform do not require a deposit for standard bookings. However, some premium services like bridal makeup may require a small advance payment to secure your booking. This will be clearly mentioned during the booking process.'
    },
    {
      id: 12,
      category: 'payments',
      question: 'Is it safe to share my payment information?',
      answer: 'Yes! We don\'t store any payment information on our platform. All payments are made directly to the salon using secure methods like cash, credit/debit card, or mobile payment apps. Your financial information is always safe with you.'
    }
  ];

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const faqGrid = document.getElementById('faqGrid');
  const categoryTabs = document.querySelectorAll('.cat-tab');

  // =============================================================
  // 3. RENDER FAQ
  // =============================================================

  function renderFAQ(category = 'all') {
    const filtered = category === 'all'
      ? faqData
      : faqData.filter(f => f.category === category);

    if (filtered.length === 0) {
      faqGrid.innerHTML = `
        <div class="empty-state" style="text-align:center;padding:40px 0;color:var(--gray,#666);">
          <i class="fas fa-search" style="font-size:36px;display:block;margin-bottom:12px;color:var(--pink,#d92d78);opacity:0.3;"></i>
          <p>No questions found in this category.</p>
        </div>
      `;
      return;
    }

    faqGrid.innerHTML = filtered.map(item => `
      <div class="faq-item" data-id="${item.id}">
        <button class="faq-question" aria-expanded="false">
          <span class="q-content">
            <span class="faq-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
            <span style="display:block;margin-top:2px;">${item.question}</span>
          </span>
          <i class="fas fa-chevron-down"></i>
        </button>
        <div class="faq-answer">
          <div class="answer-content">${formatAnswer(item.answer)}</div>
        </div>
      </div>
    `).join('');

    // Add click listeners to FAQ questions
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', function() {
        const parent = this.closest('.faq-item');
        const isOpen = parent.classList.contains('open');

        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
          item.classList.remove('open');
          item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        // Toggle current
        if (!isOpen) {
          parent.classList.add('open');
          this.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // =============================================================
  // 4. HELPER FUNCTIONS
  // =============================================================

  function formatAnswer(text) {
    // Convert \n\n to paragraph breaks
    const paragraphs = text.split('\n\n');
    let html = '';
    paragraphs.forEach((p, index) => {
      const trimmed = p.trim();
      if (!trimmed) return;

      // Check if it's a list (starts with numbers or bullets)
      if (trimmed.match(/^(\d+\.|\•|\-)\s/)) {
        const items = trimmed.split('\n');
        html += '<ul>';
        items.forEach(item => {
          const clean = item.replace(/^(\d+\.|\•|\-)\s/, '').trim();
          if (clean) html += `<li>${clean}</li>`;
        });
        html += '</ul>';
      } else {
        html += `<p${index > 0 ? ' style="margin-top:8px;"' : ''}>${trimmed}</p>`;
      }
    });
    return html;
  }

  // =============================================================
  // 5. CATEGORY TABS
  // =============================================================

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      categoryTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      const category = this.dataset.category;
      renderFAQ(category);

      // Scroll to FAQ grid
      faqGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // =============================================================
  // 6. KEYBOARD SHORTCUTS
  // =============================================================

  document.addEventListener('keydown', function(e) {
    const keyMap = {
      '1': 'all',
      '2': 'booking',
      '3': 'account',
      '4': 'salons',
      '5': 'payments'
    };

    if (e.key >= '1' && e.key <= '5' && !e.ctrlKey && !e.metaKey) {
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
  // 7. INITIAL RENDER
  // =============================================================

  renderFAQ('all');

})();