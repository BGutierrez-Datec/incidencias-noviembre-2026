/**
 * Auditoría de Incidencias Noviembre 2026 - Vanilla JS Interactivity
 * Zero External Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar
  const progressBar = document.getElementById('scrollProgressBar');
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }
    }
  }, { passive: true });

  // 2. Timeline Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const severitySelect = document.getElementById('severityFilter');
  const timelineItems = document.querySelectorAll('.timeline-item');

  let activeService = 'all';
  let activeSeverity = 'all';

  function applyFilters() {
    timelineItems.forEach(item => {
      const itemService = item.getAttribute('data-service');
      const itemSeverity = item.getAttribute('data-severity');

      const matchService = (activeService === 'all' || itemService === activeService);
      const matchSeverity = (activeSeverity === 'all' || itemSeverity === activeSeverity);

      if (matchService && matchSeverity) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeService = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (severitySelect) {
    severitySelect.addEventListener('change', (e) => {
      activeSeverity = e.target.value;
      applyFilters();
    });
  }

  // 3. Card Expand / Collapse Details
  document.querySelectorAll('.expand-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.incident-card');
      if (!card) return;
      const details = card.querySelector('.card-expanded-content');
      if (!details) return;

      const isOpen = details.classList.contains('open');
      if (isOpen) {
        details.classList.remove('open');
        btn.textContent = 'Ver Telemetría y Causa Raíz ↓';
      } else {
        details.classList.add('open');
        btn.textContent = 'Ocultar Detalles ↑';
      }
    });
  });

  // 4. Smooth Intersection Observer for Scroll Animations
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    timelineItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.4s ease-out, transform 0.4s ease-out';
      observer.observe(item);
    });
  }
});
