'use strict';
(function initLoader() {
  document.body.classList.add('loading');
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
      initAll();
    }, 2400);
  });
  if (document.readyState === 'complete') {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
      initAll();
    }, 2400);
  }
})();
function initAll() {
  initCursor();
  initMouseGradient();
  initNavbar();
  initMobileMenu();
  initHeroCanvas();
  initParticles();
  initTypedText();
  initScrollReveal();
  initSkillBars();
  initSkillFilter();
  initCounters();
  initMagneticButtons();
  initTiltCards();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initParallax();
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initGSAP();
  }
}
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;
  let fx = 0, fy = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    cx = e.clientX;
    cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
  });
  function followLoop() {
    fx += (cx - fx) * 0.12;
    fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(followLoop);
  }
  followLoop();
  document.querySelectorAll('a, button, .tilt-card, .skill-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}
function initMouseGradient() {
  const blob = document.getElementById('mouse-gradient');
  if (!blob) return;
  let bx = window.innerWidth / 2;
  let by = window.innerHeight / 2;
  let tx = bx, ty = by;
  document.addEventListener('mousemove', e => {
    tx = e.clientX;
    ty = e.clientY;
  });
  function blobLoop() {
    bx += (tx - bx) * 0.06;
    by += (ty - by) * 0.06;
    blob.style.left = bx + 'px';
    blob.style.top = by + 'px';
    requestAnimationFrame(blobLoop);
  }
  blobLoop();
}
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  function onScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}
function initHeroCanvas() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;
  const count = 3000;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color('#6366f1'),
    new THREE.Color('#a855f7'),
    new THREE.Color('#22d3ee'),
    new THREE.Color('#ec4899'),
  ];
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 30;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.7 });
  const mesh = new THREE.Points(geo, mat);
  scene.add(mesh);
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });
  function animate() {
    requestAnimationFrame(animate);
    mesh.rotation.y += 0.0015;
    mesh.rotation.x += 0.0008;
    mesh.rotation.y += (mouseX - mesh.rotation.y) * 0.01;
    mesh.rotation.x += (-mouseY - mesh.rotation.x) * 0.01;
    renderer.render(scene, camera);
  }
  animate();
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const count = 25;
  const colors = ['#6366f1', '#a855f7', '#22d3ee', '#ec4899', '#10b981'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = Math.random() * 12 + 8;
    const delay = Math.random() * 8;
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const opacity = Math.random() * 0.4 + 0.1;
    Object.assign(p.style, {
      width: size + 'px',
      height: size + 'px',
      background: color,
      left: left + '%',
      top: top + '%',
      opacity: opacity,
      animationDuration: duration + 's',
      animationDelay: delay + 's',
      boxShadow: `0 0 ${size * 3}px ${color}`,
    });
    container.appendChild(p);
  }
}
function initTypedText() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const phrases = [
    'Full Stack Developer',
    'AI Developer',
    'UI/UX Enthusiast',
    'Open Source Contributor',
    'Problem Solver',
  ];
  let pi = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 70, SPEED_DELETE = 40, PAUSE = 2000;
  function tick() {
    const phrase = phrases[pi];
    if (deleting) {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, SPEED_DELETE);
    } else {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    }
  }
  setTimeout(tick, 800);
}
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => observer.observe(el));
}
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(fill => observer.observe(fill));
}
function initSkillFilter() {
  const filters = document.querySelectorAll('.skill-filter');
  const cards = document.querySelectorAll('.skill-card');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.classList.remove('hidden');
          card.classList.remove('revealed');
          void card.offsetWidth;
          card.classList.add('revealed');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur = 1800;
      const start = performance.now();
      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}
function initMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.35;
      const dy = (e.clientY - cy) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    const MAX = 10;
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -MAX * 2;
      const ry = ((x / rect.width) - 0.5) * MAX * 2;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`;
      card.style.transition = 'transform 0.1s ease';
      let shine = card.querySelector('.tilt-shine');
      if (!shine) {
        shine = document.createElement('div');
        shine.className = 'tilt-shine';
        Object.assign(shine.style, {
          position: 'absolute', inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          zIndex: 5,
          transition: 'opacity .3s',
        });
        card.style.position = 'relative';
        card.appendChild(shine);
      }
      const angle = Math.atan2(ry, rx) * (180 / Math.PI);
      shine.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,0.12) 0%, transparent 60%)`;
      shine.style.opacity = '1';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
      const shine = card.querySelector('.tilt-shine');
      if (shine) shine.style.opacity = '0';
    });
  });
}
function initContactForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const submit = document.getElementById('contact-submit');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('#contact-name').value.trim();
    const email = form.querySelector('#contact-email').value.trim();
    const message = form.querySelector('#contact-message').value.trim();
    if (!name || !email || !message) {
      shakeForm(form);
      return;
    }
    if (!isValidEmail(email)) {
      shakeForm(form);
      return;
    }
    submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending…</span>';
    submit.disabled = true;
    setTimeout(() => {
      submit.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Send Message</span>';
      submit.disabled = false;
      form.reset();
      success.style.display = 'flex';
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }, 1800);
  });
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.form-group').querySelector('label').style.color = 'var(--cyan)';
    });
    input.addEventListener('blur', () => {
      input.closest('.form-group').querySelector('label').style.color = '';
    });
  });
}
function shakeForm(form) {
  form.style.animation = 'shake .4s ease';
  form.addEventListener('animationend', () => { form.style.animation = ''; }, { once: true });
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
(function injectShake() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%    {transform:translateX(-8px)}
      40%    {transform:translateX(8px)}
      60%    {transform:translateX(-5px)}
      80%    {transform:translateX(5px)}
    }
  `;
  document.head.appendChild(style);
})();
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
function initFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
function initParallax() {
  const hero = document.getElementById('hero');
  const heroImg = document.querySelector('.hero-img');
  const aboutImg = document.querySelector('.about-img');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (heroImg && hero) {
      heroImg.style.transform = `translateY(${sy * 0.12}px)`;
    }
    if (aboutImg) {
      const offset = aboutImg.getBoundingClientRect().top + sy;
      const rel = sy - offset + window.innerHeight;
      if (rel > 0) {
        aboutImg.style.transform = `translateY(${rel * 0.04}px)`;
      }
    }
  }, { passive: true });
}
function initGSAP() {
  gsap.timeline({ delay: 2.5 })
    .fromTo('.hero-badge', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out' })
    .fromTo('.hero-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out' }, '-=.4')
    .fromTo('.hero-subtitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out' }, '-=.5')
    .fromTo('.hero-desc', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out' }, '-=.5')
    .fromTo('.hero-actions', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out' }, '-=.4')
    .fromTo('.hero-stats', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out' }, '-=.4')
    .fromTo('.hero-visual', { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: .9, ease: 'power3.out' }, '-=.8')
    .fromTo('.scroll-indicator', { opacity: 0 }, { opacity: 1, duration: .6 }, '-=.2');
  gsap.utils.toArray('.section-header').forEach(el => {
    gsap.fromTo(el,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      }
    );
  });
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item,
      { x: -50, opacity: 0 },
      {
        x: 0, opacity: 1, duration: .7, ease: 'power2.out', delay: i * 0.15,
        scrollTrigger: { trigger: item, start: 'top 82%', toggleActions: 'play none none none' }
      }
    );
  });
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.fromTo(card,
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1, duration: .7, ease: 'power2.out', delay: (i % 3) * 0.12,
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card,
      { scale: 0.92, opacity: 0 },
      {
        scale: 1, opacity: 1, duration: .6, ease: 'back.out(1.5)', delay: (i % 3) * 0.1,
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });
  gsap.utils.toArray('.achievement-card').forEach((card, i) => {
    gsap.fromTo(card,
      { rotateY: -15, opacity: 0, transformPerspective: 800 },
      {
        rotateY: 0, opacity: 1, duration: .6, ease: 'power2.out', delay: (i % 3) * 0.1,
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });
  gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
    gsap.fromTo(card,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: .7, ease: 'power2.out', delay: i * 0.15,
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });
  const marquee = document.querySelector('.marquee-track');
  if (marquee) {
    marquee.addEventListener('mouseenter', () => {
      marquee.style.animationPlayState = 'paused';
    });
    marquee.addEventListener('mouseleave', () => {
      marquee.style.animationPlayState = 'running';
    });
  }
  gsap.fromTo('.about-img',
    { clipPath: 'inset(100% 0 0 0)', scale: 1.1 },
    {
      clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.1, ease: 'power3.inOut',
      scrollTrigger: { trigger: '.about-img', start: 'top 80%', toggleActions: 'play none none none' }
    }
  );
  gsap.utils.toArray('.stat-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: .5, ease: 'power2.out', delay: 2.8 + i * 0.15,
      }
    );
  });
  gsap.fromTo('.floating-card',
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)', stagger: 0.2, delay: 3.2 }
  );
  gsap.fromTo('.contact-info',
    { x: -40, opacity: 0 },
    {
      x: 0, opacity: 1, duration: .8, ease: 'power2.out',
      scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', toggleActions: 'play none none none' }
    }
  );
  gsap.fromTo('.contact-form',
    { x: 40, opacity: 0 },
    {
      x: 0, opacity: 1, duration: .8, ease: 'power2.out', delay: 0.15,
      scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', toggleActions: 'play none none none' }
    }
  );
  gsap.to('body', {
    '--scroll-pct': '100%',
    ease: 'none',
    scrollTrigger: {
      scrub: true,
      start: 'top top',
      end: 'bottom bottom',
    }
  });
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
(function initProgressBar() {
  const bar = document.createElement('div');
  Object.assign(bar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '3px',
    width: '0%',
    background: 'linear-gradient(90deg,#6366f1,#a855f7,#22d3ee)',
    zIndex: '99999',
    transition: 'width .1s linear',
    borderRadius: '0 2px 2px 0',
  });
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / total * 100) + '%';
  }, { passive: true });
})();
(function initNavSplit() {
  document.querySelectorAll('.nav-links a').forEach(link => {
    const text = link.textContent;
    link.innerHTML = text.split('').map(ch =>
      `<span style="display:inline-block;transition:transform .3s,color .3s">${ch === ' ' ? '&nbsp;' : ch}</span>`
    ).join('');
    link.addEventListener('mouseenter', () => {
      link.querySelectorAll('span').forEach((s, i) => {
        s.style.transitionDelay = i * 0.03 + 's';
        s.style.transform = 'translateY(-3px)';
        s.style.color = '#fff';
      });
    });
    link.addEventListener('mouseleave', () => {
      link.querySelectorAll('span').forEach((s, i) => {
        s.style.transitionDelay = i * 0.02 + 's';
        s.style.transform = '';
        s.style.color = '';
      });
    });
  });
})();
(function initLazyImages() {
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.style.transition = 'opacity .5s ease';
          img.style.opacity = '0';
          img.addEventListener('load', () => { img.style.opacity = '1'; }, { once: true });
          obs.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });
    imgs.forEach(img => io.observe(img));
  }
})();
(function initSkillIconCycle() {
  const colors = ['var(--blue)', 'var(--cyan)', 'var(--purple)', 'var(--pink)', 'var(--green)'];
  document.querySelectorAll('.skill-icon').forEach((icon, i) => {
    icon.style.color = colors[i % colors.length];
    icon.style.borderColor = colors[i % colors.length].replace(')', ',.25)').replace('var', 'rgba').replace('var(', '');
  });
})();
(function initLogoGlow() {
  const logo = document.querySelector('.nav-logo');
  if (!logo) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      logo.style.textShadow = '0 0 20px rgba(99,102,241,.6)';
    } else {
      logo.style.textShadow = '';
    }
  }, { passive: true });
})();
(function injectGridStyle() {
  const style = document.createElement('style');
  style.textContent = `
    #hero::after {
      content:'';
      position:absolute; inset:0; z-index:1; pointer-events:none;
      background-image:
        linear-gradient(rgba(99,102,241,.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(99,102,241,.04) 1px, transparent 1px);
      background-size: 60px 60px;
      mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.5) 30%, rgba(0,0,0,.5) 70%, transparent 100%);
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.5) 30%, rgba(0,0,0,.5) 70%, transparent 100%);
    }
    .nav-links a.active { color:#fff; }
    .nav-links a.active::after { transform:scaleX(1); }
  `;
  document.head.appendChild(style);
})();
(function initKonami() {
  const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let idx = 0;
  document.addEventListener('keydown', e => {
    if (e.key === code[idx]) {
      idx++;
      if (idx === code.length) {
        idx = 0;
        triggerEasterEgg();
      }
    } else {
      idx = 0;
    }
  });
  function triggerEasterEgg() {
    const msg = document.createElement('div');
    Object.assign(msg.style, {
      position: 'fixed', top: '50%', left: '50%',
      transform: 'translate(-50%,-50%)',
      background: 'var(--gradient)',
      color: '#fff', padding: '2rem 3rem',
      borderRadius: '20px', fontSize: '1.5rem',
      fontWeight: '700', zIndex: '99999',
      boxShadow: '0 0 60px rgba(99,102,241,.8)',
      animation: 'loaderPulse 1s ease-in-out 3',
      textAlign: 'center',
    });
    msg.textContent = '🎮 You found the Easter Egg! Level up! 🚀';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
  }
})();