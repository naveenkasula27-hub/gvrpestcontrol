/**
 * GVR Pest Control — Production JavaScript
 * Pure Vanilla JS (No External Libraries)
 * Handles: Mobile Menu, Sticky Header, Accordion FAQ, Form Validation & Dynamic WhatsApp Dispatch,
 * Service Pre-selection, Scroll Spy, Back-to-Top, and Legal Modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Constants & Config ---
  const PHONE_NUMBER = '91545 66701';
  const WHATSAPP_BASE = 'https://wa.me/919154566701';
  // Same-origin API path — works as-is both for the web/ Next.js app
  // (pages/api/leads.js lives on the same domain as the site) and for
  // local testing via `next dev`. Leads still reach WhatsApp even if
  // this call fails — the save is best-effort and never blocks the form.
  const LEADS_API_BASE = '';

  const trackAdsConversion = (sendTo) => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'conversion', { send_to: sendTo, value: 1.0, currency: 'INR' });
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="tel:"]')) {
      trackAdsConversion('AW-17058381185/o5uPCMSlyMkdEIH7iMY_');
    }
  });

  // --- Elements ---
  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');
  const backToTopBtn = document.getElementById('backToTop');
  const leadForm = document.getElementById('leadForm');
  const formSuccessBox = document.getElementById('formSuccessMessage');
  const successWhatsAppBtn = document.getElementById('successWhatsAppBtn');
  const serviceSelect = document.getElementById('serviceRequired');
  const enquireButtons = document.querySelectorAll('.service-enquire-btn, .service-footer-link');

  /* ==========================================================================
     1. STICKY HEADER BEHAVIOR
     ========================================================================== */
  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    
    // Sticky Header Class
    if (scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back-to-Top Button Visibility
    if (scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  /* ==========================================================================
     2. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const openMobileNav = () => {
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    hamburgerBtn.classList.add('active');
    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeMobileNav = () => {
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.classList.remove('active');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      isOpen ? closeMobileNav() : openMobileNav();
    });
  }

  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileNav);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  // Close on Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileNav.classList.contains('open')) closeMobileNav();
    }
  });

  /* ==========================================================================
     3. ACTIVE NAVIGATION SCROLL SPY
     ========================================================================== */
  const scrollSpy = () => {
    const scrollPos = (window.scrollY || window.pageYOffset) + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });

        mobileNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', scrollSpy, { passive: true });

  /* ==========================================================================
     4. FAQ ACCORDION (ONLY ONE OPEN AT A TIME)
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other accordion items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherAns = otherItem.querySelector('.faq-answer');
          otherBtn.setAttribute('aria-expanded', 'false');
          otherAns.style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        questionBtn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     5. SERVICE CARD & FOOTER LINK PRE-SELECTION
     ========================================================================== */
  enquireButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const serviceName = button.getAttribute('data-service-name');
      if (serviceName && serviceSelect) {
        // Find matching option in select
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value === serviceName) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
        // Focus user name input after scroll
        setTimeout(() => {
          const nameInput = document.getElementById('fullName');
          if (nameInput) nameInput.focus();
        }, 600);
      }
    });
  });

  /* ==========================================================================
     6. LEAD FORM VALIDATION & DYNAMIC WHATSAPP ENQUIRY
     ========================================================================== */
  if (leadForm) {
    const fullNameInput = document.getElementById('fullName');
    const phoneInput = document.getElementById('phoneNumber');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('leadFormSubmitBtn');
    const resetFormBtn = document.getElementById('resetFormBtn');

    const fullNameError = document.getElementById('fullNameError');
    const phoneError = document.getElementById('phoneNumberError');
    const serviceError = document.getElementById('serviceRequiredError');

    // Real-time error clearance
    fullNameInput.addEventListener('input', () => {
      fullNameInput.classList.remove('invalid');
      fullNameError.classList.remove('show');
    });

    phoneInput.addEventListener('input', () => {
      // Allow only digits
      phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '');
      phoneInput.classList.remove('invalid');
      phoneError.classList.remove('show');
    });

    serviceSelect.addEventListener('change', () => {
      serviceSelect.classList.remove('invalid');
      serviceError.classList.remove('show');
    });

    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Honeypot: real users never see or fill this field. A bot that
      // fills every input it finds trips this, so we silently pretend
      // the submission succeeded instead of saving it.
      const honeypot = document.getElementById('website');
      if (honeypot && honeypot.value.trim() !== '') {
        leadForm.style.display = 'none';
        formSuccessBox.style.display = 'block';
        return;
      }

      let isValid = true;

      // Validate Name
      const nameVal = fullNameInput.value.trim();
      if (!nameVal || nameVal.length < 2) {
        fullNameInput.classList.add('invalid');
        fullNameError.classList.add('show');
        isValid = false;
      } else {
        fullNameInput.classList.remove('invalid');
        fullNameError.classList.remove('show');
      }

      // Validate Phone (Indian 10-digit number e.g. starts with 6, 7, 8, 9)
      const phoneVal = phoneInput.value.trim();
      const phonePattern = /^[6-9]\d{9}$/;
      if (!phonePattern.test(phoneVal)) {
        phoneInput.classList.add('invalid');
        phoneError.classList.add('show');
        isValid = false;
      } else {
        phoneInput.classList.remove('invalid');
        phoneError.classList.remove('show');
      }

      // Validate Service
      const serviceVal = serviceSelect.value;
      if (!serviceVal) {
        serviceSelect.classList.add('invalid');
        serviceError.classList.add('show');
        isValid = false;
      } else {
        serviceSelect.classList.remove('invalid');
        serviceError.classList.remove('show');
      }

      if (!isValid) {
        return;
      }

      // Format Rich WhatsApp Message — title/wording reflects which form
      // this came from (Booking page vs. general Contact enquiry).
      const isBookingSource = leadForm.dataset.source === 'booking';
      const messageVal = messageInput ? messageInput.value.trim() : '';
      let waText = (isBookingSource
                     ? `🌟 *NEW BOOKING REQUEST*\n`
                     : `🌟 *NEW PEST CONTROL ENQUIRY*\n`) +
                   `━━━━━━━━━━━━━━━━━━━\n` +
                   `👤 *Customer Name:* ${nameVal}\n` +
                   `📞 *Contact Number:* +91 ${phoneVal}\n` +
                   `🛡️ *Service Required:* ${serviceVal}\n` +
                   `📍 *Target Location:* Hyderabad, Telangana\n`;

      if (messageVal) {
        waText += `📝 *Customer Notes:* ${messageVal}\n`;
      }
      waText += `━━━━━━━━━━━━━━━━━━━\n` +
                `_Sent via GVR Pest Control Website (gvrpestcontrol.com)_`;

      const encodedUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(waText)}`;
      if (successWhatsAppBtn) {
        successWhatsAppBtn.setAttribute('href', encodedUrl);
      }

      // Primary flow: save the booking/enquiry to the database (shows up
      // on the admin dashboard at admin-leads.html) and confirm on-page.
      // WhatsApp is no longer auto-opened — it's only offered as an
      // optional button in the success box, and as a fallback if the
      // database save itself fails, so a submission is never silently lost.
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');

      const showSuccess = () => {
        leadForm.style.display = 'none';
        formSuccessBox.style.display = 'block';
      };

      fetch(`${LEADS_API_BASE}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: nameVal,
          phoneNumber: phoneVal,
          serviceRequired: serviceVal,
          message: messageVal,
          source: leadForm.dataset.source || 'other',
          pageUrl: window.location.href,
        }),
      })
        .then(res => res.json().then(data => ({ ok: res.ok && data.ok })))
        .then(({ ok }) => {
          formSuccessBox.classList.toggle('form-success-box--fallback', !ok);
          showSuccess();
          if (ok) trackAdsConversion('AW-17058381185/kzyeCIT8_MgdEIH7iMY_');
          // Only reach for WhatsApp automatically if the database save failed —
          // a genuine fallback, not the default path.
          if (!ok) {
            const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
            if (isMobile) { window.location.href = encodedUrl; }
            else { window.open(encodedUrl, '_blank', 'noopener,noreferrer'); }
          }
        })
        .catch(() => {
          formSuccessBox.classList.add('form-success-box--fallback');
          showSuccess();
          const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
          if (isMobile) { window.location.href = encodedUrl; }
          else { window.open(encodedUrl, '_blank', 'noopener,noreferrer'); }
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-loading');
        });
    });

    // Reset Form button
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        leadForm.reset();
        leadForm.style.display = 'block';
        formSuccessBox.style.display = 'none';
        fullNameInput.focus();
      });
    }
  }

  /* ==========================================================================
     7. BACK TO TOP SMOOTH SCROLL
     ========================================================================== */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     9. SCROLL REVEAL MICRO-ANIMATIONS
     ========================================================================== */
  if ('IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll(
      '.trust-card, .service-card, .feature-card, .process-step, .contact-card, .form-card, .hero__feature-item'
    );

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
      revealObserver.observe(el);
    });
  }

  // --- Stats Count-Up Animation (rating, years, customers, % served) ---
  const countEls = document.querySelectorAll('.stat-item__number[data-count-to]');
  if (countEls.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.countTo);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 1400;
      const startTime = performance.now();

      const formatNumber = (n) => {
        const fixed = n.toFixed(decimals);
        const parts = fixed.split('.');
        parts[0] = parseInt(parts[0], 10).toLocaleString('en-IN');
        return parts.join('.');
      };

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatNumber(target * eased);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = formatNumber(target);
        }
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      countEls.forEach(el => countObserver.observe(el));
    } else {
      countEls.forEach(el => animateCount(el));
    }
  }

});

