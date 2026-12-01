/* ============================================================
   SIGNUP.JS — Signup Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DOM ELEMENTS
  // =============================================================

  const form = document.getElementById('signupForm');
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('signupEmail');
  const phone = document.getElementById('phoneNumber');
  const password = document.getElementById('signupPassword');
  const confirmPassword = document.getElementById('confirmPassword');
  const termsCheck = document.getElementById('termsCheck');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('signupEmailError');
  const phoneError = document.getElementById('phoneError');
  const passwordError = document.getElementById('signupPasswordError');
  const confirmError = document.getElementById('confirmError');
  const termsError = document.getElementById('termsError');

  const signupBtn = document.getElementById('signupBtn');
  const toggleButtons = document.querySelectorAll('.toggle-password');
  const userTypeRadios = document.querySelectorAll('input[name="userType"]');
  const salonFields = document.getElementById('salonFields');

  // Salon fields
  const salonName = document.getElementById('salonName');
  const salonAddress = document.getElementById('salonAddress');
  const salonCity = document.getElementById('salonCity');
  const salonNameError = document.getElementById('salonNameError');
  const salonAddressError = document.getElementById('salonAddressError');
  const salonCityError = document.getElementById('salonCityError');

  // Password strength
  const strengthBars = document.querySelectorAll('.strength-bar');
  const strengthLabel = document.getElementById('strengthLabel');

  // =============================================================
  // 2. TOGGLE USER TYPE — Show/Hide Salon Fields
  // =============================================================

  userTypeRadios.forEach(radio => {
    radio.addEventListener('change', function() {
      if (this.value === 'salon-owner') {
        salonFields.classList.add('visible');
        // Make salon fields required
        salonName.required = true;
        salonAddress.required = true;
        salonCity.required = true;
      } else {
        salonFields.classList.remove('visible');
        salonName.required = false;
        salonAddress.required = false;
        salonCity.required = false;
        // Clear errors
        [salonNameError, salonAddressError, salonCityError].forEach(el => {
          el.classList.remove('visible');
        });
        [salonName, salonAddress, salonCity].forEach(el => {
          el.classList.remove('error');
        });
      }
    });
  });

  // =============================================================
  // 3. TOGGLE PASSWORD VISIBILITY
  // =============================================================

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.closest('.password-wrapper').querySelector('input');
      if (input) {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        this.querySelector('i').classList.toggle('fa-eye');
        this.querySelector('i').classList.toggle('fa-eye-slash');
        this.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
      }
    });
  });

  // =============================================================
  // 4. REAL-TIME VALIDATION
  // =============================================================

  // Full Name
  fullName.addEventListener('blur', function() {
    validateName(this.value);
  });

  fullName.addEventListener('input', function() {
    if (this.value.length > 0) {
      validateName(this.value);
    } else {
      nameError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validateName(value) {
    if (value.trim().length === 0) {
      nameError.textContent = 'Full name is required';
      nameError.classList.add('visible');
      fullName.classList.add('error');
      return false;
    } else if (value.trim().length < 2) {
      nameError.textContent = 'Name must be at least 2 characters';
      nameError.classList.add('visible');
      fullName.classList.add('error');
      return false;
    } else {
      nameError.classList.remove('visible');
      fullName.classList.remove('error');
      return true;
    }
  }

  // Email
  email.addEventListener('blur', function() {
    validateEmail(this.value);
  });

  email.addEventListener('input', function() {
    if (this.value.length > 0) {
      validateEmail(this.value);
    } else {
      emailError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validateEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) {
      emailError.textContent = 'Email address is required';
      emailError.classList.add('visible');
      email.classList.add('error');
      return false;
    } else if (!pattern.test(value)) {
      emailError.textContent = 'Please enter a valid email address';
      emailError.classList.add('visible');
      email.classList.add('error');
      return false;
    } else {
      emailError.classList.remove('visible');
      email.classList.remove('error');
      return true;
    }
  }

  // Phone (Optional but validated if filled)
  phone.addEventListener('blur', function() {
    if (this.value.length > 0) {
      validatePhone(this.value);
    } else {
      phoneError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  phone.addEventListener('input', function() {
    if (this.value.length > 0) {
      validatePhone(this.value);
    } else {
      phoneError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validatePhone(value) {
    const pattern = /^03\d{2}-\d{7}$|^03\d{2}\d{7}$/;
    if (value.length > 0 && !pattern.test(value.replace(/\s/g, ''))) {
      phoneError.textContent = 'Enter valid format: 03XX-XXXXXXX';
      phoneError.classList.add('visible');
      phone.classList.add('error');
      return false;
    } else {
      phoneError.classList.remove('visible');
      phone.classList.remove('error');
      return true;
    }
  }

  // Password with strength
  password.addEventListener('input', function() {
    validatePassword(this.value);
    updatePasswordStrength(this.value);
  });

  password.addEventListener('blur', function() {
    if (this.value.length > 0) {
      validatePassword(this.value);
    } else {
      passwordError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validatePassword(value) {
    if (value.length === 0) {
      passwordError.textContent = 'Password is required';
      passwordError.classList.add('visible');
      password.classList.add('error');
      return false;
    } else if (value.length < 8) {
      passwordError.textContent = 'Password must be at least 8 characters';
      passwordError.classList.add('visible');
      password.classList.add('error');
      return false;
    } else {
      passwordError.classList.remove('visible');
      password.classList.remove('error');
      return true;
    }
  }

  // Password Strength Indicator
  function updatePasswordStrength(value) {
    let score = 0;
    let label = 'Weak';

    if (value.length === 0) {
      strengthBars.forEach(bar => bar.classList.remove('active', 'medium', 'strong'));
      strengthLabel.textContent = 'Weak';
      return;
    }

    if (value.length >= 8) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^a-zA-Z0-9]/.test(value)) score++;

    strengthBars.forEach((bar, index) => {
      bar.classList.remove('active', 'medium', 'strong');
      if (index < score) {
        bar.classList.add('active');
        if (score >= 3) bar.classList.add('strong');
        else if (score >= 2) bar.classList.add('medium');
      }
    });

    if (score >= 3) label = 'Strong';
    else if (score >= 2) label = 'Medium';
    else label = 'Weak';

    strengthLabel.textContent = label;
  }

  // Confirm Password
  confirmPassword.addEventListener('input', function() {
    if (this.value.length > 0 && password.value.length > 0) {
      validateConfirm(this.value);
    } else {
      confirmError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  confirmPassword.addEventListener('blur', function() {
    if (this.value.length > 0) {
      validateConfirm(this.value);
    } else {
      confirmError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validateConfirm(value) {
    if (value !== password.value) {
      confirmError.textContent = 'Passwords do not match';
      confirmError.classList.add('visible');
      confirmPassword.classList.add('error');
      return false;
    } else {
      confirmError.classList.remove('visible');
      confirmPassword.classList.remove('error');
      return true;
    }
  }

  // Terms
  termsCheck.addEventListener('change', function() {
    if (this.checked) {
      termsError.classList.remove('visible');
    }
  });

  // =============================================================
  // 5. VALIDATE SALON FIELDS (when visible)
  // =============================================================

  function validateSalonFields() {
    let isValid = true;
    const isSalonOwner = document.querySelector('input[name="userType"]:checked').value === 'salon-owner';

    if (!isSalonOwner) return true;

    // Salon Name
    if (salonName.value.trim().length === 0) {
      salonNameError.textContent = 'Salon name is required';
      salonNameError.classList.add('visible');
      salonName.classList.add('error');
      isValid = false;
    } else {
      salonNameError.classList.remove('visible');
      salonName.classList.remove('error');
    }

    // Salon Address
    if (salonAddress.value.trim().length === 0) {
      salonAddressError.textContent = 'Salon address is required';
      salonAddressError.classList.add('visible');
      salonAddress.classList.add('error');
      isValid = false;
    } else {
      salonAddressError.classList.remove('visible');
      salonAddress.classList.remove('error');
    }

    // Salon City
    if (salonCity.value === '') {
      salonCityError.textContent = 'Please select a city';
      salonCityError.classList.add('visible');
      salonCity.classList.add('error');
      isValid = false;
    } else {
      salonCityError.classList.remove('visible');
      salonCity.classList.remove('error');
    }

    return isValid;
  }

  // =============================================================
  // 6. FORM SUBMISSION
  // =============================================================

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateName(fullName.value);
    const isEmailValid = validateEmail(email.value);
    const isPhoneValid = validatePhone(phone.value);
    const isPasswordValid = validatePassword(password.value);
    const isConfirmValid = validateConfirm(confirmPassword.value);
    const isSalonValid = validateSalonFields();

    // Check terms
    if (!termsCheck.checked) {
      termsError.textContent = 'You must agree to the Terms of Service';
      termsError.classList.add('visible');
      return;
    } else {
      termsError.classList.remove('visible');
    }

    if (!isNameValid || !isEmailValid || !isPhoneValid ||
        !isPasswordValid || !isConfirmValid || !isSalonValid) {
      // Focus on first invalid field
      if (!isNameValid) fullName.focus();
      else if (!isEmailValid) email.focus();
      else if (!isPhoneValid) phone.focus();
      else if (!isPasswordValid) password.focus();
      else if (!isConfirmValid) confirmPassword.focus();
      return;
    }

    // Get selected user type
    let selectedUserType = 'customer';
    userTypeRadios.forEach(radio => {
      if (radio.checked) {
        selectedUserType = radio.value;
      }
    });

    // Show loading state
    signupBtn.disabled = true;
    signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Creating account...';

    // Simulate API call
    setTimeout(function() {
      signupBtn.disabled = false;
      signupBtn.innerHTML = '<i class="fas fa-user-plus" aria-hidden="true"></i> Create Account';

      // Show success toast
      if (window.showToast) {
        window.showToast('Account created successfully! 🎉');
      }

      // Redirect based on user type
      setTimeout(function() {
        if (selectedUserType === 'salon-owner') {
          window.location.href = '/salons/dashboard.html';
        } else {
          window.location.href = '/user/index.html';
        }
      }, 1000);

    }, 1800);
  });

  // =============================================================
  // 7. ENTER KEY SUPPORT
  // =============================================================

  form.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      form.dispatchEvent(new Event('submit'));
    }
  });

  // =============================================================
  // 8. PASSWORD SYNC — Auto-validate confirm on password change
  // =============================================================

  password.addEventListener('input', function() {
    if (confirmPassword.value.length > 0) {
      validateConfirm(confirmPassword.value);
    }
  });

})();