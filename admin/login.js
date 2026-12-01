/* ============================================================
   ADMIN/LOGIN.JS — Admin Login Interactivity
   ============================================================ */

(function() {
  'use strict';

  const form = document.getElementById('adminLoginForm');
  const emailInput = document.getElementById('adminEmail');
  const passwordInput = document.getElementById('adminPassword');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const toggleBtn = document.querySelector('.toggle-password');

  // Toggle password visibility
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function() {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      this.querySelector('i').classList.toggle('fa-eye');
      this.querySelector('i').classList.toggle('fa-eye-slash');
    });
  }

  // Validate email
  emailInput.addEventListener('blur', function() {
    validateEmail(this.value);
  });

  emailInput.addEventListener('input', function() {
    if (this.value.length > 0) validateEmail(this.value);
  });

  function validateEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value || value.length === 0) {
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

  // Validate password
  passwordInput.addEventListener('blur', function() {
    validatePassword(this.value);
  });

  passwordInput.addEventListener('input', function() {
    if (this.value.length > 0) validatePassword(this.value);
  });

  function validatePassword(value) {
    if (!value || value.length === 0) {
      passwordError.textContent = 'Password is required';
      passwordError.classList.add('visible');
      passwordInput.classList.add('error');
      return false;
    }
    if (value.length < 6) {
      passwordError.textContent = 'Password must be at least 6 characters';
      passwordError.classList.add('visible');
      passwordInput.classList.add('error');
      return false;
    }
    passwordError.classList.remove('visible');
    passwordInput.classList.remove('error');
    return true;
  }

  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isEmailValid = validateEmail(emailInput.value);
    const isPasswordValid = validatePassword(passwordInput.value);

    if (!isEmailValid || !isPasswordValid) {
      if (!isEmailValid) emailInput.focus();
      else if (!isPasswordValid) passwordInput.focus();
      return;
    }

    // Demo credentials check
    if (emailInput.value === 'admin@pakbeauty360.com' && passwordInput.value === 'admin123') {
      const btn = form.querySelector('.login-btn');
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';

      setTimeout(function() {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login to Admin';
        window.location.href = 'index.html';
      }, 1200);
    } else {
      alert('Invalid credentials. Use admin@pakbeauty360.com / admin123');
    }
  });

})();