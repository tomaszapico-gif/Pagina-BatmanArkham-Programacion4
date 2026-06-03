/* ============================================
   BATMAN ARKHAM - JAVASCRIPT PRINCIPAL
   Funciones: Loader, Navbar, Lluvia, Cursor,
   Scroll Animations, Galería, Formulario
   ============================================ */

'use strict';

// =============================================
// LOADER INICIAL
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 2200);
  }

  // Inicializar todos los módulos
  initCursor();
  initNavbar();
  initRainEffect();
  initScrollAnimations();
  initBackToTop();
  initGallery();
  initContactForm();
  initCharacterFilter();
  initParallax();
});

// =============================================
// CURSOR PERSONALIZADO
// =============================================
function initCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Follower suave con requestAnimationFrame
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Efecto hover en elementos interactivos
  const interactivos = document.querySelectorAll('a, button, .game-card, .character-card, .villain-card, .gallery-item, .filter-btn');
  interactivos.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      cursor.style.background = 'rgba(245, 196, 0, 0.2)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = 'transparent';
    });
  });
}

// =============================================
// NAVBAR: Scroll, Hamburger, Dropdown
// =============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const dropdownItems = document.querySelectorAll('.nav-item.dropdown');

  // Efecto scroll en navbar
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Menú hamburguesa
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Cerrar al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Dropdown en móvil (toggle al click)
  dropdownItems.forEach(item => {
    const link = item.querySelector('.nav-link');
    if (link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });

  // Marcar link activo según página actual
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === '#')) {
      link.classList.add('active');
    }
  });
}

// =============================================
// EFECTO DE LLUVIA GOTHAM (Canvas)
// =============================================
function initRainEffect() {
  const canvas = document.getElementById('rain-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const drops = [];
  const numDrops = 120;

  // Crear gotas
  for (let i = 0; i < numDrops; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: Math.random() * 20 + 10,
      speed: Math.random() * 3 + 2,
      opacity: Math.random() * 0.4 + 0.1,
      width: Math.random() * 1.5 + 0.5
    });
  }

  function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drops.forEach(drop => {
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - drop.length * 0.2, drop.y + drop.length);
      ctx.strokeStyle = `rgba(100, 150, 200, ${drop.opacity})`;
      ctx.lineWidth = drop.width;
      ctx.stroke();

      drop.y += drop.speed;
      drop.x -= drop.speed * 0.2;

      // Resetear cuando sale de la pantalla
      if (drop.y > canvas.height) {
        drop.y = -drop.length;
        drop.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(drawRain);
  }

  drawRain();

  // Redimensionar canvas
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// =============================================
// ANIMACIONES AL HACER SCROLL (IntersectionObserver)
// =============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Seleccionar todos los elementos animables
  const animables = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  animables.forEach((el, index) => {
    // Agregar delay escalonado
    el.style.transitionDelay = `${index * 0.08}s`;
    observer.observe(el);
  });
}

