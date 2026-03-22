// ─── NAV SCROLL SHADOW ───
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── ACTIVE NAV LINK ON SCROLL ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => observerNav.observe(sec));

// ─── SCROLL REVEAL ───
const revealEls = document.querySelectorAll('.reveal');

const observerReveal = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children if parent has .stagger class
      entry.target.style.transitionDelay = entry.target.dataset.delay || '0s';
      entry.target.classList.add('visible');
      observerReveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observerReveal.observe(el));

// ─── PROGRESS BARS (animate on scroll) ───
const progressFills = document.querySelectorAll('.progress-fill');

const observerProgress = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const targetWidth = fill.dataset.width;
      const delay = fill.dataset.delay || '0s';
      fill.style.transitionDelay = delay;
      fill.style.width = targetWidth;
      observerProgress.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

progressFills.forEach(fill => observerProgress.observe(fill));

// ─── STAT COUNTER ANIMATION ───
function animateCounter(el, target, duration = 1500) {
  const isYear = target > 1000;
  let start = isYear ? target - 10 : 0;
  const range = target - start;
  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + range * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num');

const observerStats = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.value, 10);
      animateCounter(entry.target, target);
      observerStats.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

statNums.forEach(el => observerStats.observe(el));
