/* ==========================================================================
   Swasthya Diet Clinic — Shared Interactions (Vanilla JS)
   - Sticky navbar scroll shadow & mobile menu toggle
   - Reusable scroll fade-in reveal (IntersectionObserver)
   - Interactive "How We Can Help You" step cards
   - Appointment form UX feedback & radio-card fallback
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  /* ------------------------------------------------------------------------
     1. Sticky Navbar Scroll Elevation
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const updateNavbarState = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    };
    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      const icon = navToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-xmark', isOpen);
      }
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (event) {
      if (
        navLinks.classList.contains('is-open') &&
        !navLinks.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Reusable Scroll Fade-In Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (revealElements.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    document.body.classList.add('js-ready');

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Step Cards ("How We Can Help You")
     ------------------------------------------------------------------------ */
  const stepCards = document.querySelectorAll('.step-card');
  if (stepCards.length > 0) {
    stepCards.forEach(function (card) {
      const activateCard = function () {
        stepCards.forEach(function (c) {
          c.classList.remove('is-active');
        });
        card.classList.add('is-active');
      };

      card.addEventListener('click', activateCard);
      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activateCard();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Radio-Card Selected State Fallback & Appointment Form Feedback
     ------------------------------------------------------------------------ */
  const radioCards = document.querySelectorAll('.radio-card');
  if (radioCards.length > 0) {
    const syncRadioCards = function () {
      radioCards.forEach(function (card) {
        const input = card.querySelector('input[type="radio"]');
        if (input) {
          card.classList.toggle('is-selected', input.checked);
        }
      });
    };

    syncRadioCards();
    radioCards.forEach(function (card) {
      const input = card.querySelector('input[type="radio"]');
      if (input) {
        input.addEventListener('change', syncRadioCards);
      }
    });
  }

  const appointmentForm = document.querySelector('.appointment-form');
  const confirmationBox = document.querySelector('.form-confirmation');

  if (appointmentForm && confirmationBox) {
    appointmentForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameInput = appointmentForm.querySelector('#full-name');
      const daySelect = appointmentForm.querySelector('#preferred-day');
      const visitSelect = appointmentForm.querySelector('#visit-type');

      const guestName = nameInput && nameInput.value.trim()
        ? nameInput.value.trim()
        : 'there';
      const chosenDay = daySelect
        ? daySelect.options[daySelect.selectedIndex].text
        : 'your preferred day';
      const chosenVisit = visitSelect
        ? visitSelect.options[visitSelect.selectedIndex].text.toLowerCase()
        : 'consultation';

      const summaryEl = confirmationBox.querySelector('.confirmation-summary');
      if (summaryEl) {
        summaryEl.textContent =
          'Thank you, ' + guestName + '! Your ' + chosenVisit +
          ' request for ' + chosenDay +
          ' has been received. Our clinic will reach out shortly to confirm your slot.';
      }

      confirmationBox.classList.add('is-visible');
      confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      appointmentForm.reset();

      // Re-sync radio card styling after reset
      radioCards.forEach(function (card) {
        const input = card.querySelector('input[type="radio"]');
        if (input) {
          card.classList.toggle('is-selected', input.checked);
        }
      });
    });
  }
});
