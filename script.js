const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
const progress = document.querySelector('.scroll-progress');
const backTop = document.querySelector('.back-top');

// MOBILE NAVIGATION
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  menuButton.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// SCROLL EFFECTS
function updateScroll() {
  const y = window.scrollY;

  header?.classList.toggle('scrolled', y > 40);
  backTop?.classList.toggle('visible', y > 700);

  const max = document.documentElement.scrollHeight - window.innerHeight;

  if (progress) {
    progress.style.width = `${max ? (y / max) * 100 : 0}%`;
  }
}

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

// BACK TO TOP
backTop?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? 'auto' : 'smooth'
  });
});

// REVEAL ANIMATIONS
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ACTIVE NAVIGATION SECTION
const sections = [...document.querySelectorAll('main section[id]')];

const navLinks = [
  ...(nav?.querySelectorAll('a[href^="#"]:not(.hiring-button)') || [])
];

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, {
  rootMargin: '-40% 0px -55%',
  threshold: 0
});

sections.forEach(section => {
  sectionObserver.observe(section);
});

// HERO MOVEMENT AND BUTTON INTERACTIONS
if (!reducedMotion) {
  const heroMedia = document.querySelector('.hero-media');

  window.addEventListener('pointermove', event => {
    if (!heroMedia || window.innerWidth < 760) return;

    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 5;

    heroMedia.style.backgroundPosition =
      `calc(50% + ${x}px) calc(50% + ${y}px)`;
  }, { passive: true });

  document.querySelectorAll('.button, .hiring-button, .hero-hiring').forEach(button => {
    button.addEventListener('pointermove', event => {
      if (!window.matchMedia('(pointer:fine)').matches) return;

      const rect = button.getBoundingClientRect();

      const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.08;

      button.style.transform = `translate(${x}px, ${y}px)`;
    });

    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  });

  // ANIMATED STATISTICS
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
        const progressValue = Math.min(
          (now - startedAt) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progressValue, 3);

        counter.textContent =
          `${prefix}${Math.round(target * eased)}${suffix}`;

        if (progressValue < 1) {
          requestAnimationFrame(tick);
        }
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

// FORM SUBMISSION
document.querySelectorAll('.career-form, .contact-form').forEach(form => {
  form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      return;
    }

    const button = form.querySelector('button[type="submit"]');

    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }
  });
});

// PROJECT LIGHTBOX
const lightbox = document.querySelector('.lightbox');

if (lightbox) {
  const lightboxImage = lightbox.querySelector('img');
  const lightboxTitle = lightbox.querySelector('h3');
  const lightboxCaption = lightbox.querySelector('p');

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('.project-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      lightboxImage.src = tile.querySelector('img').src;
      lightboxImage.alt = tile.querySelector('img').alt;

      lightboxTitle.textContent = tile.dataset.title;
      lightboxCaption.textContent = tile.dataset.caption;

      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');

      document.body.classList.add('no-scroll');

      lightbox.querySelector('.lightbox-close').focus();
    });
  });

  lightbox.querySelector('.lightbox-close')?.addEventListener(
    'click',
    closeLightbox
  );

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      lightbox.classList.contains('open')
    ) {
      closeLightbox();
    }
  });
}