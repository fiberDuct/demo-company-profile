const initBlog = () => {
  const categoryButtons = [
    ...document.querySelectorAll<HTMLButtonElement>('.category-button'),
  ];

  const grid = document.querySelector<HTMLElement>('#article-grid');
  const emptyMessage = document.querySelector<HTMLElement>('.blog-empty');
  const sortSelect = document.querySelector<HTMLSelectElement>('#blog-sort');
  const pageSizeSelect =
    document.querySelector<HTMLSelectElement>('#blog-page-size');
  const prevButton = document.querySelector<HTMLButtonElement>('#blog-prev');
  const nextButton = document.querySelector<HTMLButtonElement>('#blog-next');
  const pageInfo = document.querySelector<HTMLElement>('#blog-page-info');

  if (!grid) return;

  const cards = [
    ...grid.querySelectorAll<HTMLElement>('.article-card'),
  ];

  const allCategory = 'All Articles';
  let selectedCategory =
    document.querySelector<HTMLButtonElement>(
      '.category-button.active',
    )?.dataset.category ?? allCategory;

  let currentPage = 1;

  const getSortedCards = (items: HTMLElement[]) => {
    const sortMode = sortSelect?.value ?? 'date-desc';

    return [...items].sort((a, b) => {
      const titleA = a.dataset.title ?? '';
      const titleB = b.dataset.title ?? '';
      const dateA = a.dataset.date ?? '';
      const dateB = b.dataset.date ?? '';

      switch (sortMode) {
        case 'date-asc':
          return dateA.localeCompare(dateB);
        case 'title-asc':
          return titleA.localeCompare(titleB, undefined, {
            sensitivity: 'base',
          });
        case 'title-desc':
          return titleB.localeCompare(titleA, undefined, {
            sensitivity: 'base',
          });
        case 'date-desc':
        default:
          return dateB.localeCompare(dateA);
      }
    });
  };

  const renderArticles = () => {
    const filteredCards = cards.filter((card) => {
      return (
        selectedCategory === allCategory ||
        card.dataset.articleCategory === selectedCategory
      );
    });

    const sortedCards = getSortedCards(filteredCards);
    const pageSize = Number(pageSizeSelect?.value ?? 6);
    const totalPages = Math.max(1, Math.ceil(sortedCards.length / pageSize));

    currentPage = Math.min(currentPage, totalPages);

    const start = (currentPage - 1) * pageSize;
    const visibleCards = new Set(
      sortedCards.slice(start, start + pageSize),
    );

    // Reorder cards to match the selected sorting order.
    sortedCards.forEach((card) => grid.appendChild(card));

    cards.forEach((card) => {
      card.hidden = !visibleCards.has(card);
    });

    if (emptyMessage) {
      emptyMessage.hidden = filteredCards.length > 0;
    }

    if (pageInfo) {
      pageInfo.textContent =
        filteredCards.length === 0
          ? '0 articles'
          : `Page ${currentPage} of ${totalPages}`;
    }

    if (prevButton) {
      prevButton.disabled =
        filteredCards.length === 0 || currentPage <= 1;
    }

    if (nextButton) {
      nextButton.disabled =
        filteredCards.length === 0 || currentPage >= totalPages;
    }
  };

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.category ?? allCategory;

      categoryButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });

      currentPage = 1;
      renderArticles();
    });
  });

  sortSelect?.addEventListener('change', () => {
    currentPage = 1;
    renderArticles();
  });

  pageSizeSelect?.addEventListener('change', () => {
    currentPage = 1;
    renderArticles();
  });

  prevButton?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderArticles();
    }
  });

  nextButton?.addEventListener('click', () => {
    currentPage += 1;
    renderArticles();
  });

  renderArticles();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBlog, { once: true });
} else {
  initBlog();
}
