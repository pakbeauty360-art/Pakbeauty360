/* ============================================================
   ADMIN/SETTINGS.JS — Settings Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. GENERAL SETTINGS
  // =============================================================

  const generalForm = document.getElementById('generalSettingsForm');
  if (generalForm) {
    generalForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (window.showToast) window.showToast('General settings saved ✅');
    });
  }

  // =============================================================
  // 2. FEES SETTINGS
  // =============================================================

  const feesForm = document.getElementById('feesSettingsForm');
  if (feesForm) {
    feesForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (window.showToast) window.showToast('Fee settings saved ✅');
    });
  }

  // =============================================================
  // 3. DANGER ZONE
  // =============================================================

  document.getElementById('clearDataBtn')?.addEventListener('click', function() {
    if (confirm('⚠️ Are you sure you want to clear ALL data? This action cannot be undone.')) {
      if (confirm('⚠️⚠️ FINAL WARNING: This will delete all users, salons, bookings, and content.')) {
        if (window.showToast) window.showToast('Data cleared successfully (Demo)');
      }
    }
  });

  document.getElementById('deletePlatformBtn')?.addEventListener('click', function() {
    if (confirm('⚠️⚠️⚠️ Are you sure you want to permanently DELETE the entire platform? This action cannot be undone.')) {
      if (confirm('⚠️⚠️⚠️ FINAL WARNING: This will delete EVERYTHING. The platform will be gone.')) {
        if (window.showToast) window.showToast('Platform deletion initiated (Demo)');
      }
    }
  });

})();