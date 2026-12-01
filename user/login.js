/* ============================================================
   LOGIN.JS — Login Page Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DOM ELEMENTS
  // =============================================================

  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const loginBtn = document.getElementById('loginBtn');
  const togglePassword = document.querySelector('.toggle-password');
  const userTypeRadios = document.querySelectorAll('input[name="userType"]');

  // =============================================================
  // 2. TOGGLE PASSWORD VISIBILITY
  // =============================================================

  if (togglePassword) {
    togglePassword.addEventListener('click', function() {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      this.querySelector('i').classList.toggle('fa-eye');
      this.querySelector('i').classList.toggle('fa-eye-slash');
      this.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  }

  // =============================================================
  // 3. REAL-TIME VALIDATION
  // =============================================================

  // Email validation
  emailInput.addEventListener('blur', function() {
    validateEmail(this.value);
  });

  emailInput.addEventListener('input', function() {
    if (this.value.length > 0) {
      validateEmail(this.value);
    } else {
      emailError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length === 0) {
      emailError.textContent = 'Email address is required';
      emailError.classList.add('visible');
      emailInput.classList.add('error');
      return false;
    } else if (!pattern.test(email)) {
      emailError.textContent = 'Please enter a valid email address';
      emailError.classList.add('visible');
      emailInput.classList.add('error');
      return false;
    } else {
      emailError.classList.remove('visible');
      emailInput.classList.remove('error');
      return true;
    }
  }

  // Password validation
  passwordInput.addEventListener('blur', function() {
    validatePassword(this.value);
  });

  passwordInput.addEventListener('input', function() {
    if (this.value.length > 0) {
      validatePassword(this.value);
    } else {
      passwordError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validatePassword(password) {
    if (password.length === 0) {
      passwordError.textContent = 'Password is required';
      passwordError.classList.add('visible');
      passwordInput.classList.add('error');
      return false;
    } else if (password.length < 6) {
      passwordError.textContent = 'Password must be at least 6 characters';
      passwordError.classList.add('visible');
      passwordInput.classList.add('error');
      return false;
    } else {
      passwordError.classList.remove('visible');
      passwordInput.classList.remove('error');
      return true;
    }
  }

  // =============================================================
  // 4. FORM SUBMISSION
  // =============================================================

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validate all fields
    const isEmailValid = validateEmail(emailInput.value);
    const isPasswordValid = validatePassword(passwordInput.value);

    if (!isEmailValid || !isPasswordValid) {
      // Focus on first invalid field
      if (!isEmailValid) {
        emailInput.focus();
      } else if (!isPasswordValid) {
        passwordInput.focus();
      }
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
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Logging in...';

    // Simulate API call
    setTimeout(function() {
      loginBtn.disabled = false;
      loginBtn.innerHTML = '<i class="fas fa-sign-in-alt" aria-hidden="true"></i> Login';

      // Show success toast
      if (window.showToast) {
        window.showToast('Login successful! Redirecting...');
      }

      // Redirect based on user type
      setTimeout(function() {
        if (selectedUserType === 'salon-owner') {
          window.location.href = '/salons/dashboard.html';
        } else {
          window.location.href = '/user/index.html';
        }
      }, 800);

    }, 1500);
  });

  // =============================================================
  // 5. ENTER KEY SUPPORT
  // =============================================================

  // Allow Enter key to submit form
  form.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      form.dispatchEvent(new Event('submit'));
    }
  });

  // =============================================================
  // 6. SOCIAL LOGIN BUTTONS (Demo)
  // =============================================================

  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
      if (window.showToast) {
        window.showToast(`Connecting with ${provider}...`);
      }
    });
  });

  // =============================================================
  // 7. FORGOT PASSWORD (Demo)
  // =============================================================

  document.querySelector('.forgot-password')?.addEventListener('click', function(e) {
    e.preventDefault();
    if (window.showToast) {
      window.showToast('Password reset link sent to your email 📧');
    }
  });

  // =============================================================
  // 8. REMEMBER ME (Demo)
  // =============================================================

  document.querySelector('.remember-me input')?.addEventListener('change', function() {
    if (this.checked) {
      if (window.showToast) window.showToast('You will be remembered on this device');
    }
  });

})();