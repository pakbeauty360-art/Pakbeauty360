/* ============================================================
   CONTACT.JS — Contact Us Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // DOM ELEMENTS
  // =============================================================

  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const phoneInput = document.getElementById('contactPhone');
  const messageInput = document.getElementById('contactMessage');

  const nameError = document.getElementById('contactNameError');
  const emailError = document.getElementById('contactEmailError');
  const subjectError = document.getElementById('contactSubjectError');
  const phoneError = document.getElementById('contactPhoneError');
  const messageError = document.getElementById('contactMessageError');

  // =============================================================
  // VALIDATION FUNCTIONS
  // =============================================================

  function validateName(value) {
    if (value.trim().length === 0) {
      nameError.textContent = 'Name is required';
      nameError.classList.add('visible');
      nameInput.classList.add('error');
      return false;
    }
    if (value.trim().length < 2) {
      nameError.textContent = 'Name must be at least 2 characters';
      nameError.classList.add('visible');
      nameInput.classList.add('error');
      return false;
    }
    nameError.classList.remove('visible');
    nameInput.classList.remove('error');
    return true;
  }

  function validateEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) {
      emailError.textContent = 'Email address is required';
      emailError.classList.add('visible');
      emailInput.classList.add('error');
      return false;
    }
    if (!pattern.test(value)) {
      emailError.textContent = 'Please enter a valid email address';
      emailError.classList.add('visible');
      emailInput.classList.add('error');
      return false;
    }
    emailError.classList.remove('visible');
    emailInput.classList.remove('error');
    return true;
  }

  function validateSubject(value) {
    if (value.trim().length === 0) {
      subjectError.textContent = 'Subject is required';
      subjectError.classList.add('visible');
      subjectInput.classList.add('error');
      return false;
    }
    subjectError.classList.remove('visible');
    subjectInput.classList.remove('error');
    return true;
  }

  function validatePhone(value) {
    if (value.length === 0) {
      phoneError.classList.remove('visible');
      phoneInput.classList.remove('error');
      return true;
    }
    const pattern = /^03\d{2}-\d{7}$|^03\d{2}\d{7}$/;
    const clean = value.replace(/\s/g, '');
    if (!pattern.test(clean)) {
      phoneError.textContent = 'Enter valid format: 03XX-XXXXXXX';
      phoneError.classList.add('visible');
      phoneInput.classList.add('error');
      return false;
    }
    phoneError.classList.remove('visible');
    phoneInput.classList.remove('error');
    return true;
  }

  function validateMessage(value) {
    if (value.trim().length === 0) {
      messageError.textContent = 'Message is required';
      messageError.classList.add('visible');
      messageInput.classList.add('error');
      return false;
    }
    if (value.trim().length < 10) {
      messageError.textContent = 'Message must be at least 10 characters';
      messageError.classList.add('visible');
      messageInput.classList.add('error');
      return false;
    }
    messageError.classList.remove('visible');
    messageInput.classList.remove('error');
    return true;
  }

  // =============================================================
  // REAL-TIME VALIDATION
  // =============================================================

  nameInput.addEventListener('blur', function() {
    validateName(this.value);
  });

  nameInput.addEventListener('input', function() {
    if (this.value.length > 0) validateName(this.value);
  });

  emailInput.addEventListener('blur', function() {
    validateEmail(this.value);
  });

  emailInput.addEventListener('input', function() {
    if (this.value.length > 0) validateEmail(this.value);
  });

  subjectInput.addEventListener('blur', function() {
    validateSubject(this.value);
  });

  subjectInput.addEventListener('input', function() {
    if (this.value.length > 0) validateSubject(this.value);
  });

  phoneInput.addEventListener('blur', function() {
    if (this.value.length > 0) validatePhone(this.value);
  });

  phoneInput.addEventListener('input', function() {
    if (this.value.length > 0) validatePhone(this.value);
  });

  messageInput.addEventListener('blur', function() {
    validateMessage(this.value);
  });

  messageInput.addEventListener('input', function() {
    if (this.value.length > 0) validateMessage(this.value);
  });

  // =============================================================
  // FORM SUBMISSION
  // =============================================================

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isNameValid = validateName(nameInput.value);
    const isEmailValid = validateEmail(emailInput.value);
    const isSubjectValid = validateSubject(subjectInput.value);
    const isPhoneValid = validatePhone(phoneInput.value);
    const isMessageValid = validateMessage(messageInput.value);

    if (!isNameValid || !isEmailValid || !isSubjectValid ||
        !isPhoneValid || !isMessageValid) {
      if (!isNameValid) nameInput.focus();
      else if (!isEmailValid) emailInput.focus();
      else if (!isSubjectValid) subjectInput.focus();
      else if (!isPhoneValid) phoneInput.focus();
      else if (!isMessageValid) messageInput.focus();
      return;
    }

    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    setTimeout(function() {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      if (window.showToast) {
        window.showToast('✅ Message sent successfully! We\'ll get back to you within 24 hours.');
      }

      form.reset();
      document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('visible');
      });
      document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
      });

    }, 2000);
  });

})();