/* ==========================================================================
   PRIORITY-SLOT PROMO POPUP
   Shows once per browser session, after a short delay, with a 10-minute
   countdown. Dismissing it (X, backdrop click, or Escape) keeps it closed
   for the rest of the session so it never nags the visitor.
   ========================================================================== */
(function () {
  var overlay = document.getElementById('promoOverlay');
  if (!overlay) return;

  var closeBtn = document.getElementById('promoClose');
  var timerEl = document.getElementById('promoTimer');
  var countdownInterval = null;
  var STORAGE_KEY = 'gvrPromoDismissed';

  function startCountdown(seconds) {
    clearInterval(countdownInterval);
    function render() {
      var m = Math.floor(seconds / 60);
      var s = seconds % 60;
      timerEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }
    render();
    countdownInterval = setInterval(function () {
      seconds -= 1;
      if (seconds < 0) { clearInterval(countdownInterval); return; }
      render();
    }, 1000);
  }

  function showPromo() {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    overlay.classList.add('is-visible');
    startCountdown(599);
  }

  function hidePromo() {
    overlay.classList.remove('is-visible');
    clearInterval(countdownInterval);
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
  }

  closeBtn.addEventListener('click', hidePromo);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) hidePromo();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('is-visible')) hidePromo();
  });

  setTimeout(showPromo, 8000);
})();

