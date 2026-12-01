/* ============================================================
   PROFILE.JS — Profile Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DOM ELEMENTS
  // =============================================================

  const mainImage = document.getElementById('mainImage');
  const thumbs = document.querySelectorAll('.thumb');
  const tabs = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');
  const availabilityBtn = document.querySelector('.availability-btn');
  const availabilityMessage = document.getElementById('availabilityMessage');
  const serviceSelect = document.getElementById('serviceSelect');
  const dateSelect = document.getElementById('dateSelect');

  // =============================================================
  // 2. GALLERY — THUMBNAIL CLICK
  // =============================================================

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', function() {
      const img = this.querySelector('img');
      if (img && mainImage) {
        mainImage.src = img.src;
      }

      thumbs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      if (window.showToast) {
        window.showToast(`Viewing photo ${index + 1}`);
      }
    });
  });

  // =============================================================
  // 3. TABS — SWITCH CONTENT
  // =============================================================

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      if (this.classList.contains('active')) return;

      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      const tabId = this.dataset.tab;
      if (tabId) {
        tabContents.forEach(content => {
          content.style.display = 'none';
        });

        const targetContent = document.getElementById(tabId);
        if (targetContent) {
          targetContent.style.display = 'block';
        }
      }

      if (window.showToast) {
        const tabName = this.textContent.trim();
        if (tabName !== 'Overview' && tabName !== 'Services & Prices' && tabName !== 'Reviews (132)') {
          window.showToast(`${tabName} tab coming soon!`);
        }
      }
    });
  });

  // =============================================================
  // 4. CHECK AVAILABILITY / BOOK APPOINTMENT
  // =============================================================

  if (availabilityBtn) {
    availabilityBtn.addEventListener('click', function() {
      const service = serviceSelect?.value || 'Not selected';
      const date = dateSelect?.value || 'Not selected';

      if (!service || service === 'Select Service' || service === '') {
        if (window.showToast) {
          window.showToast('Please select a service first');
        }
        if (availabilityMessage) {
          availabilityMessage.textContent = '⚠️ Please select a service';
          availabilityMessage.style.color = '#dc3545';
        }
        return;
      }

      if (!date) {
        if (window.showToast) {
          window.showToast('Please select a date');
        }
        if (availabilityMessage) {
          availabilityMessage.textContent = '⚠️ Please select a date';
          availabilityMessage.style.color = '#dc3545';
        }
        return;
      }

      // Show loading state
      this.textContent = 'Checking...';
      this.disabled = true;

      // Simulate API call
      setTimeout(() => {
        this.textContent = 'Check Availability';
        this.disabled = false;

        const isAvailable = Math.random() > 0.3;

        if (availabilityMessage) {
          if (isAvailable) {
            availabilityMessage.textContent = '✅ Slots available! Book now.';
            availabilityMessage.style.color = '#28a745';
          } else {
            availabilityMessage.textContent = '❌ No slots available on this date. Try another date.';
            availabilityMessage.style.color = '#dc3545';
          }
        }

        if (window.showToast) {
          window.showToast(isAvailable ? 'Slots available! 🎉' : 'No slots available 😞');
        }

        // If available, change to Book Appointment
        if (isAvailable) {
          const originalBtn = this;
          originalBtn.textContent = 'Book Appointment';
          originalBtn.style.background = '#28a745';
          originalBtn.disabled = false;

          const bookNowHandler = function() {
            if (window.showToast) {
              window.showToast('🎉 Appointment booked! (Demo)');
            }
            if (availabilityMessage) {
              availabilityMessage.textContent = '✅ Appointment confirmed!';
              availabilityMessage.style.color = '#28a745';
            }
            originalBtn.textContent = 'Check Availability';
            originalBtn.style.background = '';
            originalBtn.removeEventListener('click', bookNowHandler);
          };

          originalBtn.addEventListener('click', bookNowHandler);
        }
      }, 1200);
    });
  }

  // =============================================================
  // 5. DATE INPUT — SET MIN TODAY
  // =============================================================

  if (dateSelect) {
    const today = new Date();
    dateSelect.min = today.toISOString().split('T')[0];

    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    dateSelect.max = maxDate.toISOString().split('T')[0];
  }

  // =============================================================
  // 6. ACTION BUTTONS — CALL, WHATSAPP, SHARE, SAVE
  // =============================================================

  window.makeCall = function() {
    if (window.showToast) {
      window.showToast('📞 Calling salon...');
    }
  };

  window.openWhatsApp = function() {
    if (window.showToast) {
      window.showToast('💬 Opening WhatsApp...');
    }
  };

  window.shareSalon = function() {
    if (navigator.share) {
      navigator.share({
        title: 'Envy Salon & Spa',
        text: 'Check out Envy Salon & Spa on PakBeauty360!',
        url: window.location.href
      }).catch(() => {});
    } else {
      if (window.showToast) {
        window.showToast('🔗 Link copied to clipboard!');
      }
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
    }
  };

  window.saveSalon = function(button) {
    const icon = button.querySelector('i');
    const isSaved = icon.classList.contains('fa-solid');

    if (isSaved) {
      icon.classList.remove('fa-solid');
      icon.classList.add('fa-regular');
      if (window.showToast) {
        window.showToast('Salon removed from saved ❌');
      }
    } else {
      icon.classList.remove('fa-regular');
      icon.classList.add('fa-solid');
      if (window.showToast) {
        window.showToast('Salon saved to favorites ❤️');
      }
    }
  };

  // =============================================================
  // 7. SERVICES CARDS — CLICK TO BOOK
  // =============================================================

  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
      const serviceName = this.querySelector('h3')?.textContent || 'Service';
      const servicePrice = this.querySelector('p')?.textContent || '';

      if (window.showToast) {
        window.showToast(`📋 ${serviceName} - ${servicePrice} selected. Please book via sidebar.`);
      }

      const appointment = document.querySelector('.appointment');
      if (appointment) {
        appointment.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =============================================================
  // 8. PROFILE BUTTONS (from home page salon cards)
  // =============================================================

  document.querySelectorAll('.profile-btn, .profile').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      if (window.showToast) {
        window.showToast('📍 You are already on this salon profile');
      }
    });
  });

  // =============================================================
  // 9. RATING BARS — ANIMATE ON SCROLL
  // =============================================================

  const ratingBars = document.querySelectorAll('.bar i');
  if (ratingBars.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'width 0.8s ease';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    ratingBars.forEach(bar => observer.observe(bar));
  }

  // =============================================================
  // 10. SALON STATS COUNTER
  // =============================================================

  const stats = document.querySelectorAll('.stats div strong');
  if (stats.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const text = target.textContent;
          const numericMatch = text.match(/\d+/);
          if (numericMatch) {
            const targetNumber = parseInt(numericMatch[0]);
            const suffix = text.replace(/\d+/, '');
            let current = 0;
            const increment = Math.ceil(targetNumber / 30);
            const timer = setInterval(() => {
              current += increment;
              if (current >= targetNumber) {
                current = targetNumber;
                clearInterval(timer);
              }
              target.textContent = current + suffix;
            }, 40);
          }
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
  }

  // =============================================================
  // 11. REVIEWS — "READ MORE"
  // =============================================================

  document.querySelectorAll('.customer-review p').forEach(paragraph => {
    const text = paragraph.textContent;
    if (text.length > 120) {
      const truncated = text.substring(0, 120) + '...';
      const fullText = text;
      paragraph.textContent = truncated;

      const readMoreBtn = document.createElement('button');
      readMoreBtn.textContent = 'Read more';
      readMoreBtn.style.cssText = `
        background: none;
        border: none;
        color: var(--pink, #d92d78);
        font-weight: 600;
        font-size: 11px;
        cursor: pointer;
        padding: 4px 0;
        display: inline-block;
      `;
      paragraph.appendChild(readMoreBtn);

      let isExpanded = false;
      readMoreBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (isExpanded) {
          paragraph.textContent = truncated;
          paragraph.appendChild(readMoreBtn);
          readMoreBtn.textContent = 'Read more';
        } else {
          paragraph.textContent = fullText;
          paragraph.appendChild(readMoreBtn);
          readMoreBtn.textContent = 'Read less';
        }
        isExpanded = !isExpanded;
      });
    }
  });

  // =============================================================
  // 12. GALLERY — "VIEW ALL PHOTOS"
  // =============================================================

  document.querySelector('.more-photo')?.addEventListener('click', function() {
    if (window.showToast) {
      window.showToast('📸 Opening all photos...');
    }
  });

  // =============================================================
  // 13. KEYBOARD SHORTCUTS
  // =============================================================

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      // Close states if needed
    }

    if (e.ctrlKey && e.key === 'b') {
      e.preventDefault();
      const saveBtn = document.querySelector('.actions button:last-child');
      if (saveBtn) {
        saveBtn.click();
      }
    }
  });

  // =============================================================
  // 14. BOOK ONLINE — Auto-scroll + Highlight Appointment Form
  // =============================================================

  (function handleBookOnlineArrival() {
    const params = new URLSearchParams(window.location.search);
    const shouldBook = params.get('book') === 'true';

    if (!shouldBook) return;

    setTimeout(function() {
      const appointment = document.querySelector('.appointment');
      if (!appointment) return;

      appointment.scrollIntoView({ behavior: 'smooth', block: 'center' });
      appointment.classList.add('highlight');

      setTimeout(function() {
        appointment.classList.remove('highlight');
      }, 3000);

      if (window.showToast) {
        window.showToast('📅 Please fill the appointment form to book');
      }
    }, 500);
  })();

})();