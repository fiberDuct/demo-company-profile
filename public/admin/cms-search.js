(() => {
  let searchIndex = null;
  let isLoading = false;
  let activeFilter = 'all';

  // Inject UI once DOM is ready
  const initUI = () => {
    // 1. Create Floating Trigger Button
    const trigger = document.createElement('button');
    trigger.className = 'cms-search-trigger';
    trigger.setAttribute('type', 'button');
    trigger.setAttribute('title', 'Quick Find Text in CMS (Ctrl+K)');
    trigger.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span>Find Text</span>
      <span class="cms-search-kbd">Ctrl K</span>
    `;
    document.body.appendChild(trigger);

    // 2. Create Modal Backdrop & Dialog
    const backdrop = document.createElement('div');
    backdrop.className = 'cms-search-backdrop';
    backdrop.innerHTML = `
      <div class="cms-search-modal" role="dialog" aria-modal="true" aria-label="CMS Content Search">
        <div class="cms-search-header">
          <span class="cms-search-icon">🔍</span>
          <input 
            type="text" 
            class="cms-search-input" 
            placeholder="Type any word or phrase to find where to change it... (e.g. 'Request a Quote')" 
            autocomplete="off" 
            spellcheck="false"
          />
          <button class="cms-search-close-btn" type="button" title="Close (Esc)">ESC</button>
        </div>
        <div class="cms-search-filters">
          <button type="button" class="cms-search-tab is-active" data-filter="all">All Content</button>
          <button type="button" class="cms-search-tab" data-filter="settings_en">English (EN)</button>
          <button type="button" class="cms-search-tab" data-filter="settings_id">Indonesian (ID)</button>
          <button type="button" class="cms-search-tab" data-filter="settings_ko">Korean (KO)</button>
          <button type="button" class="cms-search-tab" data-filter="blog_posts">Blog Articles</button>
        </div>
        <div class="cms-search-body">
          <div class="cms-search-empty">Type at least 2 characters to search across all pages and fields.</div>
        </div>
        <div class="cms-search-footer">
          <span class="cms-search-count">Ready to search</span>
          <span>Tip: Click any result to jump directly into Decap-CMS editor</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = backdrop.querySelector('.cms-search-input');
    const body = backdrop.querySelector('.cms-search-body');
    const countEl = backdrop.querySelector('.cms-search-count');
    const closeBtn = backdrop.querySelector('.cms-search-close-btn');
    const tabs = backdrop.querySelectorAll('.cms-search-tab');

    // Load Search Index
    const loadIndex = async () => {
      if (searchIndex || isLoading) return;
      isLoading = true;
      countEl.textContent = 'Loading search index...';
      try {
        const res = await fetch('/admin/content-index.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        searchIndex = await res.json();
        countEl.textContent = `${searchIndex.length.toLocaleString()} items indexed`;
      } catch (err) {
        console.error('Failed to load CMS content search index:', err);
        countEl.textContent = 'Failed to load index';
        body.innerHTML = `<div class="cms-search-empty" style="color: #ef4444;">Could not load search index. Please ensure /admin/content-index.json exists.</div>`;
      } finally {
        isLoading = false;
      }
    };

    const openModal = () => {
      backdrop.classList.add('is-open');
      loadIndex();
      setTimeout(() => input.focus(), 60);
    };

    const closeModal = () => {
      backdrop.classList.remove('is-open');
    };

    trigger.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    // Keyboard Shortcuts (Ctrl+K, Cmd+K, Esc, '/')
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('is-open')) {
          closeModal();
        } else {
          openModal();
        }
      } else if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeModal();
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        openModal();
      }
    });

    // Tab Filters
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        activeFilter = tab.getAttribute('data-filter') || 'all';
        performSearch();
      });
    });

    // Helper: Escape HTML
    const escapeHTML = (str) =>
      str.replace(/[&<>'"]/g, (tag) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag));

    // Helper: Highlight matching substring
    const highlight = (text, query) => {
      if (!query) return escapeHTML(text);
      const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escapedQuery})`, 'gi');
      return escapeHTML(text).replace(regex, '<mark>$1</mark>');
    };

    // Perform Search
    let debounceTimer = null;
    const performSearch = () => {
      const query = input.value.trim().toLowerCase();
      if (!searchIndex) {
        if (!isLoading) loadIndex();
        return;
      }

      if (query.length < 2) {
        body.innerHTML = `<div class="cms-search-empty">Type at least 2 characters to search across all pages and fields.</div>`;
        countEl.textContent = `${searchIndex.length.toLocaleString()} items indexed`;
        return;
      }

      let filtered = searchIndex;
      if (activeFilter !== 'all') {
        filtered = filtered.filter((item) => item.collection === activeFilter);
      }

      const matches = [];
      for (let i = 0; i < filtered.length; i++) {
        const item = filtered[i];
        const valMatch = item.value && item.value.toLowerCase().includes(query);
        const pathMatch = item.path && item.path.toLowerCase().includes(query);
        const fileMatch = item.fileLabel && item.fileLabel.toLowerCase().includes(query);

        if (valMatch || pathMatch || fileMatch) {
          matches.push(item);
          if (matches.length >= 60) break; // Limit to 60 matches for high performance
        }
      }

      countEl.textContent = `Found ${matches.length}${matches.length >= 60 ? '+' : ''} matches`;

      if (matches.length === 0) {
        body.innerHTML = `
          <div class="cms-search-empty">
            No text matches found for "<strong>${escapeHTML(input.value)}</strong>" in ${
              activeFilter === 'all' ? 'any collection' : activeFilter
            }.
          </div>
        `;
        return;
      }

      // Render search items
      const html = matches
        .map((item, idx) => {
          let badgeClass = 'cms-badge-en';
          let badgeLabel = 'EN';
          if (item.collection === 'settings_id') {
            badgeClass = 'cms-badge-id';
            badgeLabel = 'ID';
          } else if (item.collection === 'settings_ko') {
            badgeClass = 'cms-badge-ko';
            badgeLabel = 'KO';
          } else if (item.collection === 'blog_posts') {
            badgeClass = 'cms-badge-blog';
            badgeLabel = 'BLOG';
          }

          // Snippet truncation
          let snippet = item.value;
          const lowerSnippet = snippet.toLowerCase();
          const matchIdx = lowerSnippet.indexOf(query);
          if (snippet.length > 220 && matchIdx !== -1) {
            const start = Math.max(0, matchIdx - 40);
            const end = Math.min(snippet.length, matchIdx + query.length + 100);
            snippet = (start > 0 ? '...' : '') + snippet.slice(start, end) + (end < snippet.length ? '...' : '');
          }

          return `
            <a class="cms-search-item" href="${item.url}" data-index="${idx}" data-url="${item.url}" data-title="${escapeHTML(item.fileLabel)}" data-path="${escapeHTML(item.path)}">
              <div class="cms-search-item-meta">
                <span class="cms-badge ${badgeClass}">${badgeLabel}</span>
                <span class="cms-search-breadcrumb">${escapeHTML(item.collectionLabel)} &rsaquo; <strong>${escapeHTML(item.fileLabel)}</strong></span>
                <span class="cms-search-field-key">${escapeHTML(item.path)}</span>
              </div>
              <div class="cms-search-item-content">
                ${highlight(snippet, query)}
              </div>
              <span class="cms-search-item-action">Jump to Editor &rarr;</span>
            </a>
          `;
        })
        .join('');

      body.innerHTML = html;

      // Handle item click
      const itemEls = body.querySelectorAll('.cms-search-item');
      itemEls.forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          const targetUrl = el.getAttribute('data-url') || el.getAttribute('href');
          const fileTitle = el.getAttribute('data-title');
          const fieldPath = el.getAttribute('data-path');

          closeModal();

          if (targetUrl) {
            // Normalize hash strictly to '#/collections/...'
            const cleanRoute = targetUrl.replace(/^[\/#]+/, '');
            const targetHash = `#/${cleanRoute}`;

            if (window.location.hash !== targetHash) {
              window.location.hash = targetHash;
            }

            // Force dispatch of hashchange so Decap-CMS router catches it
            try {
              window.dispatchEvent(new HashChangeEvent('hashchange'));
            } catch (_) {
              const event = document.createEvent('HTMLEvents');
              event.initEvent('hashchange', true, true);
              window.dispatchEvent(event);
            }

            showJumpBanner(fileTitle, fieldPath);
            highlightFieldInEditor(fieldPath);
          }
        });
      });
    };

    // Auto-scroll & pulse outline on the target field inside Decap CMS editor
    const highlightFieldInEditor = (fieldPath) => {
      if (!fieldPath) return;
      const segments = fieldPath.split('>').map((s) => s.trim().replace(/\s*\[\d+\]$/, ''));
      const targetKey = segments[segments.length - 1];
      if (!targetKey) return;

      let attempts = 0;
      const poll = setInterval(() => {
        attempts++;

        // 1. Check inputs/textareas with name or id matching targetKey
        const inputs = document.querySelectorAll('input, textarea, select, [data-field-name]');
        let targetEl = null;

        for (const input of inputs) {
          const name = (input.getAttribute('name') || input.getAttribute('id') || input.getAttribute('data-field-name') || '').toLowerCase();
          if (name.includes(targetKey.toLowerCase())) {
            targetEl = input.closest('div') || input;
            break;
          }
        }

        // 2. Fallback: check label tags or control headers
        if (!targetEl) {
          const labels = document.querySelectorAll('label, h3, h4, span');
          for (const lbl of labels) {
            if (lbl.textContent.trim().toLowerCase().includes(targetKey.toLowerCase())) {
              targetEl = lbl.closest('div') || lbl;
              break;
            }
          }
        }

        if (targetEl) {
          clearInterval(poll);
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const origOutline = targetEl.style.outline;
          const origShadow = targetEl.style.boxShadow;
          targetEl.style.outline = '3px solid #014bb4';
          targetEl.style.boxShadow = '0 0 0 6px rgba(1, 75, 180, 0.25)';
          targetEl.style.transition = 'all 200ms ease';

          setTimeout(() => {
            targetEl.style.outline = origOutline;
            targetEl.style.boxShadow = origShadow;
          }, 3500);
        } else if (attempts > 20) {
          clearInterval(poll);
        }
      }, 250);
    };

    // Show floating guidance banner after navigating
    const showJumpBanner = (fileTitle, fieldPath) => {
      const existing = document.querySelector('.cms-jump-banner');
      if (existing) existing.remove();

      const banner = document.createElement('div');
      banner.className = 'cms-jump-banner';
      banner.innerHTML = `
        <span>📌 Navigated to <strong>${escapeHTML(fileTitle)}</strong>. Locate field: <strong>${escapeHTML(fieldPath)}</strong></span>
        <button class="cms-jump-dismiss" type="button">Dismiss</button>
      `;
      document.body.appendChild(banner);

      banner.querySelector('.cms-jump-dismiss').addEventListener('click', () => banner.remove());
      setTimeout(() => {
        if (banner.parentElement) banner.remove();
      }, 9000);
    };

    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(performSearch, 120);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