// Scroll-reveal animations — progressively tags common content blocks with
// .anim-ready (CSS starts them faded/offset) and reveals them via
// IntersectionObserver as they enter the viewport. Falls back to revealing
// everything immediately if IntersectionObserver is unavailable, so content
// never gets stuck hidden.
(function () {
  var SELECTORS = [
    '.feature-card', '.service-card', '.testimonial-card', '.stat-item',
    '.sign-card', '.comparison-table-wrap', '.guarantee__grid > li',
    '.branch-card', '.pricing-card', '.founder-card', '.faq-item',
    '.sector-card', '.gallery-item', '.section-header', '.contact-visual'
  ];
  var els = document.querySelectorAll(SELECTORS.join(','));
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in-view'); });
    return;
  }

  els.forEach(function (el, i) {
    el.classList.add('anim-ready');
    el.style.transitionDelay = Math.min(i % 4, 3) * 80 + 'ms';
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function (el) { observer.observe(el); });

  // Safety net: if something goes wrong, nothing stays invisible for long.
  setTimeout(function () {
    els.forEach(function (el) { el.classList.add('in-view'); });
  }, 4000);
})();

// Hide the fixed mobile call/WhatsApp bar once the footer scrolls into view,
// so it doesn't sit on top of the footer's own content at the bottom of the page.
(function () {
  var bar = document.querySelector('.mobile-floating-bar');
  var footer = document.querySelector('.footer');
  if (!bar || !footer) return;

  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      bar.classList.toggle('mobile-floating-bar--hidden', entry.isIntersecting);
    });
  }, { threshold: 0.05 });

  observer.observe(footer);
})();

// Homepage hero background: crossfade through the slide images one by one.
(function () {
  var slides = document.querySelectorAll('.hero__bg-slide');
  if (slides.length < 2) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  var current = 0;
  setInterval(function () {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 5000);
})();
