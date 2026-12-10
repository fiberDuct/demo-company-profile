const menuToggle =
  document.querySelector<HTMLButtonElement>('.menu-toggle');

const navigation =
  document.querySelector<HTMLElement>('#primary-navigation');

const headerWrapper =
  document.getElementById('site-header-wrapper');

const updateHeaderHeight = () => {
  if (headerWrapper) {
    const height = headerWrapper.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--header-total-height', `${height}px`);
  }
};

const handleScroll = () => {
  if (headerWrapper) {
    if (window.scrollY > 8) {
      headerWrapper.classList.add('is-scrolled');
    } else {
      headerWrapper.classList.remove('is-scrolled');
    }
  }
};

updateHeaderHeight();
window.addEventListener('resize', updateHeaderHeight, { passive: true });
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// Mobile Navigation
if (menuToggle && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    navigation.style.removeProperty('display');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  };

  menuToggle.addEventListener('click', () => {
    const shouldOpen =
      menuToggle.getAttribute('aria-expanded') !== 'true';

    navigation.classList.toggle('is-open', shouldOpen);

    if (window.innerWidth <= 800) {
      navigation.style.setProperty(
        'display',
        shouldOpen ? 'flex' : 'none',
        'important',
      );
    }

    menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    menuToggle.setAttribute(
      'aria-label',
      shouldOpen ? 'Close navigation' : 'Open navigation',
    );
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    const target = event.target;

    if (
      target instanceof Node &&
      !menuToggle.contains(target) &&
      !navigation.contains(target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 800) {
      closeMenu();
    }
  });
}

// Language Switcher Dropdown
const langSwitcher = document.querySelector<HTMLElement>('.lang-switcher');
const langButton = document.getElementById('lang-menu-button');
const langCurrent = document.querySelector<HTMLElement>('.lang-current');
const langOptions = document.querySelectorAll<HTMLElement>('.lang-option');

if (langSwitcher && langButton) {
  const toggleLangDropdown = (open?: boolean) => {
    const shouldOpen = open !== undefined ? open : !langSwitcher.classList.contains('is-open');
    langSwitcher.classList.toggle('is-open', shouldOpen);
    langButton.setAttribute('aria-expanded', String(shouldOpen));
  };

  langButton.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleLangDropdown();
  });

  langOptions.forEach((option) => {
    option.addEventListener('click', () => {
      toggleLangDropdown(false);
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof Node && !langSwitcher.contains(target)) {
      toggleLangDropdown(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      toggleLangDropdown(false);
    }
  });
}

// Back to top button & WhatsApp floating button
const backToTopBtn = document.getElementById('back-to-top');
const whatsappBtn = document.getElementById('whatsapp-floating');

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const checkFloatingButtons = () => {
    if (window.innerWidth > 800) {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const totalHeight = document.documentElement.scrollHeight;
      // Muncul ketika pengguna sudah scroll sampai bawah (mendekati footer atau > 60% halaman)
      const nearBottom = (scrollY + viewportHeight) >= (totalHeight - 700) || (totalHeight > viewportHeight && (scrollY / (totalHeight - viewportHeight)) > 0.6);

      if (nearBottom && scrollY > 250) {
        backToTopBtn.classList.add('is-visible');
        whatsappBtn?.classList.add('is-shifted');
      } else {
        backToTopBtn.classList.remove('is-visible');
        whatsappBtn?.classList.remove('is-shifted');
      }
    } else {
      backToTopBtn.classList.remove('is-visible');
      whatsappBtn?.classList.remove('is-shifted');
    }
  };

  window.addEventListener('scroll', checkFloatingButtons, { passive: true });
  window.addEventListener('resize', checkFloatingButtons, { passive: true });
  checkFloatingButtons();
}

// Clean URL Hash & Smooth In-Page Anchor Navigation
const cleanUrlHash = () => {
  if (window.location.hash && window.history && window.history.replaceState) {
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
  }
};

const handleAnchorClick = (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }

  const anchor = target.closest<HTMLAnchorElement>('a[href*="#"]');
  if (!anchor) {
    return;
  }

  const rawHref = anchor.getAttribute('href');
  if (!rawHref) {
    return;
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(anchor.href, window.location.href);
  } catch {
    return;
  }

  const isCurrentPage = targetUrl.pathname === window.location.pathname;
  const hash = targetUrl.hash;

  if (isCurrentPage && hash && hash.length > 1) {
    let targetElement: HTMLElement | null = null;
    try {
      targetElement = document.querySelector<HTMLElement>(hash);
    } catch {
      targetElement = null;
    }

    if (targetElement) {
      event.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth' });
      cleanUrlHash();
    }
  }
};

document.addEventListener('click', handleAnchorClick);

// Clean hash on page load if user refreshed or navigated directly with a hash
if (window.location.hash) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.requestAnimationFrame(cleanUrlHash);
    });
  } else {
    window.requestAnimationFrame(cleanUrlHash);
  }
}

