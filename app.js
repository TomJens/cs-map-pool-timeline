(() => {
  const DATA = window.CS_MAP_DATA;
  if (!DATA) return;

  const {
    TIMELINE_START,
    TIMELINE_END,
    AXIS_END,
    FIRST_MAJOR_DATE,
    ACTIVE_DUTY_START,
    CS2_RELEASE_DATE,
    STATUS_META,
    MAPS,
    CHANGES,
    MAJORS
  } = DATA;

  const DAY_MS = 86400000;
  const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const TIMEFRAMES = {
    'last-year': { start: '2026-01-01', end: '2026-12-31', autoFit: true },
    cs2: { start: '2023-09-01', end: '2026-12-31', autoFit: false },
    csgo: { start: '2013-01-01', end: '2023-10-01', autoFit: false },
    all: { start: TIMELINE_START, end: AXIS_END, autoFit: false }
  };

  const DENSITY_PX_PER_MONTH = {
    compact: 18,
    standard: 38,
    wide: 64
  };

  const PAD_LEFT = 32;
  const PAD_RIGHT = 28;

  // ---------- 日期工具（统一 UTC，避免跨时区偏移一天） ----------
  function parseDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function toIso(ms) {
    const dt = new Date(ms);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function diffDays(startIso, endIso) {
    return Math.max(0, Math.round((parseDate(endIso) - parseDate(startIso)) / DAY_MS));
  }

  function formatDot(iso) {
    return iso.replace(/-/g, '.');
  }

  function formatCN(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return `${y} 年 ${m} 月 ${d} 日`;
  }

  function formatYM(ms) {
    const dt = new Date(ms);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    return `${y}.${m}`;
  }

  function formatDuration(days) {
    const years = Math.floor(days / 365);
    const months = Math.floor((days % 365) / 30);
    if (years > 0 && months > 0) return `${years} 年 ${months} 个月 · ${days.toLocaleString()} 天`;
    if (years > 0) return `${years} 年 · ${days.toLocaleString()} 天`;
    if (months > 0) return `${months} 个月 · ${days.toLocaleString()} 天`;
    return `${days} 天`;
  }

  function formatShortDuration(days) {
    const years = (days / 365.25).toFixed(1);
    return `${days.toLocaleString()} 天（约 ${years} 年）`;
  }

  // ---------- 地图统计预计算 ----------
  const mapById = Object.fromEntries(MAPS.map((m) => [m.id, m]));
  const changeByDate = Object.fromEntries(CHANGES.map((c) => [c.date, c]));

  function getLatestChangeAt(isoDate) {
    const ms = parseDate(isoDate);
    let matched = CHANGES[0];
    for (const c of CHANGES) {
      if (parseDate(c.date) <= ms) matched = c;
    }
    return matched;
  }

  function getStatusAtDate(map, isoDate) {
    const t = parseDate(isoDate);
    for (const seg of map.segments) {
      const s = parseDate(seg.start);
      const e = parseDate(seg.end);
      // 区间左闭右开，最后一天闭合到 TIMELINE_END
      if (t >= s && (t < e || (seg.end === TIMELINE_END && t <= e))) {
        return { status: seg.status, segment: seg };
      }
    }
    return { status: 'absent', segment: null };
  }

  function computeMapStats(map) {
    let activeDays = 0;
    let longestActive = 0;
    let activeStints = 0;

    for (const seg of map.segments) {
      if (seg.status === 'active') {
        const d = diffDays(seg.start, seg.end);
        activeDays += d;
        activeStints += 1;
        if (d > longestActive) longestActive = d;
      }
    }

    const majorsPlayed = MAJORS.filter((mj) => getStatusAtDate(map, mj.date).status === 'active');

    return {
      activeDays,
      longestActive,
      activeStints,
      majorsCount: majorsPlayed.length,
      majorsPlayed
    };
  }

  const mapStats = Object.fromEntries(MAPS.map((m) => [m.id, computeMapStats(m)]));

  // ---------- 全局状态 ----------
  const state = {
    range: 'all',
    density: 'standard',
    sort: 'active-first',
    showChanges: true,
    showMajors: false,
    selectedMapId: 'mirage',
    selectedChangeId: null,
    snapshotDate: TIMELINE_END,
    activeTab: 'changes',
    eraFilter: 'all',
    changeOrder: 'desc',
    // 布局缓存
    viewStartMs: parseDate(TIMELINE_START),
    viewEndMs: parseDate(AXIS_END),
    trackWidth: 0,
    pxPerMonth: DENSITY_PX_PER_MONTH.standard
  };

  let flashTimer = null;

  // ---------- DOM 引用 ----------
  const els = {
    tfBtns: Array.from(document.querySelectorAll('.tf-btn')),
    sortSelect: document.getElementById('sortSelect'),
    densityGroup: document.getElementById('densityGroup'),
    densityBtns: Array.from(document.querySelectorAll('.density-btn')),
    toggleChanges: document.getElementById('toggleChanges'),
    toggleMajors: document.getElementById('toggleMajors'),
    viewport: document.getElementById('timelineViewport'),
    scrollHint: document.getElementById('scrollHint'),
    axisHeader: document.getElementById('axisHeader'),
    mapNamesCol: document.getElementById('mapNamesCol'),
    tracksCanvas: document.getElementById('tracksCanvas'),
    yearJumps: document.getElementById('yearJumps'),
    viewportRange: document.getElementById('viewportRange'),
    scrollLeftBtn: document.getElementById('scrollLeftBtn'),
    scrollRightBtn: document.getElementById('scrollRightBtn'),
    stripEraBadge: document.getElementById('stripEraBadge'),
    stripDate: document.getElementById('stripDate'),
    stripMaps: document.getElementById('stripMaps'),
    stripNewsLink: document.getElementById('stripNewsLink'),
    openSnapshotBtn: document.getElementById('openSnapshotBtn'),
    detailTabs: Array.from(document.querySelectorAll('.detail-tab')),
    tabPanels: {
      changes: document.getElementById('panel-changes'),
      profile: document.getElementById('panel-profile'),
      snapshot: document.getElementById('panel-snapshot')
    },
    changesCount: document.getElementById('changesCount'),
    eraFilterBtns: Array.from(document.querySelectorAll('#eraFilterGroup .pill-btn')),
    changeOrderBtn: document.getElementById('changeOrderBtn'),
    changesList: document.getElementById('changesList'),
    mapDossier: document.getElementById('mapDossier'),
    tenureRanking: document.getElementById('tenureRanking'),
    snapshotBigDate: document.getElementById('snapshotBigDate'),
    snapshotEraDesc: document.getElementById('snapshotEraDesc'),
    snapshotQuickEvents: document.getElementById('snapshotQuickEvents'),
    snapshotSlider: document.getElementById('snapshotSlider'),
    snapshotBody: document.getElementById('snapshotBody'),
    tooltip: document.getElementById('tooltip')
  };

  // ---------- 坐标换算 ----------
  function msToX(ms) {
    const span = state.viewEndMs - state.viewStartMs;
    const usable = state.trackWidth - PAD_LEFT - PAD_RIGHT;
    return PAD_LEFT + ((ms - state.viewStartMs) / span) * usable;
  }

  function xToMs(x) {
    const usable = state.trackWidth - PAD_LEFT - PAD_RIGHT;
    const ratio = Math.min(1, Math.max(0, (x - PAD_LEFT) / usable));
    return state.viewStartMs + ratio * (state.viewEndMs - state.viewStartMs);
  }

  function getSortedMaps() {
    const list = [...MAPS];
    if (state.sort === 'active-first') {
      list.sort((a, b) => {
        if (a.currentlyActive !== b.currentlyActive) return a.currentlyActive ? -1 : 1;
        return mapStats[b.id].activeDays - mapStats[a.id].activeDays;
      });
    } else if (state.sort === 'tenure') {
      list.sort((a, b) => mapStats[b.id].activeDays - mapStats[a.id].activeDays);
    } else if (state.sort === 'debut') {
      list.sort((a, b) => {
        const diff = parseDate(a.debutActive) - parseDate(b.debutActive);
        return diff !== 0 ? diff : mapStats[b.id].activeDays - mapStats[a.id].activeDays;
      });
    } else if (state.sort === 'alpha') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }

  // ---------- 悬浮提示 ----------
  function showTooltip(html, clientX, clientY) {
    const tt = els.tooltip;
    tt.innerHTML = html;
    tt.classList.add('is-visible');
    tt.setAttribute('aria-hidden', 'false');
    positionTooltip(clientX, clientY);
  }

  function positionTooltip(clientX, clientY) {
    const tt = els.tooltip;
    if (!tt.classList.contains('is-visible')) return;
    const pad = 14;
    const rect = tt.getBoundingClientRect();
    let left = clientX + pad;
    let top = clientY + pad;

    if (left + rect.width > window.innerWidth - 10) {
      left = clientX - rect.width - pad;
    }
    if (top + rect.height > window.innerHeight - 10) {
      top = clientY - rect.height - pad;
    }
    left = Math.max(8, left);
    top = Math.max(8, top);

    tt.style.left = `${left}px`;
    tt.style.top = `${top}px`;
  }

  function hideTooltip() {
    els.tooltip.classList.remove('is-visible');
    els.tooltip.setAttribute('aria-hidden', 'true');
  }

  // ---------- 主时间线渲染 ----------
  function renderTimeline(preserveScrollDateMs = null) {
    const cfg = TIMEFRAMES[state.range];
    state.viewStartMs = parseDate(cfg.start);
    state.viewEndMs = parseDate(cfg.end);

    const totalMonths = (state.viewEndMs - state.viewStartMs) / (30.4375 * DAY_MS);
    const stickyW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sticky-w'), 10) || 204;
    const availW = Math.max(660, els.viewport.clientWidth - stickyW);

    if (cfg.autoFit) {
      state.trackWidth = Math.max(availW, 820);
      state.pxPerMonth = (state.trackWidth - PAD_LEFT - PAD_RIGHT) / totalMonths;
      els.densityGroup.classList.add('is-disabled');
      els.scrollHint.textContent = '2026 全年总览';
    } else {
      const pxPerMo = DENSITY_PX_PER_MONTH[state.density];
      state.pxPerMonth = pxPerMo;
      state.trackWidth = Math.max(availW, Math.round(totalMonths * pxPerMo + PAD_LEFT + PAD_RIGHT));
      els.densityGroup.classList.remove('is-disabled');
      els.scrollHint.textContent = state.trackWidth > availW + 10 ? '可拖拽横滑' : '完整视野';
    }

    els.axisHeader.style.width = `${state.trackWidth}px`;
    els.tracksCanvas.style.width = `${state.trackWidth}px`;

    // 1. 生成年份/月份刻度
    const startDt = new Date(state.viewStartMs);
    const endDt = new Date(state.viewEndMs);
    const startYear = startDt.getUTCFullYear();
    const endYear = endDt.getUTCFullYear();

    const showEveryMonth = state.pxPerMonth >= 28;
    const axisFrag = document.createDocumentFragment();
    const gridFrag = document.createDocumentFragment();

    for (let y = startYear; y <= endYear; y++) {
      for (let m = 0; m < 12; m++) {
        const tickMs = Date.UTC(y, m, 1);
        if (tickMs < state.viewStartMs - DAY_MS || tickMs > state.viewEndMs + DAY_MS) continue;
        const x = msToX(tickMs);

        if (m === 0) {
          const pill = document.createElement('span');
          pill.className = 'year-pill';
          pill.style.left = `${x}px`;
          pill.textContent = String(y);
          axisFrag.appendChild(pill);

          const line = document.createElement('div');
          line.className = 'grid-line-year';
          line.style.left = `${x}px`;
          gridFrag.appendChild(line);
        } else if (showEveryMonth || m === 3 || m === 6 || m === 9) {
          const label = document.createElement('span');
          label.className = 'month-tick-label';
          label.style.left = `${x}px`;
          label.textContent = MONTHS_EN[m];
          axisFrag.appendChild(label);

          const line = document.createElement('div');
          line.className = 'grid-line-month';
          line.style.left = `${x}px`;
          gridFrag.appendChild(line);
        }
      }
    }

    // 关键时代分界线：2014.07 确立七图服役池 & 2023.09 CS2 正式上线
    const eraMarkers = [
      { date: ACTIVE_DUTY_START, cls: 'era-ad', tagCls: 'era-tag-ad', text: '7图服役池' },
      { date: CS2_RELEASE_DATE, cls: 'era-cs2', tagCls: 'era-tag-cs2', text: 'CS2 上线' }
    ];

    for (const em of eraMarkers) {
      const emMs = parseDate(em.date);
      if (emMs >= state.viewStartMs && emMs <= state.viewEndMs) {
        const x = msToX(emMs);
        const tag = document.createElement('span');
        tag.className = `era-tag ${em.tagCls}`;
        tag.style.left = `${x}px`;
        tag.textContent = em.text;
        axisFrag.appendChild(tag);

        const line = document.createElement('div');
        line.className = `grid-line-era ${em.cls}`;
        line.style.left = `${x}px`;
        gridFrag.appendChild(line);
      }
    }

    // 当前快照日期竖线
    const snapLine = document.createElement('div');
    snapLine.className = 'grid-line-snapshot';
    snapLine.id = 'snapshotMarkerLine';
    gridFrag.appendChild(snapLine);

    els.axisHeader.innerHTML = '';
    els.axisHeader.appendChild(axisFrag);

    // 2. 渲染左侧地图名与右侧条形轨道
    const sortedMaps = getSortedMaps();
    const namesFrag = document.createDocumentFragment();
    const tracksFrag = document.createDocumentFragment();

    const gridLayer = document.createElement('div');
    gridLayer.className = 'grid-layer';
    gridLayer.appendChild(gridFrag);
    tracksFrag.appendChild(gridLayer);

    // 悬浮十字线
    const crosshair = document.createElement('div');
    crosshair.className = 'hover-crosshair';
    crosshair.id = 'hoverCrosshair';
    crosshair.innerHTML = '<span class="hover-date-chip" id="hoverDateChip"></span>';
    tracksFrag.appendChild(crosshair);

    for (const map of sortedMaps) {
      // 左侧行
      const nameRow = document.createElement('div');
      nameRow.className = 'map-label-row';
      if (map.id === state.selectedMapId) nameRow.classList.add('is-selected');
      nameRow.dataset.mapId = map.id;
      nameRow.innerHTML = `
        <span class="map-badge" aria-hidden="true">${map.iconSvg}</span>
        <span class="map-name-wrap">
          <span class="map-name-en">${map.name}</span>
          <span class="map-name-cn">${map.cnName}</span>
        </span>
      `;
      nameRow.addEventListener('mouseenter', () => setRowHover(map.id, true));
      nameRow.addEventListener('mouseleave', () => setRowHover(map.id, false));
      nameRow.addEventListener('click', () => {
        selectMap(map.id, true);
      });
      namesFrag.appendChild(nameRow);

      // 右侧轨道行
      const trackRow = document.createElement('div');
      trackRow.className = 'map-track-row';
      if (map.id === state.selectedMapId) trackRow.classList.add('is-selected');
      trackRow.dataset.mapId = map.id;
      trackRow.addEventListener('mouseenter', () => setRowHover(map.id, true));
      trackRow.addEventListener('mouseleave', () => setRowHover(map.id, false));

      // 筛选当前视窗内可见的段
      const visibleSegs = [];
      for (const seg of map.segments) {
        const sMs = parseDate(seg.start);
        const eMs = parseDate(seg.end);
        if (eMs < state.viewStartMs || sMs > state.viewEndMs) continue;
        visibleSegs.push({
          seg,
          clampedStart: Math.max(sMs, state.viewStartMs),
          clampedEnd: Math.min(eMs, state.viewEndMs)
        });
      }

      visibleSegs.forEach((item, idx) => {
        const prev = visibleSegs[idx - 1];
        const next = visibleSegs[idx + 1];
        const touchesPrev = prev && Math.abs(parseDate(item.seg.start) - parseDate(prev.seg.end)) <= DAY_MS;
        const touchesNext = next && Math.abs(parseDate(next.seg.start) - parseDate(item.seg.end)) <= DAY_MS;

        let x1 = msToX(item.clampedStart);
        let x2 = msToX(item.clampedEnd);
        if (touchesPrev) x1 += 1.4;
        if (touchesNext) x2 -= 1.4;
        const width = Math.max(4, x2 - x1);

        const bar = document.createElement('div');
        bar.className = `seg-bar status-${item.seg.status}`;
        bar.style.left = `${x1}px`;
        bar.style.width = `${width}px`;

        bar.addEventListener('mouseenter', (ev) => {
          const days = diffDays(item.seg.start, item.seg.end);
          const endText = item.seg.end === TIMELINE_END ? '至今' : formatDot(item.seg.end);
          const meta = STATUS_META[item.seg.status];
          showTooltip(
            `
              <div class="tt-head">
                <span class="tt-title">${map.name} · ${map.cnName}</span>
                <span class="tt-pill status-${item.seg.status}">${meta.short}</span>
              </div>
              <div class="tt-meta">${formatDot(item.seg.start)} – ${endText}（${formatDuration(days)}）</div>
              <div class="tt-note">${item.seg.note}</div>
            `,
            ev.clientX,
            ev.clientY
          );
        });
        bar.addEventListener('mousemove', (ev) => positionTooltip(ev.clientX, ev.clientY));
        bar.addEventListener('mouseleave', hideTooltip);
        bar.addEventListener('click', (ev) => {
          ev.stopPropagation();
          selectMap(map.id, false);
        });

        trackRow.appendChild(bar);
      });

      tracksFrag.appendChild(trackRow);
    }

    // 3. 可选附加轨道：换图节点
    if (state.showChanges) {
      const extraLabel = document.createElement('div');
      extraLabel.className = 'map-extra-label';
      extraLabel.textContent = '换图节点';
      namesFrag.appendChild(extraLabel);

      const changeTrack = document.createElement('div');
      changeTrack.className = 'extra-track-row';

      for (const chg of CHANGES) {
        const cMs = parseDate(chg.date);
        if (cMs < state.viewStartMs || cMs > state.viewEndMs) continue;
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = `change-pin${chg.type === 'milestone' ? ' is-milestone' : ''}${state.selectedChangeId === chg.id ? ' is-active' : ''}`;
        pin.style.left = `${msToX(cMs)}px`;
        pin.setAttribute('aria-label', `${chg.date} ${chg.title}`);

        pin.addEventListener('mouseenter', (ev) => {
          const inText = chg.added.map((id) => `+${mapById[id].name}`).join(' ');
          const outText = chg.removed.map((id) => `-${mapById[id].name}`).join(' ');
          const swapSummary = [inText, outText].filter(Boolean).join('  /  ') || '7 图池原样迁移';
          const hltvLine = chg.hltvUrl
            ? `<div class="tt-hltv">HLTV 原文：${chg.hltvTitle}（点此节点后可直达）</div>`
            : '';
          showTooltip(
            `
              <div class="tt-head">
                <span class="tt-title">${chg.title}</span>
                <span class="tt-pill status-active">${chg.era}</span>
              </div>
              <div class="tt-meta">${formatDot(chg.date)} · ${swapSummary}</div>
              <div class="tt-note">${chg.note}</div>
              ${hltvLine}
            `,
            ev.clientX,
            ev.clientY
          );
        });
        pin.addEventListener('mousemove', (ev) => positionTooltip(ev.clientX, ev.clientY));
        pin.addEventListener('mouseleave', hideTooltip);
        pin.addEventListener('click', (ev) => {
          ev.stopPropagation();
          focusChange(chg.id, false);
        });
        changeTrack.appendChild(pin);
      }

      tracksFrag.appendChild(changeTrack);
    }

    // 4. 可选附加轨道：25 届 Major 标记
    if (state.showMajors) {
      const majorLabel = document.createElement('div');
      majorLabel.className = 'map-extra-label';
      majorLabel.textContent = 'Major 赛事';
      namesFrag.appendChild(majorLabel);

      const majorTrack = document.createElement('div');
      majorTrack.className = 'extra-track-row';

      for (const mj of MAJORS) {
        const mMs = parseDate(mj.date);
        if (mMs < state.viewStartMs || mMs > state.viewEndMs) continue;
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = `major-pin${mj.era === 'CS2' ? ' era-cs2' : ''}`;
        pin.style.left = `${msToX(mMs)}px`;
        pin.setAttribute('aria-label', `${mj.name} (${mj.date})`);

        pin.addEventListener('mouseenter', (ev) => {
          const activeList = MAPS.filter((m) => getStatusAtDate(m, mj.date).status === 'active')
            .map((m) => m.name)
            .join('、');
          showTooltip(
            `
              <div class="tt-head">
                <span class="tt-title">${mj.name}</span>
                <span class="tt-pill status-major">${mj.era}</span>
              </div>
              <div class="tt-meta">${formatDot(mj.date)} – ${formatDot(mj.endDate)} · ${mj.location} · 冠军：${mj.winner}</div>
              <div class="tt-note">比赛图池：${activeList}</div>
            `,
            ev.clientX,
            ev.clientY
          );
        });
        pin.addEventListener('mousemove', (ev) => positionTooltip(ev.clientX, ev.clientY));
        pin.addEventListener('mouseleave', hideTooltip);
        pin.addEventListener('click', (ev) => {
          ev.stopPropagation();
          setSnapshotDate(mj.date, true);
        });
        majorTrack.appendChild(pin);
      }

      tracksFrag.appendChild(majorTrack);
    }

    els.mapNamesCol.innerHTML = '';
    els.mapNamesCol.appendChild(namesFrag);
    els.tracksCanvas.innerHTML = '';
    els.tracksCanvas.appendChild(tracksFrag);

    updateSnapshotMarkerLine();
    renderYearJumps();

    if (preserveScrollDateMs !== null) {
      scrollToMs(preserveScrollDateMs, 'auto');
    }
    updateScrollMeta();
  }

  function setRowHover(mapId, isHovered) {
    const labelEl = els.mapNamesCol.querySelector(`[data-map-id="${mapId}"]`);
    const trackEl = els.tracksCanvas.querySelector(`[data-map-id="${mapId}"]`);
    if (labelEl) labelEl.classList.toggle('is-hovered', isHovered);
    if (trackEl) trackEl.classList.toggle('is-hovered', isHovered);
  }

  function updateSnapshotMarkerLine() {
    const line = document.getElementById('snapshotMarkerLine');
    if (!line) return;
    const ms = parseDate(state.snapshotDate);
    if (ms >= state.viewStartMs && ms <= state.viewEndMs) {
      line.style.left = `${msToX(ms)}px`;
      line.classList.add('is-visible');
    } else {
      line.classList.remove('is-visible');
    }
  }

  // ---------- 年份快捷跳转与滚动状态 ----------
  function renderYearJumps() {
    const startYear = new Date(state.viewStartMs).getUTCFullYear();
    const endYear = new Date(state.viewEndMs).getUTCFullYear();
    const frag = document.createDocumentFragment();

    for (let y = startYear; y <= endYear; y++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'year-jump-btn';
      btn.dataset.year = String(y);
      btn.textContent = String(y);
      btn.addEventListener('click', () => {
        scrollToMs(Date.UTC(y, 0, 1), 'smooth', 0.14);
      });
      frag.appendChild(btn);
    }

    if (state.range === 'all' || state.range === 'cs2') {
      const cs2Btn = document.createElement('button');
      cs2Btn.type = 'button';
      cs2Btn.className = 'year-jump-btn is-cs2-jump';
      cs2Btn.textContent = 'CS2 发售';
      cs2Btn.addEventListener('click', () => {
        scrollToMs(parseDate(CS2_RELEASE_DATE), 'smooth', 0.35);
      });
      frag.appendChild(cs2Btn);
    }

    els.yearJumps.innerHTML = '';
    els.yearJumps.appendChild(frag);
  }

  function scrollToMs(ms, behavior = 'smooth', anchorRatio = 0.5) {
    const stickyW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sticky-w'), 10) || 204;
    const availW = Math.max(300, els.viewport.clientWidth - stickyW);
    const targetX = msToX(ms);
    const maxScroll = Math.max(0, state.trackWidth - availW);
    const nextScrollLeft = Math.min(maxScroll, Math.max(0, targetX - availW * anchorRatio));
    els.viewport.scrollTo({ left: nextScrollLeft, behavior });
  }

  function updateScrollMeta() {
    const sl = els.viewport.scrollLeft;
    els.viewport.classList.toggle('is-scrolled', sl > 4);

    const stickyW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sticky-w'), 10) || 204;
    const availW = Math.max(200, els.viewport.clientWidth - stickyW);
    const leftMs = xToMs(sl);
    const rightMs = xToMs(sl + availW);
    els.viewportRange.textContent = `${formatYM(leftMs)} – ${formatYM(rightMs)}`;

    const leftYear = new Date(leftMs).getUTCFullYear();
    const rightYear = new Date(rightMs).getUTCFullYear();
    els.yearJumps.querySelectorAll('.year-jump-btn[data-year]').forEach((btn) => {
      const y = Number(btn.dataset.year);
      btn.classList.toggle('is-in-view', y >= leftYear && y <= rightYear);
    });
  }

  // ---------- 交互选择：地图 / 换图节点 / 日期快照 ----------
  function selectMap(mapId, openProfileTab = false) {
    state.selectedMapId = mapId;
    els.mapNamesCol.querySelectorAll('.map-label-row').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.mapId === mapId);
    });
    els.tracksCanvas.querySelectorAll('.map-track-row').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.mapId === mapId);
    });

    renderDossier();
    renderTenureRanking();

    if (openProfileTab) {
      switchTab('profile');
    }
  }

  function flashMaps(addedIds, removedIds) {
    if (flashTimer) clearTimeout(flashTimer);
    const clear = () => {
      document.querySelectorAll('.is-flash-in, .is-flash-out').forEach((el) => {
        el.classList.remove('is-flash-in', 'is-flash-out');
      });
    };
    clear();

    const apply = (ids, cls) => {
      ids.forEach((id) => {
        const l = els.mapNamesCol.querySelector(`[data-map-id="${id}"]`);
        const t = els.tracksCanvas.querySelector(`[data-map-id="${id}"]`);
        if (l) l.classList.add(cls);
        if (t) t.classList.add(cls);
      });
    };
    apply(addedIds, 'is-flash-in');
    apply(removedIds, 'is-flash-out');

    flashTimer = setTimeout(clear, 2600);
  }

  function focusChange(changeId, scrollViewportToCard = true) {
    const chg = CHANGES.find((c) => c.id === changeId);
    if (!chg) return;
    state.selectedChangeId = changeId;

    const cMs = parseDate(chg.date);
    if (cMs < state.viewStartMs || cMs > state.viewEndMs) {
      setTimeframe('all', cMs);
    } else {
      scrollToMs(cMs, 'smooth', 0.45);
    }

    setSnapshotDate(chg.date, false);
    flashMaps(chg.added, chg.removed);
    renderChangesList();

    // 同步高亮底部换图菱形
    els.tracksCanvas.querySelectorAll('.change-pin').forEach((pin) => {
      pin.classList.toggle('is-active', pin.getAttribute('aria-label').startsWith(chg.date));
    });

    if (scrollViewportToCard) {
      document.querySelector('.timeline-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function setSnapshotDate(isoDate, switchToSnapshotTab = false) {
    // 钳制到有效范围 [FIRST_MAJOR_DATE, TIMELINE_END]
    const minMs = parseDate(FIRST_MAJOR_DATE);
    const maxMs = parseDate(TIMELINE_END);
    const clamped = Math.min(maxMs, Math.max(minMs, parseDate(isoDate)));
    state.snapshotDate = toIso(clamped);

    const sliderMax = diffDays(FIRST_MAJOR_DATE, TIMELINE_END);
    els.snapshotSlider.max = String(sliderMax);
    els.snapshotSlider.value = String(diffDays(FIRST_MAJOR_DATE, state.snapshotDate));

    updateSnapshotMarkerLine();
    renderSnapshotStrip();
    renderSnapshotPanel();

    if (switchToSnapshotTab) {
      switchTab('snapshot');
    }
  }

  function setTimeframe(rangeKey, focusMs = null) {
    state.range = rangeKey;
    els.tfBtns.forEach((btn) => {
      const active = btn.dataset.range === rangeKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderTimeline(focusMs);
    if (focusMs === null) {
      // 切换范围后：CS2/近一年默认从头看起，全部时期默认从 2013 起始方便从头往后翻
      els.viewport.scrollLeft = 0;
      updateScrollMeta();
    }
  }

  function switchTab(tabKey) {
    state.activeTab = tabKey;
    els.detailTabs.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(els.tabPanels).forEach(([k, panel]) => {
      panel.classList.toggle('is-active', k === tabKey);
    });
  }

  // ---------- 快捷快照条 ----------
  function renderSnapshotStrip() {
    const iso = state.snapshotDate;
    const ms = parseDate(iso);
    const activeMaps = MAPS.filter((m) => getStatusAtDate(m, iso).status === 'active');

    let badgeText = 'CS:GO 现役 7 图';
    if (ms < parseDate(ACTIVE_DUTY_START)) {
      badgeText = '早期 Major 5 图池';
    } else if (ms >= parseDate(CS2_RELEASE_DATE)) {
      badgeText = 'CS2 现役 7 图';
    }

    els.stripEraBadge.textContent = badgeText;
    els.stripDate.textContent = formatCN(iso);

    els.stripMaps.innerHTML = activeMaps
      .map(
        (m) => `
          <span class="strip-map-chip" data-map-id="${m.id}" title="点击查看 ${m.name} 档案">
            <span class="mini-badge">${m.iconSvg}</span>
            ${m.name}
          </span>
        `
      )
      .join('');

    els.stripMaps.querySelectorAll('.strip-map-chip').forEach((chip) => {
      chip.addEventListener('click', () => selectMap(chip.dataset.mapId, true));
    });

    const latestChg = getLatestChangeAt(iso);
    if (latestChg && latestChg.hltvUrl) {
      els.stripNewsLink.href = latestChg.hltvUrl;
      els.stripNewsLink.title = `HLTV 原文：${latestChg.hltvTitle}`;
      els.stripNewsLink.textContent = `${formatDot(latestChg.date).slice(0, 7)} HLTV 报道 ↗`;
      els.stripNewsLink.hidden = false;
    } else {
      els.stripNewsLink.hidden = true;
    }
  }

  // ---------- Tab 1：历次换图记录 ----------
  function renderChangesList() {
    let items = CHANGES.filter((c) => state.eraFilter === 'all' || c.era === state.eraFilter);
    if (state.changeOrder === 'desc') {
      items = [...items].reverse();
    }
    els.changesCount.textContent = String(CHANGES.length);

    els.changesList.innerHTML = items
      .map((chg) => {
        const addedHtml = chg.added
          .map((id) => `<span class="swap-chip is-in">+ ${mapById[id].name}</span>`)
          .join('');
        const removedHtml = chg.removed
          .map((id) => `<span class="swap-chip is-out">- ${mapById[id].name}</span>`)
          .join('');
        const swapsHtml =
          addedHtml || removedHtml
            ? `${addedHtml}${removedHtml}`
            : `<span class="swap-chip is-info">沿用 7 张现役图</span>`;

        return `
          <div class="change-row${state.selectedChangeId === chg.id ? ' is-active' : ''}" data-change-id="${chg.id}">
            <div class="change-date">${formatDot(chg.date)}</div>
            <div><span class="era-pill ${chg.era === 'CS2' ? 'is-cs2' : 'is-csgo'}">${chg.era}</span></div>
            <div class="change-swaps">${swapsHtml}</div>
            <div class="change-desc">
              <div class="change-desc-title">${chg.title}</div>
              <div class="change-desc-note">${chg.note}</div>
              <div class="change-desc-context">对应赛事：${chg.context}</div>
            </div>
            <div class="change-actions">
              ${
                chg.hltvUrl
                  ? `<a class="hltv-news-btn" href="${chg.hltvUrl}" target="_blank" rel="noopener noreferrer" title="HLTV 原文：${chg.hltvTitle}">HLTV 新闻 ↗</a>`
                  : ''
              }
              <button type="button" class="locate-btn" data-locate="${chg.id}">定位到时间线</button>
            </div>
          </div>
        `;
      })
      .join('');

    els.changesList.querySelectorAll('.change-row').forEach((row) => {
      row.addEventListener('click', (ev) => {
        if (ev.target.closest('a')) return;
        focusChange(row.dataset.changeId, true);
      });
    });
  }

  // ---------- Tab 2：单图档案与服役时长榜 ----------
  function renderDossier() {
    const map = mapById[state.selectedMapId];
    if (!map) return;
    const st = mapStats[map.id];

    const stintsHtml = [...map.segments]
      .reverse()
      .map((seg) => {
        const days = diffDays(seg.start, seg.end);
        const endText = seg.end === TIMELINE_END ? '至今' : formatDot(seg.end);
        const chg = changeByDate[seg.start];
        const newsTag =
          chg && chg.hltvUrl
            ? `<a class="inline-hltv-link" href="${chg.hltvUrl}" target="_blank" rel="noopener noreferrer" title="HLTV 原文：${chg.hltvTitle}">HLTV ↗</a>`
            : '';
        return `
          <div class="stint-item">
            <span class="stint-dot status-${seg.status}"></span>
            <span class="stint-dates">${formatDot(seg.start)} – ${endText}</span>
            <div>
              <div class="stint-label">${seg.label}${newsTag}</div>
              <div class="stint-note">${seg.note}</div>
            </div>
            <span class="stint-dur">${days.toLocaleString()} 天</span>
          </div>
        `;
      })
      .join('');

    els.mapDossier.innerHTML = `
      <div class="dossier-head">
        <div class="dossier-identity">
          <span class="dossier-badge">${map.iconSvg}</span>
          <div>
            <h2 class="dossier-title">${map.name} · ${map.cnName}</h2>
            <div class="dossier-sub">地图代号：${map.file} · 首次进入比赛池：${formatDot(map.debutActive)}</div>
          </div>
        </div>
        <span class="status-tag ${map.currentlyActive ? 'is-active' : 'is-reserve'}">
          ${map.currentlyActive ? '当前现役服役中' : '当前在后备常规池'}
        </span>
      </div>

      <div class="dossier-stats">
        <div class="stat-box">
          <div class="stat-value">${st.activeDays.toLocaleString()} 天</div>
          <div class="stat-label">累计服役时长</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${st.majorsCount} / ${MAJORS.length}</div>
          <div class="stat-label">经历 Major 届数</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${st.activeStints} 次</div>
          <div class="stat-label">进入服役池次数</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${st.longestActive.toLocaleString()} 天</div>
          <div class="stat-label">最长连续服役</div>
        </div>
      </div>

      <p class="dossier-blurb">${map.blurb}</p>

      <h3 class="stints-heading">完整状态轨迹（最新在前）</h3>
      <div class="stints-list">${stintsHtml}</div>
    `;
  }

  function renderTenureRanking() {
    const ranked = [...MAPS].sort((a, b) => mapStats[b.id].activeDays - mapStats[a.id].activeDays);
    const maxDays = mapStats[ranked[0].id].activeDays;

    els.tenureRanking.innerHTML = ranked
      .map((map, idx) => {
        const st = mapStats[map.id];
        const pct = Math.max(6, Math.round((st.activeDays / maxDays) * 100));
        return `
          <div class="rank-row${map.id === state.selectedMapId ? ' is-selected' : ''}${map.currentlyActive ? '' : ' is-retired'}" data-map-id="${map.id}">
            <span class="rank-num">${idx + 1}</span>
            <span class="rank-map">
              <span class="mini-badge">${map.iconSvg}</span>
              ${map.name}
            </span>
            <div class="rank-bar-bg">
              <div class="rank-bar-fill" style="width: ${pct}%"></div>
            </div>
            <span class="rank-days" title="${formatShortDuration(st.activeDays)}">${st.activeDays.toLocaleString()} 天</span>
          </div>
        `;
      })
      .join('');

    els.tenureRanking.querySelectorAll('.rank-row').forEach((row) => {
      row.addEventListener('click', () => selectMap(row.dataset.mapId, false));
    });
  }

  // ---------- Tab 3：任意日期图池快照 ----------
  function renderSnapshotQuickButtons() {
    const presets = [
      { label: '2013 首届 Major', date: '2013-11-28' },
      { label: '2014 确立七图', date: '2014-07-01' },
      { label: '2016 核子回池', date: '2016-04-21' },
      { label: '2018 沙二换古堡', date: '2018-04-20' },
      { label: '2019 大厦顶死城', date: '2019-03-28' },
      { label: '2021 远古遗迹', date: '2021-05-03' },
      { label: '2022 阿努比斯', date: '2022-11-18' },
      { label: '2023 CS2 发售', date: '2023-09-27' },
      { label: '2024 沙二换游乐园', date: '2024-04-25' },
      { label: '2025 雨夜列车', date: '2025-01-28' },
      { label: '2026.07 死城回归', date: '2026-07-08' },
      { label: '2026.12 最新', date: TIMELINE_END }
    ];

    els.snapshotQuickEvents.innerHTML = presets
      .map(
        (p) =>
          `<button type="button" class="quick-snap-btn${state.snapshotDate === p.date ? ' is-active' : ''}" data-date="${p.date}">${p.label}</button>`
      )
      .join('');

    els.snapshotQuickEvents.querySelectorAll('.quick-snap-btn').forEach((btn) => {
      btn.addEventListener('click', () => setSnapshotDate(btn.dataset.date, false));
    });
  }

  function renderSnapshotPanel() {
    const iso = state.snapshotDate;
    const ms = parseDate(iso);

    els.snapshotBigDate.textContent = formatCN(iso);

    const active = [];
    const reserve = [];
    const other = [];
    const absent = [];

    for (const map of MAPS) {
      const info = getStatusAtDate(map, iso);
      if (info.status === 'active') active.push({ map, seg: info.segment });
      else if (info.status === 'reserve') reserve.push({ map, seg: info.segment });
      else if (info.status === 'other') other.push({ map, seg: info.segment });
      else absent.push({ map, seg: null });
    }

    // 找出距离该日期最近的前一次换图节点
    const lastChange = getLatestChangeAt(iso);

    const eraLabel =
      ms < parseDate(ACTIVE_DUTY_START)
        ? 'CS:GO 早期 5 图 Major 阶段'
        : ms < parseDate(CS2_RELEASE_DATE)
          ? 'CS:GO 7 图现役服役池'
          : 'CS2 7 图现役服役池';

    const newsLinkHtml = lastChange.hltvUrl
      ? `<a class="inline-hltv-link" href="${lastChange.hltvUrl}" target="_blank" rel="noopener noreferrer" title="HLTV 原文：${lastChange.hltvTitle}">HLTV 原文 ↗</a>`
      : '';

    els.snapshotEraDesc.innerHTML = `${eraLabel} · 当时最近一次变动：${formatDot(lastChange.date)} ${lastChange.title}${newsLinkHtml}`;

    renderSnapshotQuickButtons();

    const activeHtml = active
      .map(
        ({ map }) => `
          <div class="snap-map-card" data-map-id="${map.id}">
            <span class="map-badge">${map.iconSvg}</span>
            <div>
              <div class="snap-map-name">${map.name}</div>
              <div class="snap-map-cn">${map.cnName}</div>
            </div>
          </div>
        `
      )
      .join('');

    const makeChips = (list, cls, suffix) =>
      list
        .map(
          ({ map }) => `
            <span class="snap-bench-chip ${cls}" data-map-id="${map.id}">
              <span class="mini-badge">${map.iconSvg}</span>
              <strong>${map.name}</strong>
              <span>${map.cnName}${suffix ? ` · ${suffix}` : ''}</span>
            </span>
          `
        )
        .join('');

    els.snapshotBody.innerHTML = `
      <div class="snapshot-section">
        <h3 class="snapshot-sec-title">
          <span class="legend-swatch swatch-active"></span>
          当日现役服役池（${active.length} 张）
        </h3>
        <div class="snap-active-grid">${activeHtml}</div>
      </div>

      ${
        reserve.length || other.length
          ? `
        <div class="snapshot-section">
          <h3 class="snapshot-sec-title">
            <span class="legend-swatch swatch-reserve"></span>
            游戏内后备 / 其他模式（${reserve.length + other.length} 张）
          </h3>
          <div class="snap-chip-row">
            ${makeChips(reserve, 'is-reserve', '后备常规')}
            ${makeChips(other, 'is-other', '大行动 / 搭档')}
          </div>
        </div>
      `
          : ''
      }

      ${
        absent.length
          ? `
        <div class="snapshot-section">
          <h3 class="snapshot-sec-title">
            <span class="legend-swatch swatch-empty"></span>
            当日未上线或暂离客户端（${absent.length} 张）
          </h3>
          <div class="snap-chip-row">
            ${makeChips(absent, 'is-absent', '')}
          </div>
        </div>
      `
          : ''
      }
    `;

    els.snapshotBody.querySelectorAll('[data-map-id]').forEach((el) => {
      el.addEventListener('click', () => selectMap(el.dataset.mapId, true));
    });
  }

  // ---------- 拖拽横滑与指针十字线 ----------
  function bindTimelinePointerInteractions() {
    let dragging = false;
    let moved = false;
    let startClientX = 0;
    let startScrollLeft = 0;

    els.tracksCanvas.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      // 点击节点按钮时不抢拖拽
      if (ev.target.closest('button')) return;
      dragging = true;
      moved = false;
      startClientX = ev.clientX;
      startScrollLeft = els.viewport.scrollLeft;
      els.tracksCanvas.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const dx = ev.clientX - startClientX;
      if (Math.abs(dx) > 4) moved = true;
      if (moved) {
        els.viewport.scrollLeft = startScrollLeft - dx;
      }
    });

    window.addEventListener('pointerup', (ev) => {
      if (!dragging) return;
      dragging = false;
      els.tracksCanvas.classList.remove('is-dragging');

      // 如果没有拖动且点在空白轨道上，锁定该日期到快照条
      if (!moved && els.tracksCanvas.contains(ev.target) && !ev.target.closest('.seg-bar, button')) {
        const rect = els.tracksCanvas.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const clickedMs = xToMs(x);
        setSnapshotDate(toIso(clickedMs), false);
      }
    });

    // 悬停十字参考线 + 实时日期标签
    els.tracksCanvas.addEventListener('mousemove', (ev) => {
      const ch = document.getElementById('hoverCrosshair');
      const chip = document.getElementById('hoverDateChip');
      if (!ch || !chip) return;
      const rect = els.tracksCanvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      if (x < PAD_LEFT - 4 || x > state.trackWidth - PAD_RIGHT + 4) {
        ch.style.display = 'none';
        return;
      }
      const ms = xToMs(x);
      ch.style.display = 'block';
      ch.style.left = `${x}px`;
      chip.textContent = formatDot(toIso(ms));
    });

    els.tracksCanvas.addEventListener('mouseleave', () => {
      const ch = document.getElementById('hoverCrosshair');
      if (ch) ch.style.display = 'none';
    });

    // 滚轮事件：在横向可滚视口里，如果用户按住 Shift 或只有水平滚动量则原生走；普通滚轮不劫持页面纵滑，避免割裂感
    els.viewport.addEventListener('scroll', updateScrollMeta, { passive: true });
  }

  // ---------- 绑定全局控件 ----------
  function bindControls() {
    els.tfBtns.forEach((btn) => {
      btn.addEventListener('click', () => setTimeframe(btn.dataset.range));
    });

    els.sortSelect.addEventListener('change', () => {
      state.sort = els.sortSelect.value;
      renderTimeline();
    });

    els.densityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const stickyW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sticky-w'), 10) || 204;
        const availW = Math.max(200, els.viewport.clientWidth - stickyW);
        const centerMs = xToMs(els.viewport.scrollLeft + availW / 2);

        state.density = btn.dataset.density;
        els.densityBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderTimeline(centerMs);
      });
    });

    els.toggleChanges.addEventListener('change', () => {
      state.showChanges = els.toggleChanges.checked;
      renderTimeline();
    });

    els.toggleMajors.addEventListener('change', () => {
      state.showMajors = els.toggleMajors.checked;
      renderTimeline();
    });

    els.scrollLeftBtn.addEventListener('click', () => {
      const step = Math.max(240, Math.round((els.viewport.clientWidth - 200) * 0.65));
      els.viewport.scrollBy({ left: -step, behavior: 'smooth' });
    });

    els.scrollRightBtn.addEventListener('click', () => {
      const step = Math.max(240, Math.round((els.viewport.clientWidth - 200) * 0.65));
      els.viewport.scrollBy({ left: step, behavior: 'smooth' });
    });

    els.openSnapshotBtn.addEventListener('click', () => {
      switchTab('snapshot');
      document.querySelector('.detail-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    els.detailTabs.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    els.eraFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.eraFilter = btn.dataset.era;
        els.eraFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderChangesList();
      });
    });

    els.changeOrderBtn.addEventListener('click', () => {
      state.changeOrder = state.changeOrder === 'desc' ? 'asc' : 'desc';
      els.changeOrderBtn.dataset.order = state.changeOrder;
      els.changeOrderBtn.textContent = state.changeOrder === 'desc' ? '排序：最新在前 ↕' : '排序：最早在前 ↕';
      renderChangesList();
    });

    els.snapshotSlider.addEventListener('input', () => {
      const offsetDays = Number(els.snapshotSlider.value);
      const ms = parseDate(FIRST_MAJOR_DATE) + offsetDays * DAY_MS;
      state.snapshotDate = toIso(ms);
      updateSnapshotMarkerLine();
      renderSnapshotStrip();
      renderSnapshotPanel();
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderTimeline();
      }, 140);
    });
  }

  // ---------- 初始化 ----------
  function init() {
    bindTimelinePointerInteractions();
    bindControls();
    renderTimeline();
    renderChangesList();
    renderDossier();
    renderTenureRanking();
    setSnapshotDate(TIMELINE_END, false);
  }

  init();
})();
