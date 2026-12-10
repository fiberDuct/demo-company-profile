  document.querySelectorAll<HTMLElement>(
    "[data-testimonial-carousel]"
  ).forEach((carousel) => {

    if (carousel.dataset.initialized === "true") return;
    carousel.dataset.initialized = "true";

    const viewport = carousel.querySelector<HTMLElement>(
      "[data-testimonial-slider]"
    );

    const track = carousel.querySelector<HTMLElement>(
      ".testimonial-track"
    );

    const prevButton = carousel.querySelector<HTMLButtonElement>(
      "[data-testimonial-prev]"
    );

    const nextButton = carousel.querySelector<HTMLButtonElement>(
      "[data-testimonial-next]"
    );

    const pagination = carousel.parentElement?.querySelector<HTMLElement>(
      "[data-testimonial-pagination]"
    );

    if (!viewport || !track || !prevButton || !nextButton || !pagination) {
      return;
    }

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>(".testimonial-card")
    );

    if (cards.length === 0) return;

    let currentIndex = 0;
    let maxIndex = 0;
    let autoplayTimer: number | undefined;

    const autoplayDelay = 5000;

    const getMetrics = () => {
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const step = cardWidth + gap;

      const visibleCount = Math.max(
        1,
        Math.round((viewport.clientWidth + gap) / step)
      );

      return {
        gap,
        step,
        visibleCount,
        maxIndex: Math.max(0, cards.length - visibleCount)
      };
    };

    const renderIndicators = () => {
      const metrics = getMetrics();
      maxIndex = metrics.maxIndex;

      currentIndex = Math.min(currentIndex, maxIndex);

      pagination.innerHTML = "";

      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "testimonial-dot";
        dot.setAttribute(
          "aria-label",
          `Go to testimonial position ${i + 1}`
        );

        dot.addEventListener("click", () => {
          goTo(i);
          restartAutoplay();
        });

        pagination.appendChild(dot);
      }

      updateIndicators();
      updateButtons();
    };

    const updateIndicators = () => {
      const dots = pagination.querySelectorAll<HTMLButtonElement>(
        ".testimonial-dot"
      );

      dots.forEach((dot, index) => {
        const active = index === currentIndex;

        dot.classList.toggle("active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    };

    const updateButtons = () => {
      const disabled = maxIndex === 0;

      prevButton.disabled = disabled;
      nextButton.disabled = disabled;
    };

    const goTo = (index: number) => {
      const metrics = getMetrics();

      currentIndex = Math.max(
        0,
        Math.min(index, metrics.maxIndex)
      );

      viewport.scrollTo({
        left: currentIndex * metrics.step,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
      });

      updateIndicators();
      updateButtons();
    };

    const next = () => {
      goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    };

    const previous = () => {
      goTo(currentIndex <= 0 ? maxIndex : currentIndex - 1);
    };

    const startAutoplay = () => {
      window.clearInterval(autoplayTimer);

      if (
        maxIndex === 0 ||
        document.hidden ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      autoplayTimer = window.setInterval(next, autoplayDelay);
    };

    const stopAutoplay = () => {
      window.clearInterval(autoplayTimer);
    };

    const restartAutoplay = () => {
      stopAutoplay();
      startAutoplay();
    };

    prevButton.addEventListener("click", () => {
      previous();
      restartAutoplay();
    });

    nextButton.addEventListener("click", () => {
      next();
      restartAutoplay();
    });

    viewport.addEventListener("scroll", () => {
      const metrics = getMetrics();

      currentIndex = Math.max(
        0,
        Math.min(
          maxIndex,
          Math.round(viewport.scrollLeft / metrics.step)
        )
      );

      updateIndicators();
    }, { passive: true });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);

    carousel.addEventListener("focusin", stopAutoplay);

    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget as Node | null)) {
        startAutoplay();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    window.addEventListener("resize", () => {
      renderIndicators();
      goTo(currentIndex);
      restartAutoplay();
    });

    renderIndicators();
    startAutoplay();

  });