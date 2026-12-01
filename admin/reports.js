/* ============================================================
   ADMIN/REPORTS.JS — Reports & Analytics Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DATA
  // =============================================================

  const reportData = {
    users: 156,
    salons: 48,
    bookings: 342,
    revenue: 1245800
  };

  // =============================================================
  // 2. DOM ELEMENTS
  // =============================================================

  const dateRange = document.getElementById('reportDateRange');
  const applyBtn = document.getElementById('applyReportFilters');
  const exportBtn = document.getElementById('exportReportBtn');

  // =============================================================
  // 3. UPDATE STATS
  // =============================================================

  function updateStats() {
    const range = dateRange.value;
    let multiplier = 1;

    switch (range) {
      case 'today': multiplier = 0.03; break;
      case 'week': multiplier = 0.2; break;
      case 'month': multiplier = 1; break;
      case 'quarter': multiplier = 3; break;
      case 'year': multiplier = 12; break;
      case 'all': multiplier = 1.5; break;
    }

    document.getElementById('reportTotalUsers').textContent = Math.round(reportData.users * multiplier * 0.8);
    document.getElementById('reportTotalSalons').textContent = Math.round(reportData.salons * multiplier * 0.7);
    document.getElementById('reportTotalBookings').textContent = Math.round(reportData.bookings * multiplier * 0.6);
    document.getElementById('reportTotalRevenue').textContent = '₹' + (Math.round(reportData.revenue * multiplier * 0.5)).toLocaleString();
  }

  // =============================================================
  // 4. EXPORT REPORT
  // =============================================================

  function exportReport() {
    if (window.showToast) {
      window.showToast('📊 Report exported successfully!');
    }
  }

  // =============================================================
  // 5. EVENT LISTENERS
  // =============================================================

  applyBtn.addEventListener('click', function() {
    updateStats();
    if (window.showToast) window.showToast('Reports updated ✅');
  });

  exportBtn.addEventListener('click', exportReport);

  // =============================================================
  // 6. ANIMATE BARS ON LOAD
  // =============================================================

  function animateBars() {
    const bars = document.querySelectorAll('.bar-item .bar');
    bars.forEach((bar, index) => {
      const height = bar.style.height;
      bar.style.height = '0%';
      setTimeout(() => {
        bar.style.height = height;
      }, 100 + index * 80);
    });
  }

  // =============================================================
  // 7. INITIAL RENDER
  // =============================================================

  updateStats();
  setTimeout(animateBars, 300);

})();