// Image Lightbox Modal
const initLightbox = () => {
  const lightbox = document.getElementById('image-lightbox');
  if (!lightbox) {
    return;
  }

  const lightboxImg = document.getElementById('image-lightbox-img') as HTMLImageElement | null;
  const lightboxTitle = document.getElementById('image-lightbox-title');
  const lightboxSpec = document.getElementById('image-lightbox-spec');
  const closeBtn = document.getElementById('image-lightbox-close');
  const backdrop = document.getElementById('image-lightbox-backdrop');

  const openLightbox = (imgSrc: string, title: string, spec: string, pdfUrl?: string) => {
    if (lightboxImg) {
      lightboxImg.src = imgSrc;
      lightboxImg.alt = title;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = title;
    }
    if (lightboxSpec) {
      lightboxSpec.textContent = spec;
    }

    const pdfActions = document.getElementById('image-lightbox-actions');
    const pdfBtn = document.getElementById('image-lightbox-pdf-btn') as HTMLAnchorElement | null;
    if (pdfActions && pdfBtn) {
      if (pdfUrl) {
        pdfBtn.href = pdfUrl;
        pdfActions.style.display = 'block';
      } else {
        pdfActions.style.display = 'none';
      }
    }

    lightbox.classList.add('is-active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.removeProperty('overflow');
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    // If click is on or inside video trigger, do not trigger image lightbox
    if (target.closest('.js-accessory-video-trigger')) {
      return;
    }

    const trigger = target.closest<HTMLElement>('.js-lightbox-trigger');
    if (trigger) {
      event.preventDefault();
      const imgSrc = trigger.dataset.fullImg || '';
      const title = trigger.dataset.title || '';
      const spec = trigger.dataset.spec || '';
      const pdfUrl = trigger.dataset.pdf || '';
      if (imgSrc) {
        openLightbox(imgSrc, title, spec, pdfUrl);
      }
      return;
    }

    if (target instanceof HTMLImageElement) {
      const anchor = target.closest('a');
      const isUtility =
        target.closest('.site-header') ||
        target.closest('.site-footer') ||
        target.closest('#image-lightbox') ||
        target.classList.contains('home-banner-image');

      if (!anchor && !isUtility) {
        const imgSrc = target.currentSrc || target.src;
        const title = target.alt || '';
        if (imgSrc) {
          event.preventDefault();
          openLightbox(imgSrc, title, '');
        }
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      const activeEl = document.activeElement;
      if (activeEl instanceof HTMLElement && activeEl.classList.contains('js-lightbox-trigger')) {
        event.preventDefault();
        const imgSrc = activeEl.dataset.fullImg || '';
        const title = activeEl.dataset.title || '';
        const spec = activeEl.dataset.spec || '';
        const pdfUrl = activeEl.dataset.pdf || '';
        if (imgSrc) {
          openLightbox(imgSrc, title, spec, pdfUrl);
        }
      }
    }

    if (event.key === 'Escape' && lightbox.classList.contains('is-active')) {
      closeLightbox();
    }
  });

  closeBtn?.addEventListener('click', closeLightbox);
  backdrop?.addEventListener('click', closeLightbox);
};

initLightbox();

// Global Video Lightbox Modal
const initVideoLightbox = () => {
  const videoLightbox = document.getElementById('video-lightbox');
  if (!videoLightbox) {
    return;
  }

  const player = document.getElementById('video-lightbox-player') as HTMLVideoElement | null;
  const subtitleEl = document.getElementById('video-lightbox-subtitle');
  const descEl = document.getElementById('video-lightbox-desc');
  const subdescEl = document.getElementById('video-lightbox-subdesc');
  const externalBtn = document.getElementById('video-lightbox-external-btn') as HTMLAnchorElement | null;
  const closeBtn = document.getElementById('video-lightbox-close');
  const backdrop = document.getElementById('video-lightbox-backdrop');

  const openVideoLightbox = (videoSrc: string, subtitle: string, category: string, spec: string) => {
    if (!player) return;
    player.src = videoSrc;
    if (externalBtn) {
      externalBtn.href = videoSrc;
    }
    if (subtitleEl) {
      subtitleEl.textContent = subtitle || 'Accessory Video';
    }
    if (descEl) {
      descEl.textContent = category || 'System Fitting';
    }
    if (subdescEl) {
      subdescEl.textContent = spec || 'PPO Snap-Fit System';
    }
    videoLightbox.classList.add('is-active');
    videoLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
    player.play().catch(() => {});
  };

  const closeVideoLightbox = () => {
    if (!player) return;
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (externalBtn) {
      externalBtn.removeAttribute('href');
    }
    videoLightbox.classList.remove('is-active');
    videoLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.removeProperty('overflow');
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    const trigger = target instanceof Element ? target.closest<HTMLElement>('.js-accessory-video-trigger') : null;
    if (trigger) {
      event.preventDefault();
      event.stopPropagation();
      const videoSrc = trigger.dataset.videoSrc || '';
      const videoTitle = trigger.dataset.videoTitle || '';
      const videoCategory = trigger.dataset.videoCategory || '';
      const videoSpec = trigger.dataset.videoSpec || '';
      if (videoSrc) {
        openVideoLightbox(videoSrc, videoTitle, videoCategory, videoSpec);
      }
    }
  });

  closeBtn?.addEventListener('click', closeVideoLightbox);
  backdrop?.addEventListener('click', closeVideoLightbox);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && videoLightbox.classList.contains('is-active')) {
      closeVideoLightbox();
    }
  });
};

initVideoLightbox();