// =============================================
// BOTÓN VOLVER ARRIBA
// =============================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =============================================
// GALERÍA CON LIGHTBOX
// =============================================
function initGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbIcon = document.getElementById('lb-icon');
  const lbTitle = document.getElementById('lb-title');
  const lbSubtitle = document.getElementById('lb-subtitle');
  const lbCounter = document.getElementById('lb-counter');

  if (!lightbox || galleryItems.length === 0) return;

  let currentIndex = 0;

  // Datos de las imágenes de galería
  const galleryData = [];
  galleryItems.forEach(item => {
    galleryData.push({
      icon: item.dataset.icon || '🦇',
      title: item.dataset.title || 'Batman Arkham',
      subtitle: item.dataset.subtitle || 'Saga Batman Arkham'
    });
  });

  // Abrir lightbox
  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Actualizar contenido del lightbox
  function updateLightbox() {
    if (!galleryData[currentIndex]) return;
    const data = galleryData[currentIndex];
    if (lbIcon) lbIcon.textContent = data.icon;
    if (lbTitle) lbTitle.textContent = data.title;
    if (lbSubtitle) lbSubtitle.textContent = data.subtitle;
    if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${galleryData.length}`;
  }

  // Cerrar lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Navegar
  function navigate(dir) {
    currentIndex = (currentIndex + dir + galleryData.length) % galleryData.length;
    updateLightbox();
  }

  // Event listeners
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => navigate(-1));
  if (lbNext) lbNext.addEventListener('click', () => navigate(1));

  // Cerrar al hacer click en el fondo
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Teclado
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
}

// =============================================
// FORMULARIO DE CONTACTO (Validación)
// =============================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    nombre: { el: form.querySelector('#nombre'), msgEl: form.querySelector('#nombre-error') },
    email: { el: form.querySelector('#email'), msgEl: form.querySelector('#email-error') },
    asunto: { el: form.querySelector('#asunto'), msgEl: form.querySelector('#asunto-error') },
    mensaje: { el: form.querySelector('#mensaje'), msgEl: form.querySelector('#mensaje-error') }
  };

  const successAlert = form.querySelector('#form-success');

  // Validar email
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Mostrar error
  function showError(fieldKey, msg) {
    const { el, msgEl } = fields[fieldKey];
    if (!el || !msgEl) return;
    el.classList.add('error');
    el.classList.remove('success');
    msgEl.textContent = '⚠ ' + msg;
    msgEl.classList.add('visible');
  }

  // Limpiar error
  function clearError(fieldKey) {
    const { el, msgEl } = fields[fieldKey];
    if (!el || !msgEl) return;
    el.classList.remove('error');
    el.classList.add('success');
    msgEl.classList.remove('visible');
  }

  // Validar campo individual
  function validateField(fieldKey) {
    const { el } = fields[fieldKey];
    if (!el) return false;
    const value = el.value.trim();

    if (fieldKey === 'nombre') {
      if (!value) { showError('nombre', 'El nombre es obligatorio.'); return false; }
      if (value.length < 2) { showError('nombre', 'El nombre debe tener al menos 2 caracteres.'); return false; }
    }

    if (fieldKey === 'email') {
      if (!value) { showError('email', 'El email es obligatorio.'); return false; }
      if (!isValidEmail(value)) { showError('email', 'Por favor ingresá un email válido.'); return false; }
    }

    if (fieldKey === 'asunto') {
      if (!value) { showError('asunto', 'El asunto es obligatorio.'); return false; }
      if (value.length < 3) { showError('asunto', 'El asunto debe tener al menos 3 caracteres.'); return false; }
    }

    if (fieldKey === 'mensaje') {
      if (!value) { showError('mensaje', 'El mensaje es obligatorio.'); return false; }
      if (value.length < 10) { showError('mensaje', 'El mensaje debe tener al menos 10 caracteres.'); return false; }
    }

    clearError(fieldKey);
    return true;
  }

  // Validar en tiempo real (blur)
  Object.keys(fields).forEach(key => {
    const { el } = fields[key];
    if (!el) return;
    el.addEventListener('blur', () => validateField(key));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(key);
    });
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    Object.keys(fields).forEach(key => {
      if (!validateField(key)) valid = false;
    });

    if (valid) {
      const submitBtn = form.querySelector('#submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '⏳ Enviando...';
      }

      // Simular envío (timeout)
      setTimeout(() => {
        form.reset();
        Object.keys(fields).forEach(key => {
          const { el } = fields[key];
          if (el) el.classList.remove('success', 'error');
        });

        if (successAlert) successAlert.classList.add('visible');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '🦇 Enviar Mensaje';
        }

        setTimeout(() => {
          if (successAlert) successAlert.classList.remove('visible');
        }, 5000);
      }, 1500);
    }
  });
}

// =============================================
// FILTRO DE PERSONAJES
// =============================================
function initCharacterFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.character-card');
  if (filterBtns.length === 0 || cards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Actualizar botones activos
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// =============================================
// EFECTO PARALLAX EN HERO
// =============================================
function initParallax() {
  const heroBatIcon = document.querySelector('.hero-bat-icon');
  if (!heroBatIcon) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    heroBatIcon.style.transform = `translateY(calc(-50% + ${scrollY * 0.3}px))`;
  });
}