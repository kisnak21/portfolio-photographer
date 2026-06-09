/**
 * LENS STUDIO — Portfolio Fotografer
 * script.js — Vanilla JavaScript
 *
 * Fitur:
 * 1. Sticky Navbar + scroll state
 * 2. Mobile Hamburger Menu
 * 3. Smooth scroll (handled via CSS, enhanced here)
 * 4. Fade-in on Scroll (Intersection Observer)
 * 5. Portfolio Filter (Tabs)
 * 6. Lightbox Gallery
 * 7. Contact Form Validation
 * 8. Back to Top Button
 * 9. Active nav link saat scroll
 */

// ── Tunggu sampai DOM siap ──────────────────────────
document.addEventListener('DOMContentLoaded', function () {

  // ========== 1. STICKY NAVBAR ==========
  // Tambahkan class 'scrolled' saat halaman di-scroll ke bawah
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Panggil langsung untuk kondisi awal (misal: refresh di tengah halaman)
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  // ========== 2. MOBILE HAMBURGER MENU ==========
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const navClose  = document.getElementById('navClose');

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);

    // Cegah scroll body saat menu terbuka
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close button handler
  if (navClose) {
    navClose.addEventListener('click', closeMenu);
  }

  // Tutup menu saat salah satu link diklik
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Tutup menu saat scroll
  window.addEventListener('scroll', function () {
    if (navLinks.classList.contains('open')) {
      closeMenu();
    }
  }, { passive: true });

  // Tutup menu saat klik di luar (Escape key)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });


  // ========== 3. ACTIVE NAV LINK SAAT SCROLL ==========
  // Highlight nav link yang sesuai dengan section yang sedang terlihat
  const sections  = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    let currentSection = '';
    const scrollY = window.scrollY + 120; // offset untuk navbar height

    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop) {
        currentSection = section.getAttribute('id');
      }
    });

    allLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });


  // ========== 4. FADE-IN ON SCROLL (Intersection Observer) ==========
  // Elemen dengan class 'fade-up' akan muncul saat masuk viewport
  const fadeElements = document.querySelectorAll('.fade-up');

  // IntersectionObserver lebih efisien daripada event scroll manual
  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve agar tidak diproses ulang
        fadeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,   // mulai animasi saat 12% elemen terlihat
    rootMargin: '0px 0px -40px 0px'
  });

  fadeElements.forEach(function (el) {
    fadeObserver.observe(el);
  });


  // ========== 5. PORTFOLIO GRID + FILTER + LOAD MORE ==========
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const portfolioGrid = document.getElementById('portfolioGrid');

  let activeFilter = 'all';

  const portfolioData = [
    { id: 0, category: 'graduation', categoryLabel: 'Graduation', imageUrl: 'images/graduation/IMG_5093.webp' },
    { id: 1, category: 'graduation', categoryLabel: 'Graduation', imageUrl: 'images/graduation/IMG_5555.webp' },
    { id: 2, category: 'graduation', categoryLabel: 'Graduation', imageUrl: 'images/graduation/1780927834011.jpg.webp' },
    { id: 3, category: 'graduation', categoryLabel: 'Graduation', imageUrl: 'images/graduation/IMG_1122.webp' },
    { id: 4, category: 'graduation', categoryLabel: 'Graduation', imageUrl: 'images/graduation/IMG_0109.webp' },
    { id: 5, category: 'graduation', categoryLabel: 'Graduation', imageUrl: 'images/graduation/IMG_0673-1- (1).jpg' },
    { id: 6, category: 'social', categoryLabel: 'Social Media', imageUrl: 'images/social/ss.png' },
    { id: 7, category: 'social', categoryLabel: 'Social Media', imageUrl: 'images/social/pp.jpg' },
  ];

  function getFilteredItems(filter) {
    return portfolioData.filter(function (item) {
      return filter === 'all' ? true : item.category === filter;
    });
  }

  function renderPortfolioItems(items) {
    portfolioGrid.innerHTML = items.map(function (item) {
      return (
        '<div class="portfolio-item fade-up visible" data-category="' + item.category + '">' +
          '<div class="portfolio-img-wrap">' +
            '<img src="' + item.imageUrl + '" alt="' + item.categoryLabel + ' photo" class="portfolio-placeholder" />' +
            '<div class="portfolio-overlay">' +
              '<div class="overlay-content">' +
                '<button class="overlay-zoom" data-index="' + item.id + '" aria-label="Lihat lebih besar">' +
                  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderCurrentPortfolio() {
    const filteredItems = getFilteredItems(activeFilter);
    renderPortfolioItems(filteredItems);
  }

  function setActiveFilterBtn(filter) {
    filterBtns.forEach(function (btn) {
      const btnFilter = btn.getAttribute('data-filter');
      btn.classList.toggle('active', btnFilter === filter);
      btn.setAttribute('aria-selected', btnFilter === filter ? 'true' : 'false');
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter');
      setActiveFilterBtn(activeFilter);
      renderCurrentPortfolio();
    });
  });

  // Tampilkan konten portfolio awal
  activeFilter = 'all';
  renderCurrentPortfolio();


  // ========== 6. LIGHTBOX GALLERY ==========
  // Data portfolio: array of objects untuk navigasi lightbox

  const lightbox         = document.getElementById('lightbox');
  const lightboxContent  = document.getElementById('lightboxContent');
  const lightboxClose    = document.getElementById('lightboxClose');
  const lightboxPrev     = document.getElementById('lightboxPrev');
  const lightboxNext     = document.getElementById('lightboxNext');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');

  let currentIndex = 0; // index item yang sedang ditampilkan

  // Fungsi untuk render konten lightbox
  function renderLightbox(index) {
    const item = portfolioData[index];
    if (!item) return;

    lightboxContent.innerHTML =
      '<img class="lightbox-img" src="' + item.imageUrl + '" alt="' + item.categoryLabel + ' photo" />';

    currentIndex = index;
  }

  // Buka lightbox
  function openLightbox(index) {
    renderLightbox(index);
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden'; // cegah scroll background
    // Focus ke tombol close untuk aksesibilitas
    setTimeout(function () { lightboxClose.focus(); }, 100);
  }

  // Tutup lightbox
  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  // Navigasi: sebelumnya
  function prevItem() {
    const newIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length;
    renderLightbox(newIndex);
  }

  // Navigasi: berikutnya
  function nextItem() {
    const newIndex = (currentIndex + 1) % portfolioData.length;
    renderLightbox(newIndex);
  }

  // Event: klik pada portfolio grid menggunakan event delegation
  portfolioGrid.addEventListener('click', function (e) {
    const zoomButton = e.target.closest('.overlay-zoom');
    if (!zoomButton) return;

    e.stopPropagation();
    const index = parseInt(zoomButton.getAttribute('data-index'), 10);
    openLightbox(index);
  });

  // Event: tombol close
  lightboxClose.addEventListener('click', closeLightbox);

  // Event: klik backdrop (area gelap di luar foto)
  lightboxBackdrop.addEventListener('click', closeLightbox);

  // Event: navigasi prev/next
  lightboxPrev.addEventListener('click', prevItem);
  lightboxNext.addEventListener('click', nextItem);

  // Event: keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (lightbox.hasAttribute('hidden')) return; // lightbox tidak terbuka

    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  prevItem();
    if (e.key === 'ArrowRight') nextItem();
  });


  // ========== 7. CONTACT FORM VALIDATION ==========
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitBtn');

  // Fungsi validasi satu field
  function validateField(id, errorId, rules) {
    const input = document.getElementById(id);
    const error = document.getElementById(errorId);
    const value = input ? input.value.trim() : '';

    // Reset error dulu
    if (input) input.classList.remove('error');
    if (error) error.textContent = '';

    // Jalankan setiap aturan validasi
    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      if (!rule.test(value)) {
        if (input) input.classList.add('error');
        if (error) error.textContent = rule.message;
        return false;
      }
    }

    return true;
  }

  // Aturan validasi
  const validationRules = {
    name: [
      { test: function (v) { return v.length > 0; }, message: 'Nama tidak boleh kosong.' },
      { test: function (v) { return v.length >= 2; }, message: 'Nama minimal 2 karakter.' },
    ],
    email: [
      { test: function (v) { return v.length > 0; }, message: 'Email tidak boleh kosong.' },
      { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, message: 'Format email tidak valid.' },
    ],
    message: [
      { test: function (v) { return v.length > 0; }, message: 'Pesan tidak boleh kosong.' },
      { test: function (v) { return v.length >= 10; }, message: 'Pesan minimal 10 karakter.' },
    ],
  };

  // Validasi real-time (saat user mengetik)
  ['name', 'email', 'message'].forEach(function (fieldId) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.addEventListener('blur', function () {
      validateField(fieldId, fieldId + 'Error', validationRules[fieldId]);
    });
  });

  // Submit form
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // cegah reload halaman

      // Validasi semua field
      const isNameValid    = validateField('name',    'nameError',    validationRules.name);
      const isEmailValid   = validateField('email',   'emailError',   validationRules.email);
      const isMessageValid = validateField('message', 'messageError', validationRules.message);

      // Jika ada yang tidak valid, hentikan
      if (!isNameValid || !isEmailValid || !isMessageValid) return;

      // Simulasi loading state
      const btnText    = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');

      submitBtn.disabled = true;
      btnText.setAttribute('hidden', '');
      btnLoading.removeAttribute('hidden');

      // Simulasi delay pengiriman (biasanya akan fetch ke API nyata)
      setTimeout(function () {
        // Sembunyikan form, tampilkan pesan sukses
        contactForm.setAttribute('hidden', '');
        formSuccess.removeAttribute('hidden');
      }, 1500);
    });
  }


  // ========== 8. BACK TO TOP BUTTON ==========
  const backToTopBtn = document.getElementById('backToTop');

  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTopBtn.removeAttribute('hidden');
    } else {
      backToTopBtn.setAttribute('hidden', '');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ========== 9. STATS COUNTER ANIMATION ==========
  // Animasi angka naik saat about section masuk viewport
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16); // 16ms = ~60fps

    function update() {
      start += step;
      if (start >= target) {
        // Tampilkan angka akhir + simbol plus
        el.innerHTML = target + '<span class="stat-plus">+</span>';
        return;
      }
      el.innerHTML = Math.floor(start) + '<span class="stat-plus">+</span>';
      requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // Gunakan Intersection Observer untuk trigger counter
  const statsSection = document.querySelector('.about-stats');
  let statsAnimated = false;

  if (statsSection) {
    const statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;

          // Angka target untuk setiap stat
          const targets = [150, 300, 3];

          statNumbers.forEach(function (el, i) {
            animateCounter(el, targets[i], 1200);
          });

          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
  }


  // ========== 10. SMOOTH SCROLL UNTUK NAV LINKS ==========
  // Enhancement: offset karena ada sticky navbar
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return; // skip logo link yang hanya '#'

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const navbarHeight = navbar.offsetHeight;
      const targetTop    = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  // ========== 11. HOVER PARALLAX PADA HERO ==========
  // Efek micro-parallax halus pada mouse move di hero section
  const hero = document.querySelector('.hero');

  if (hero) {
    hero.addEventListener('mousemove', function (e) {
      const x = (e.clientX / window.innerWidth  - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;

      hero.style.backgroundPosition = 'center, ' + (50 + x * 0.3) + '% ' + (50 + y * 0.3) + '%';
    });
  }


  // ========== INISIALISASI SELESAI ==========
  console.log('✦ Lens Studio — Portfolio Fotografer loaded successfully.');

}); // end DOMContentLoaded
