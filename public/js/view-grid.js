// ─── Grid Renderer (Default View) ─────────────────────────
// Implements the renderer interface: { init, addBadge, destroy }
// Renders the division-grouped employee directory grid.

window.GridRenderer = {
  _container: null,
  _stats: null,
  // The visitor's own badge ID (saved by the editor), marked on its card.
  _ownId: null,

  async init(container, stats) {
    this._container = container;
    this._stats = stats;
    this._ownId = this._readOwnId();

    // Org chart header
    container.innerHTML = `
      <div class="org-header">
        <div class="org-header-top">
          <div class="org-header-text">
            <div class="org-header-title">Help Desk <span class="org-header-accent">LLC.</span></div>
            <div class="org-header-sub"><span class="odometer" id="payrollOdometer">${this._buildOdometerDigits(stats.visible)}</span> on payroll</div>
          </div>
          <div class="dept-filter-bar" id="deptFilterBar"></div>
        </div>
        <button type="button" class="find-own-btn" id="findOwnBadgeBtn" hidden>Find my badge</button>
      </div>
      <div class="active-dept-heading" id="activeDeptHeading"></div>
      <div id="publicBadgeContent" aria-live="polite" aria-relevant="additions"></div>
      <div id="loadMoreArea"></div>
    `;

    // Set initial odometer value
    const odo = document.getElementById('payrollOdometer');
    if (odo) odo.dataset.value = stats.visible;

    // Initialize shared stats (ticker, donut)
    initRendererStats(stats);

    // Department filter tabs — exclude band-exclusive depts
    const filterBar = document.getElementById('deptFilterBar');
    const allBtn = document.createElement('button');
    allBtn.className = 'dept-filter-btn active';
    allBtn.textContent = 'All';
    allBtn.addEventListener('click', () => {
      window.HD.state.publicOrgDept = '';
      window.HD.state.publicOrgPage = 1;
      filterBar.querySelectorAll('.dept-filter-btn').forEach(b => b.classList.remove('active'));
      allBtn.classList.add('active');
      this._updateDeptHeading('', stats);
      this._loadBadges(true);
    });
    filterBar.appendChild(allBtn);

    Object.keys(stats.byDepartment).forEach(dept => {
      if (BAND_DEPTS.has(dept)) return;
      const count = stats.byDepartment[dept];
      // Hide solo custom departments from filter tabs
      const isCustom = !KNOWN_DEPT_THEMES[dept];
      if (isCustom && count < 2) return;
      const btn = document.createElement('button');
      btn.className = 'dept-filter-btn';
      btn.innerHTML = `${esc(dept)} <span class="dept-count">${count}</span>`;
      btn.addEventListener('click', () => {
        window.HD.state.publicOrgDept = dept;
        window.HD.state.publicOrgPage = 1;
        filterBar.querySelectorAll('.dept-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._updateDeptHeading(dept, stats);
        this._loadBadges(true);
      });
      filterBar.appendChild(btn);
    });

    // Mobile: move view dropdown into org header for single-row layout
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const orgHeaderTop = container.querySelector('.org-header-top');
    if (isMobile && orgHeaderTop) {
      const dropdown = document.querySelector('.view-dropdown');
      if (dropdown) {
        // 'app-header', not 'app-nav' — buildViewSwitcher appends it to
        // .app-header. Returning it to .app-nav stranded mobile users:
        // rack.css and reviewboard.css both hide `.app-header > .app-nav`, so
        // the switcher vanished on entering those views, the 1-4 keys aren't
        // available on mobile, and only a page reload got you out.
        dropdown.dataset.originalParent = 'app-header';
        orgHeaderTop.appendChild(dropdown);
      }
    }

    // Mobile: department filter dropdown (replaces pill buttons)
    const orgHeader = container.querySelector('.org-header');
    if (orgHeader) {
      const select = document.createElement('select');
      select.className = 'dept-filter-select';
      select.id = 'deptFilterSelect';
      const allOpt = document.createElement('option');
      allOpt.value = '';
      allOpt.textContent = 'All Departments';
      select.appendChild(allOpt);
      Object.keys(stats.byDepartment).forEach(dept => {
        if (BAND_DEPTS.has(dept)) return;
        const count = stats.byDepartment[dept];
        const isCustom = !KNOWN_DEPT_THEMES[dept];
        if (isCustom && count < 2) return;
        const opt = document.createElement('option');
        opt.value = dept;
        opt.textContent = `${dept} (${count})`;
        select.appendChild(opt);
      });
      select.addEventListener('change', () => {
        const dept = select.value;
        window.HD.state.publicOrgDept = dept;
        window.HD.state.publicOrgPage = 1;
        // Sync pill buttons if visible
        filterBar.querySelectorAll('.dept-filter-btn').forEach(b => b.classList.remove('active'));
        const match = filterBar.querySelector(`.dept-filter-btn${dept ? '' : ':first-child'}`);
        if (!dept && match) match.classList.add('active');
        this._updateDeptHeading(dept, stats);
        this._loadBadges(true);
      });
      orgHeader.appendChild(select);

      // Mobile: stats toggle button
      const statsToggle = document.createElement('button');
      statsToggle.className = 'stats-toggle-btn';
      statsToggle.innerHTML = 'Stats <span class="stats-toggle-caret">&#9662;</span>';
      statsToggle.addEventListener('click', () => {
        const panel = document.querySelector('.stats-panel');
        if (panel) {
          panel.classList.toggle('mobile-expanded');
          statsToggle.classList.toggle('expanded');
        }
      });
      orgHeader.appendChild(statsToggle);
    }

    const findBtn = document.getElementById('findOwnBadgeBtn');
    if (findBtn && this._ownId) {
      findBtn.hidden = false;
      findBtn.addEventListener('click', () => this._findOwnBadge());
    }

    // Load first page
    window.HD.state.publicOrgPage = 1;
    this._updateDeptHeading('', stats);
    await this._loadBadges(true);
  },

  addBadge(badge) {
    const content = document.getElementById('publicBadgeContent');
    if (!content) return null;

    // Dedup: don't add if already in DOM
    if (content.querySelector(`[data-employee-id="${badge.employeeId}"]`)) return null;

    const card = this._createBadgeCard(badge);
    card.setAttribute('data-employee-id', badge.employeeId);
    card.classList.add('sse-new');

    if (!window.HD.state.publicOrgDept) {
      // Division-grouped view: find the right division grid
      const divTheme = getDivisionForDept(badge.department, badge.isBandMember);
      const divInfo = PUBLIC_DIVISIONS.find(d => d.theme === divTheme);
      if (!divInfo) return null;

      // Find existing division section or create one
      let section = content.querySelector(`.division-header.${divInfo.css}`)?.closest('.division-section');
      if (!section) {
        section = this._createDivisionSection(divInfo, []);
        content.appendChild(section);
      }

      const grid = section.querySelector('.badge-grid');
      if (grid) {
        grid.insertBefore(card, grid.firstChild);
      }

      // Update division header count
      const countEl = section.querySelector('.division-header-count');
      if (countEl) {
        const current = parseInt(countEl.textContent) || 0;
        countEl.textContent = `${current + 1} member${current + 1 !== 1 ? 's' : ''}`;
      }
    } else {
      // Single department view: prepend to flat grid
      let grid = content.querySelector('.badge-grid');
      if (!grid) {
        grid = document.createElement('div');
        grid.className = 'badge-grid';
        content.appendChild(grid);
      }
      grid.insertBefore(card, grid.firstChild);
    }

    // Animate odometer count
    const odo = document.getElementById('payrollOdometer');
    if (odo) {
      const current = parseInt(odo.dataset.value || '0');
      this._animateOdometer(odo, current + 1);
    }

    return card;
  },

  updateBadge(badge) {
    const content = document.getElementById('publicBadgeContent');
    if (!content) return;
    const card = content.querySelector(`[data-employee-id="${badge.employeeId}"]`);
    if (!card) return;

    // Update text in place
    const nameEl = card.querySelector('.badge-grid-name');
    const titleEl = card.querySelector('.badge-grid-title');
    if (nameEl) nameEl.textContent = badge.name;
    if (titleEl) titleEl.textContent = badge.title;

    // Cache-bust headshot
    const img = card.querySelector('.badge-grid-avatar');
    if (img) {
      img.src = `/api/badge/${badge.employeeId}/headshot?t=${Date.now()}`;
    }
  },

  destroy() {
    // Return view dropdown to nav if we moved it on mobile
    const dropdown = this._container?.querySelector('.view-dropdown[data-original-parent="app-header"]');
    if (dropdown) {
      const header = document.querySelector('.app-header');
      if (header) header.appendChild(dropdown);
    }
    // Remove content rendered by init — container itself stays
    if (this._container) {
      this._container.innerHTML = '';
    }
    this._container = null;
    this._stats = null;
    this._ownId = null;
  },

  // ─── Private helpers ────────────────────────────────────

  _buildOdometerDigits(num) {
    const digits = String(num).split('');
    return digits.map(d =>
      `<span class="odometer-digit"><span class="odometer-digit-inner" style="transform:translateY(-${d * 1.3}em)">` +
      [0,1,2,3,4,5,6,7,8,9].map(n => `<span>${n}</span>`).join('') +
      `</span></span>`
    ).join('');
  },

  _animateOdometer(el, newValue) {
    const newDigits = String(newValue).split('');
    const oldDigits = String(el.dataset.value || '0').split('');
    el.dataset.value = newValue;

    // If digit count changed (e.g. 9→10), rebuild the HTML
    if (newDigits.length !== oldDigits.length) {
      el.innerHTML = this._buildOdometerDigits(0);
      // Force reflow so the initial position renders before we animate
      el.offsetHeight;
    }

    const digitEls = el.querySelectorAll('.odometer-digit-inner');
    newDigits.forEach((d, i) => {
      const offset = i - (newDigits.length - digitEls.length);
      if (offset >= 0 && digitEls[offset]) {
        digitEls[offset].style.transform = `translateY(-${d * 1.3}em)`;
      }
    });
  },

  _updateDeptHeading(dept, stats) {
    const heading = document.getElementById('activeDeptHeading');
    if (!heading) return;
    if (!dept) {
      heading.innerHTML = '';
      heading.style.display = 'none';
    } else {
      const count = stats.byDepartment[dept] || 0;
      heading.innerHTML = `
        <div class="dept-heading-name">${esc(dept)}</div>
        <div class="dept-heading-count">${count} employee${count !== 1 ? 's' : ''}</div>
      `;
      heading.style.display = '';
    }
  },

  _createSkeletonGrid(count) {
    const grid = document.createElement('div');
    grid.className = 'badge-grid';
    for (let i = 0; i < count; i++) {
      const card = document.createElement('div');
      card.className = 'skeleton-card compact';
      card.innerHTML = `
        <div class="skeleton-photo"></div>
        <div class="skeleton-info">
          <div class="skeleton-line skeleton-line-name"></div>
          <div class="skeleton-line skeleton-line-title"></div>
        </div>
      `;
      grid.appendChild(card);
    }
    return grid;
  },

  async _loadBadges(replace) {
    const content = document.getElementById('publicBadgeContent');
    const loadMoreArea = document.getElementById('loadMoreArea');

    if (replace) {
      content.innerHTML = '';
      const skeleton = this._createSkeletonGrid(10);
      skeleton.id = 'skeletonGrid';
      content.appendChild(skeleton);
    }
    loadMoreArea.innerHTML = '';

    let url = `/api/orgchart?page=${window.HD.state.publicOrgPage}&limit=60`;
    if (window.HD.state.publicOrgDept) url += `&department=${encodeURIComponent(window.HD.state.publicOrgDept)}`;

    let data;
    try {
      const resp = await fetch(url);
      data = await resp.json();
    } catch {
      content.innerHTML = '<div class="no-badges-msg">Failed to load badges.</div>';
      return;
    }

    // Remove skeleton
    const skeleton = document.getElementById('skeletonGrid');
    if (skeleton) skeleton.remove();

    if (data.badges.length === 0 && window.HD.state.publicOrgPage === 1) {
      if (window.HD.state.publicOrgDept) {
        content.innerHTML = '<div class="no-badges-msg">No employees in this department. Try another filter.</div>';
      } else {
        content.innerHTML = '<div class="no-badges-msg">No employees found. The hiring freeze continues.<br><a href="/" style="color:#5B8DEF;margin-top:8px;display:inline-block;">Be the first employee &rarr;</a></div>';
      }
      return;
    }

    // When showing all departments, group by division
    if (!window.HD.state.publicOrgDept) {
      const byDivision = {};
      PUBLIC_DIVISIONS.forEach(d => { byDivision[d.theme] = []; });

      data.badges.forEach(badge => {
        const divTheme = getDivisionForDept(badge.department, badge.isBandMember);
        if (!byDivision[divTheme]) byDivision[divTheme] = [];
        byDivision[divTheme].push(badge);
      });

      PUBLIC_DIVISIONS.forEach(div => {
        const badges = byDivision[div.theme];
        if (!badges || badges.length === 0) return;

        // Custom division: sub-group by department, show headers for 2+ member depts
        if (div.theme === '_custom') {
          const byDept = {};
          badges.forEach(b => {
            if (!byDept[b.department]) byDept[b.department] = [];
            byDept[b.department].push(b);
          });

          // Separate 2+ member groups from solo badges (within this page only)
          const grouped = [];
          const ungrouped = [];
          Object.entries(byDept).forEach(([dept, members]) => {
            if (members.length >= 2) {
              grouped.push({ dept, members });
            } else {
              ungrouped.push(...members);
            }
          });

          if (grouped.length === 0 && ungrouped.length === 0) return;

          // Find-or-create the _custom section (merge across pages instead
          // of stacking duplicate section headers on Load More).
          let section = content.querySelector(`.division-section > .division-header.${div.css}`)?.parentElement;
          if (!section) {
            section = document.createElement('div');
            section.className = 'division-section';

            const header = document.createElement('div');
            header.className = `division-header ${div.css}`;
            header.innerHTML = `
              <div class="division-header-name">${esc(div.name)}</div>
              <div class="division-header-count">0 members</div>
            `;
            section.appendChild(header);

            const connector = document.createElement('div');
            connector.className = 'division-connector';
            section.appendChild(connector);
            content.appendChild(section);
          }

          // Merge 2+ member departments into existing sub-headers or create new.
          // New sub-headers insert BEFORE any existing flat grid so sub-grouped
          // depts always render above the ungrouped tail.
          const flatGrid = section.querySelector('.badge-grid.custom-flat-grid');
          grouped.forEach(({ dept, members }) => {
            const existingSub = Array.from(section.querySelectorAll('.custom-dept-subheader'))
              .find(el => el.dataset.dept === dept);
            if (existingSub) {
              const grid = existingSub.nextElementSibling;
              if (grid && grid.classList.contains('badge-grid')) {
                members.forEach(b => grid.appendChild(this._createBadgeCard(b)));
                const total = grid.querySelectorAll('.badge-grid-card').length;
                existingSub.innerHTML = `${esc(dept)} <span class="custom-dept-count">${total}</span>`;
              }
            } else {
              const subHeader = document.createElement('div');
              subHeader.className = 'custom-dept-subheader';
              subHeader.dataset.dept = dept;
              subHeader.innerHTML = `${esc(dept)} <span class="custom-dept-count">${members.length}</span>`;

              const grid = document.createElement('div');
              grid.className = 'badge-grid';
              members.forEach(b => grid.appendChild(this._createBadgeCard(b)));

              if (flatGrid) {
                section.insertBefore(subHeader, flatGrid);
                section.insertBefore(grid, flatGrid);
              } else {
                section.appendChild(subHeader);
                section.appendChild(grid);
              }
            }
          });

          // Merge solo badges into existing flat grid or create one
          if (ungrouped.length > 0) {
            let fg = flatGrid;
            if (!fg) {
              fg = document.createElement('div');
              fg.className = 'badge-grid custom-flat-grid';
              section.appendChild(fg);
            }
            ungrouped.forEach(b => fg.appendChild(this._createBadgeCard(b)));
          }

          // Update division header total count from actual DOM cards
          const totalCount = section.querySelectorAll('.badge-grid-card').length;
          const countEl = section.querySelector('.division-header-count');
          if (countEl) {
            countEl.textContent = `${totalCount} member${totalCount !== 1 ? 's' : ''}`;
          }
        } else {
          // Regular division: find-or-create section, append to existing grid
          let section = content.querySelector(`.division-section > .division-header.${div.css}`)?.parentElement;
          if (!section) {
            section = this._createDivisionSection(div, badges);
            content.appendChild(section);
          } else {
            const grid = section.querySelector('.badge-grid');
            if (grid) {
              badges.forEach(b => grid.appendChild(this._createBadgeCard(b)));
              // Update division header count from DOM
              const totalCount = section.querySelectorAll('.badge-grid-card').length;
              const countEl = section.querySelector('.division-header-count');
              if (countEl) {
                countEl.textContent = `${totalCount} member${totalCount !== 1 ? 's' : ''}`;
              }
            }
          }
        }
      });
    } else {
      // Single department — flat grid
      let grid = content.querySelector('.badge-grid');
      if (!grid || replace) {
        grid = document.createElement('div');
        grid.className = 'badge-grid';
        content.appendChild(grid);
      }
      data.badges.forEach(badge => grid.appendChild(this._createBadgeCard(badge)));
    }

    // Load more button
    if (window.HD.state.publicOrgPage < data.pages) {
      const btn = document.createElement('button');
      btn.className = 'load-more-btn';
      btn.textContent = 'Load More Employees';
      btn.addEventListener('click', () => {
        window.HD.state.publicOrgPage++;
        this._loadBadges(false);
      });
      loadMoreArea.appendChild(btn);
    }
  },

  _createDivisionSection(div, badges) {
    const section = document.createElement('div');
    section.className = 'division-section';

    const header = document.createElement('div');
    header.className = `division-header ${div.css}`;
    header.innerHTML = `
      <div class="division-header-name">${esc(div.name)}</div>
      <div class="division-header-count">${badges.length} member${badges.length !== 1 ? 's' : ''}</div>
    `;
    section.appendChild(header);

    const connector = document.createElement('div');
    connector.className = 'division-connector';
    section.appendChild(connector);

    const grid = document.createElement('div');
    grid.className = 'badge-grid';
    badges.forEach(badge => grid.appendChild(this._createBadgeCard(badge)));
    section.appendChild(grid);

    return section;
  },

  /** The employee ID the editor saved in this browser, or null. */
  _readOwnId() {
    try {
      const id = JSON.parse(localStorage.getItem('hd-badge') || '{}').employeeId;
      return typeof id === 'string' ? id : null;
    } catch {
      return null;
    }
  },

  /**
   * Brings the visitor's own card on screen and flashes it. When the card is
   * not on the loaded page (another filter, a later page), opens the badge
   * itself instead; says so when the badge is no longer on the chart.
   */
  async _findOwnBadge() {
    const id = this._ownId;
    if (!id) return;
    const card = document.querySelector(`#publicBadgeContent .badge-grid-card[data-employee-id="${CSS.escape(id)}"]`);
    if (card) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
      card.classList.remove('own-badge-found');
      void card.offsetWidth; // restart the flash if it is already playing
      card.classList.add('own-badge-found');
      return;
    }
    try {
      const resp = await fetch(`/api/badge/${encodeURIComponent(id)}`);
      const data = resp.ok ? await resp.json() : null;
      if (!data || typeof data.employeeId !== 'string') throw new Error('not on the chart');
      showBadgeDetail(data.employeeId, typeof data.name === 'string' ? data.name : '');
    } catch {
      showToast('Your badge is not on the org chart. Make a new one on the badge page.', 'error');
    }
  },

  _createBadgeCard(badge) {
    const card = document.createElement('div');
    const isOwn = badge.employeeId === this._ownId;
    card.className = 'badge-grid-card compact' + (badge.isBandMember ? ' band-member' : '') + (isOwn ? ' own-badge' : '');
    card.setAttribute('data-employee-id', badge.employeeId);
    const initials = (badge.name || '?').charAt(0).toUpperCase();
    card.innerHTML = `
      <div class="badge-grid-photo">
        <img class="badge-grid-avatar" src="/api/badge/${esc(badge.employeeId)}/headshot" alt="${esc(badge.name)}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="badge-grid-fallback" style="display:none">${esc(initials)}</div>
        ${isOwn ? '<span class="own-badge-tag">You</span>' : ''}
      </div>
      <div class="badge-grid-info">
        <div class="badge-grid-name">${esc(badge.name)}</div>
        <div class="badge-grid-title">${esc(badge.title)}</div>
      </div>
    `;
    card.addEventListener('click', () => showBadgeDetail(badge.employeeId, badge.name));
    return card;
  },
};
