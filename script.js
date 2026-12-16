const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
const progress = document.querySelector('.scroll-progress');
const backTop = document.querySelector('.back-top');

const intro = document.querySelector('#brand-intro');
const introLogo = document.querySelector('#intro-logo');
const introSkip = document.querySelector('#intro-skip');
const introSessionKey = 'naarayani-brand-intro-played';
// Keep the intro disabled until the supplied official logo asset is added.
const officialTruckLogo = '';

function finishIntro(skipped = false) {
  if (!intro || intro.hidden) return;
  if (skipped) intro.classList.add('is-skipping');
  window.setTimeout(() => {
    intro.hidden = true;
    intro.setAttribute('aria-hidden', 'true');
  }, skipped ? 460 : 750);
}

function startIntro() {
  if (!intro || !introLogo || !officialTruckLogo || reducedMotion) return;
  let hasPlayed;
  try {
    hasPlayed = sessionStorage.getItem(introSessionKey) === 'true';
  } catch {
    hasPlayed = false;
  }
  if (hasPlayed) return;

  const logoPreload = new Image();
  logoPreload.onload = () => {
    introLogo.src = logoPreload.src;
    intro.hidden = false;
    intro.setAttribute('aria-hidden', 'false');
    try {
      sessionStorage.setItem(introSessionKey, 'true');
    } catch {
      // Session storage may be unavailable in restricted browsing contexts.
    }
    window.setTimeout(() => finishIntro(), 3250);
  };
  logoPreload.src = officialTruckLogo;
}

introSkip?.addEventListener('click', () => finishIntro(true));
window.addEventListener('DOMContentLoaded', startIntro, { once: true });

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

function updateScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  backTop.classList.toggle('visible', y > 700);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max ? (y / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...nav.querySelectorAll('a[href^="#"]:not(.hiring-button)')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-40% 0px -55%', threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

if (!reducedMotion) {
  const heroMedia = document.querySelector('.hero-media');
  window.addEventListener('pointermove', event => {
    if (!heroMedia || window.innerWidth < 760) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 5;
    heroMedia.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
  }, { passive: true });

  document.querySelectorAll('.button, .hiring-button, .hero-hiring').forEach(button => {
    button.addEventListener('pointermove', event => {
      if (window.matchMedia('(pointer:fine)').matches === false) return;
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.08;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  });

  document.querySelectorAll('.stats strong[data-count]').forEach(counter => {
    const target = Number(counter.dataset.count);
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';
    let started = false;
    const startCounter = () => {
      if (started) return;
      started = true;
      const duration = 900;
      const startedAt = performance.now();
      const tick = now => {
        const progressValue = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        counter.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
        if (progressValue < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const counterObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        startCounter();
        counterObserver.disconnect();
      }
    }, { threshold: 0.5 });
    counterObserver.observe(counter);
  });
}

document.querySelectorAll('.career-form, .contact-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = 'Preparing your submission...';
    setTimeout(() => {
      status.textContent = 'Thank you. Your information is ready to send. Connect this form to your email or CRM endpoint to receive submissions.';
      button.disabled = false;
      form.reset();
    }, reducedMotion ? 0 : 650);
  });
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxTitle = lightbox.querySelector('h3');
const lightboxCaption = lightbox.querySelector('p');
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}
document.querySelectorAll('.project-tile').forEach(tile => tile.addEventListener('click', () => {
  lightboxImage.src = tile.querySelector('img').src;
  lightboxImage.alt = tile.querySelector('img').alt;
  lightboxTitle.textContent = tile.dataset.title;
  lightboxCaption.textContent = tile.dataset.caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  lightbox.querySelector('.lightbox-close').focus();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });
