const initHomeBanner = () => {
  const banner = document.getElementById('home-banner');
  if (!banner) return;

  const bannerMedia = banner.querySelector<HTMLElement>('.home-banner-media');
  const scrollIndicator = banner.querySelector<HTMLElement>('.scroll-indicator');

  let ticking = false;

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const bannerHeight = banner.offsetHeight || window.innerHeight;

        // 1. Banner fade out and slide up (parallax)
        if (bannerMedia) {
          const fadeThreshold = bannerHeight * 0.9;
          const progress = Math.min(Math.max(scrollY / fadeThreshold, 0), 1);

          bannerMedia.style.opacity = (1 - progress).toFixed(3);
          bannerMedia.style.transform = `translate3d(0, -${(progress * 100).toFixed(1)}px, 0)`;
          banner.style.pointerEvents = progress >= 0.98 ? 'none' : 'auto';
        }

        // 2. Scroll indicator fades out naturally as user scrolls
        if (scrollIndicator) {
          const indicatorThreshold = 80;
          const indProgress = Math.min(Math.max(scrollY / indicatorThreshold, 0), 1);

          scrollIndicator.style.opacity = (1 - indProgress).toFixed(3);
          scrollIndicator.style.transform = `translateX(-50%) translateY(-${(indProgress * 15).toFixed(1)}px)`;
          scrollIndicator.style.pointerEvents = indProgress >= 0.9 ? 'none' : 'auto';
        }

        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHomeBanner);
} else {
  initHomeBanner();
}
