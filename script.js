/* ===== Ajuste do 100vh no mobile (iOS/Android) ===== */
(function fixMobileVH(){
  function setVH(){
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }
  setVH();
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', setVH);
})();

/* ===== HERO SLIDER ===== */
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.querySelector('.dots');
  const prev = document.querySelector('.arrow.prev');
  const next = document.querySelector('.arrow.next');
  const hero = document.querySelector('.hero');

  if (!slides.length) return;

  let index = 0;
  let timer = null;
  const INTERVAL = 5000;

  // cria dots
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Ir para o slide ${i + 1}`);
    d.addEventListener('click', () => goTo(i, true));
    dotsWrap.appendChild(d);
  });
  const dots = Array.from(document.querySelectorAll('.dot'));

  function goTo(i, user = false) {
    slides[index].classList.remove('active');
    dots[index].classList.remove('active');
    index = (i + slides.length) % slides.length;
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    if (user) restart();
  }
  function nextSlide() { goTo(index + 1); }
  function prevSlide() { goTo(index - 1, true); }
  function play() { timer = setInterval(nextSlide, INTERVAL); }
  function pause() { clearInterval(timer); timer = null; }
  function restart() { pause(); play(); }

  if (next) next.addEventListener('click', () => goTo(index + 1, true));
  if (prev) prev.addEventListener('click', () => prevSlide());

  // Pausa em hover/touch (melhor UX)
  if (hero) {
    hero.addEventListener('mouseenter', pause);
    hero.addEventListener('mouseleave', play);
    hero.addEventListener('touchstart', pause, { passive: true });
    hero.addEventListener('touchend', play, { passive: true });
  }

  play();
})();

/* ===== LIGHTBOX GALERIA ===== */
(function () {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const caption = document.querySelector('.lightbox-caption');
  const closeBtn = document.querySelector('.close-btn');
  const galleryItems = document.querySelectorAll('.gallery-item img');

  if (!lightbox || !lightboxImg || !galleryItems.length) return;

  function open(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    caption.textContent = alt || '';
    lightbox.style.display = 'block';
  }
  function close() {
    lightbox.style.display = 'none';
    lightboxImg.classList.remove('zoomed');
    lightboxImg.src = '';
  }
  function toggleZoom() {
    lightboxImg.classList.toggle('zoomed');
  }

  galleryItems.forEach(img => img.addEventListener('click', () => open(img.src, img.alt)));
  if (closeBtn) closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.style.display === 'block') close(); });
  lightboxImg.addEventListener('click', toggleZoom);
})();

/* ===== MENU HAMBÚRGUER (Mobile) ===== */
(function () {
  const btnMenu   = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (!btnMenu || !mobileNav) return;

  function closeMenu(){
    mobileNav.classList.remove('open');
    document.body.classList.remove('menu-open');
    btnMenu.classList.remove('is-open');
    btnMenu.setAttribute('aria-expanded', 'false');
  }

  function openMenu(){
    mobileNav.classList.add('open');
    document.body.classList.add('menu-open');
    btnMenu.classList.add('is-open');
    btnMenu.setAttribute('aria-expanded', 'true');
  }

  function toggleMenu(){
    const isOpen = mobileNav.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  }

  // abre/fecha no clique do botão
  btnMenu.addEventListener('click', toggleMenu);

  // fecha ao clicar em qualquer link do menu
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });

  // fecha ao clicar fora do menu
  document.addEventListener('click', (e) => {
    const clickedInside = mobileNav.contains(e.target) || btnMenu.contains(e.target);
    if (!clickedInside) closeMenu();
  });

  // fecha com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
})();
