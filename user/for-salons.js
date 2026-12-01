/* ============================================================
   FOR-SALONS.JS — For Salons Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. FAQ ACCORDION
  // =============================================================

  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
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

  // =============================================================
  // 2. REGISTRATION FORM
  // =============================================================

  const regForm = document.getElementById('salonRegistrationForm');

  // Form fields
  const regSalonName = document.getElementById('regSalonName');
  const regOwnerName = document.getElementById('regOwnerName');
  const regEmail = document.getElementById('regEmail');
  const regPhone = document.getElementById('regPhone');
  const regAddress = document.getElementById('regAddress');
  const regCity = document.getElementById('regCity');
  const regTerms = document.getElementById('regTerms');
  const regSubmitBtn = document.getElementById('regSubmitBtn');

  // Error messages
  const regNameError = document.getElementById('regNameError');
  const regOwnerError = document.getElementById('regOwnerError');
  const regEmailError = document.getElementById('regEmailError');
  const regPhoneError = document.getElementById('regPhoneError');
  const regAddressError = document.getElementById('regAddressError');
  const regCityError = document.getElementById('regCityError');
  const regTermsError = document.getElementById('regTermsError');

  // =============================================================
  // 3. VALIDATION FUNCTIONS
  // =============================================================

  function validateRegName(value) {
    if (value.trim().length === 0) {
      regNameError.textContent = 'Salon name is required';
      regNameError.classList.add('visible');
      regSalonName.classList.add('error');
      return false;
    }
    regNameError.classList.remove('visible');
    regSalonName.classList.remove('error');
    return true;
  }

  function validateRegOwner(value) {
    if (value.trim().length === 0) {
      regOwnerError.textContent = 'Owner name is required';
      regOwnerError.classList.add('visible');
      regOwnerName.classList.add('error');
      return false;
    }
    if (value.trim().length < 2) {
      regOwnerError.textContent = 'Name must be at least 2 characters';
      regOwnerError.classList.add('visible');
      regOwnerName.classList.add('error');
      return false;
    }
    regOwnerError.classList.remove('visible');
    regOwnerName.classList.remove('error');
    return true;
  }

  function validateRegEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) {
      regEmailError.textContent = 'Email address is required';
      regEmailError.classList.add('visible');
      regEmail.classList.add('error');
      return false;
    }
    if (!pattern.test(value)) {
      regEmailError.textContent = 'Please enter a valid email address';
      regEmailError.classList.add('visible');
      regEmail.classList.add('error');
      return false;
    }
    regEmailError.classList.remove('visible');
    regEmail.classList.remove('error');
    return true;
  }

  function validateRegPhone(value) {
    const pattern = /^03\d{2}-\d{7}$|^03\d{2}\d{7}$/;
    if (value.trim().length === 0) {
      regPhoneError.textContent = 'Phone number is required';
      regPhoneError.classList.add('visible');
      regPhone.classList.add('error');
      return false;
    }
    const clean = value.replace(/\s/g, '');
    if (!pattern.test(clean)) {
      regPhoneError.textContent = 'Enter valid format: 03XX-XXXXXXX';
      regPhoneError.classList.add('visible');
      regPhone.classList.add('error');
      return false;
    }
    regPhoneError.classList.remove('visible');
    regPhone.classList.remove('error');
    return true;
  }

  function validateRegAddress(value) {
    if (value.trim().length === 0) {
      regAddressError.textContent = 'Address is required';
      regAddressError.classList.add('visible');
      regAddress.classList.add('error');
      return false;
    }
    regAddressError.classList.remove('visible');
    regAddress.classList.remove('error');
    return true;
  }

  function validateRegCity(value) {
    if (value === '') {
      regCityError.textContent = 'Please select a city';
      regCityError.classList.add('visible');
      regCity.classList.add('error');
      return false;
    }
    regCityError.classList.remove('visible');
    regCity.classList.remove('error');
    return true;
  }

  // =============================================================
  // 4. REAL-TIME VALIDATION
  // =============================================================

  regSalonName.addEventListener('blur', function() {
    validateRegName(this.value);
  });

  regSalonName.addEventListener('input', function() {
    if (this.value.length > 0) validateRegName(this.value);
  });

  regOwnerName.addEventListener('blur', function() {
    validateRegOwner(this.value);
  });

  regOwnerName.addEventListener('input', function() {
    if (this.value.length > 0) validateRegOwner(this.value);
  });

  regEmail.addEventListener('blur', function() {
    validateRegEmail(this.value);
  });

  regEmail.addEventListener('input', function() {
    if (this.value.length > 0) validateRegEmail(this.value);
  });

  regPhone.addEventListener('blur', function() {
    validateRegPhone(this.value);
  });

  regPhone.addEventListener('input', function() {
    if (this.value.length > 0) validateRegPhone(this.value);
  });

  regAddress.addEventListener('blur', function() {
    validateRegAddress(this.value);
  });

  regAddress.addEventListener('input', function() {
    if (this.value.length > 0) validateRegAddress(this.value);
  });

  regCity.addEventListener('change', function() {
    validateRegCity(this.value);
  });

  regTerms.addEventListener('change', function() {
    if (this.checked) {
      regTermsError.classList.remove('visible');
    }
  });

  // =============================================================
  // 5. FORM SUBMISSION
  // =============================================================

  if (regForm) {
    regForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Validate all fields
      const isNameValid = validateRegName(regSalonName.value);
      const isOwnerValid = validateRegOwner(regOwnerName.value);
      const isEmailValid = validateRegEmail(regEmail.value);
      const isPhoneValid = validateRegPhone(regPhone.value);
      const isAddressValid = validateRegAddress(regAddress.value);
      const isCityValid = validateRegCity(regCity.value);

      // Check terms
      if (!regTerms.checked) {
        regTermsError.textContent = 'You must agree to the Terms of Service';
        regTermsError.classList.add('visible');
        return;
      } else {
        regTermsError.classList.remove('visible');
      }

      if (!isNameValid || !isOwnerValid || !isEmailValid ||
          !isPhoneValid || !isAddressValid || !isCityValid) {
        // Focus on first invalid field
        if (!isNameValid) regSalonName.focus();
        else if (!isOwnerValid) regOwnerName.focus();
        else if (!isEmailValid) regEmail.focus();
        else if (!isPhoneValid) regPhone.focus();
        else if (!isAddressValid) regAddress.focus();
        else if (!isCityValid) regCity.focus();
        return;
      }

      // Show loading state
      regSubmitBtn.disabled = true;
      regSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Submitting...';

      // Simulate API call
      setTimeout(function() {
        regSubmitBtn.disabled = false;
        regSubmitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Registration';

        // Show success toast
        if (window.showToast) {
          window.showToast('Registration submitted successfully! 🎉 We\'ll contact you within 24 hours.');
        }

        // Reset form
        regForm.reset();

        // Clear error states
        document.querySelectorAll('.error-message').forEach(el => {
          el.classList.remove('visible');
        });
        document.querySelectorAll('.error').forEach(el => {
          el.classList.remove('error');
        });

        // Scroll to top of section
        const regSection = document.getElementById('registration');
        if (regSection) {
          regSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

      }, 2000);
    });
  }

  // =============================================================
  // 6. SMOOTH SCROLL FOR NAV LINKS
  // =============================================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =============================================================
  // 7. STATS COUNTER ANIMATION
  // =============================================================

  const statsNumbers = document.querySelectorAll('.fs-hero-stats strong');

  if (statsNumbers.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const text = target.textContent;
          const numericMatch = text.match(/[\d.]+/);
          const suffix = text.replace(/[\d.]+/, '');

          if (numericMatch) {
            const targetNumber = parseFloat(numericMatch[0]);
            let current = 0;
            const increment = Math.ceil(targetNumber / 40);
            const timer = setInterval(() => {
              current += increment;
              if (current >= targetNumber) {
                current = targetNumber;
                clearInterval(timer);
              }
              target.textContent = (Math.floor(current)) + suffix;
            }, 40);
          }
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    statsNumbers.forEach(stat => observer.observe(stat));
  }

})();