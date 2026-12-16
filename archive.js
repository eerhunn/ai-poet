(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const app = $('#archive-app');
  const versionDialog = $('#version-dialog');
  const versionDialogTitle = $('#version-dialog-title');
  const versionDialogSub = $('#version-dialog-sub');
  const versionDocs = $('#version-docs');
  const versionDialogClose = $('#version-dialog-close');
  const capsuleDialog = $('#capsule-dialog');
  const capsuleDialogTitle = $('#capsule-dialog-title');
  const capsuleDialogCopy = $('#capsule-dialog-copy');
  const capsuleDialogClose = $('#capsule-dialog-close');
  const capsuleCancel = $('#capsule-cancel');
  const capsuleConfirm = $('#capsule-confirm');
  const searchDialog = $('#search-dialog');
  const searchDialogClose = $('#search-dialog-close');
  const searchForm = $('#search-form');
  const searchInput = $('#search-input');
  const searchResults = $('#search-results');
  const searchOpen = $('#search-open');
  const saveOpen = $('#save-open');
  const toast = $('#toast');
  const mast = $('.mast');
  const menu = $('.menu-toggle');
  const nav = $('#archive-nav');

  const VIEWS = [
    { id: 'works', en: 'Works', cn: '作品', title: '作品', desc: '最近写下的句子，以及它们在时间里的位置。' },
    { id: 'timeline', en: 'Timeline', cn: '时间轴', title: '时间轴', desc: '按创作与归档的时间，重新走一遍自己的写作。' },
    { id: 'themes', en: 'Themes', cn: '主题', title: '主题', desc: '沿着不同意象，走进示例馆藏。' },
    { id: 'collections', en: 'Collections', cn: '诗集', title: '诗集', desc: '翻开示例诗集，按编排顺序逐首阅读。' },
    { id: 'capsules', en: 'Capsules', cn: '胶囊', title: '时间胶囊', desc: '示例馆藏 · 查看封存手稿和约定的开启日期。' },
  ];

  const NOW = new Date('2026-12-08T20:00:00+08:00');

  const WORKS = [
    {
      id: 'homecoming',
      pairId: 'pair-home',
      slot: 1,
      title: '到家',
      form: '自由诗',
      formKey: 'free_verse',
      language: 'zh-Hans',
      createdAt: '2026-12-08T14:32',
      archivedAt: '2026-12-08',
      themes: ['night', 'room'],
      collections: ['night-walk'],
      currentVersionId: 'v3',
      story: '写下它的时候，我一直在想门后的那几秒钟：钥匙已经转动，灯还没有亮。后来我把它留在了这里，没有再去解释那几秒钟。',
      capsule: null,
      versions: [
        {
          id: 'v1', operation: '初稿', createdAt: '2026-12-08T14:32',
          title: '到家', form: '自由诗',
          stanzas: [['钥匙已经找到了。', '我又站了一会儿，'], ['让灯照着手背。']],
        },
        {
          id: 'v2', operation: 'AI 修改', createdAt: '2026-12-08T14:41',
          title: '到家 · 改', form: '散文诗',
          stanzas: [['钥匙转了一圈，门里没有开灯。'], ['我把雨声留在门外，像把一句话放回口袋。']],
        },
        {
          id: 'v3', operation: '版本恢复', createdAt: '2026-12-08T14:48',
          title: '到家', form: '自由诗',
          stanzas: [['钥匙已经找到了。', '我又站了一会儿，'], ['让灯照着手背。']],
        },
      ],
    },
    {
      id: 'corridor',
      pairId: 'pair-home',
      slot: 2,
      title: '走廊',
      form: '散文诗',
      formKey: 'prose_poem',
      language: 'zh-Hans',
      createdAt: '2026-12-08T14:32',
      archivedAt: '2026-12-08',
      themes: ['night', 'room'],
      collections: ['night-walk'],
      currentVersionId: 'v2',
      story: '同一晚的另一束光。走廊比房间更早知道有人回来。',
      capsule: null,
      versions: [
        {
          id: 'v1', operation: '初稿', createdAt: '2026-12-08T14:32',
          title: '走廊', form: '散文诗',
          stanzas: [['我借住在两扇门之间。'], ['每晚，有人把一小截影子交给我，腾出手，去找那把钥匙。']],
        },
        {
          id: 'v2', operation: 'AI 修改', createdAt: '2026-12-08T14:44',
          title: '走廊', form: '散文诗',
          stanzas: [['走廊尽头的感应灯，替我亮了一小段路。'], ['门缝里的光很薄，薄得够我把手收回来。']],
        },
      ],
    },
    {
      id: 'after-rain',
      pairId: 'pair-rain',
      slot: 1,
      title: '雨停之后',
      form: '俳句',
      formKey: 'haiku',
      language: 'zh-Hans',
      createdAt: '2026-12-06T09:18',
      archivedAt: '2026-12-06',
      themes: ['rain', 'night'],
      collections: ['rain-notes'],
      currentVersionId: 'v1',
      story: '雨停之后，屋檐还在替天空说话。',
      capsule: null,
      versions: [
        {
          id: 'v1', operation: '初稿', createdAt: '2026-12-06T09:18',
          title: '雨停之后', form: '俳句',
          stanzas: [['屋檐还在滴水。', '一只麻雀，', '把天空跳低了。']],
        },
      ],
    },
    {
      id: 'eaves',
      pairId: 'pair-rain',
      slot: 2,
      title: '屋檐',
      form: '自由诗',
      formKey: 'free_verse',
      language: 'zh-Hans',
      createdAt: '2026-12-06T09:18',
      archivedAt: '2026-12-06',
      themes: ['rain', 'room'],
      collections: ['rain-notes'],
      currentVersionId: 'v1',
      story: '同一场雨落得低一点，就变成了屋檐。',
      capsule: null,
      versions: [
        {
          id: 'v1', operation: '初稿', createdAt: '2026-12-06T09:18',
          title: '屋檐', form: '自由诗',
          stanzas: [['雨水沿着瓦片，', '把一整夜折了起来。'], ['我站在下面，', '听见天空收拢的声音。']],
        },
      ],
    },
    {
      id: 'room',
      pairId: null,
      slot: 1,
      title: '房间与灯',
      form: '自由诗',
      formKey: 'free_verse',
      language: 'zh-Hans',
      createdAt: '2026-11-24T22:06',
      archivedAt: '2026-11-24',
      themes: ['room', 'night'],
      collections: ['night-walk'],
      currentVersionId: 'v1',
      story: '房间是一盏灯能照到的地方，也是灯照不到的地方。',
      capsule: null,
      versions: [
        {
          id: 'v1', operation: '初稿', createdAt: '2026-11-24T22:06',
          title: '房间与灯', form: '自由诗',
          stanzas: [['灯亮着的时候，', '房间还剩下多少。'], ['我关掉它，', '听见墙在慢慢变厚。']],
        },
      ],
    },
    {
      id: 'unsent',
      pairId: null,
      slot: 1,
      title: '未寄出的信',
      form: '散文诗',
      formKey: 'prose_poem',
      language: 'zh-Hans',
      createdAt: '2026-11-18T20:40',
      archivedAt: '2026-11-18',
      themes: ['letters', 'room'],
      collections: ['letters'],
      currentVersionId: 'v2',
      story: null,
      capsule: { openAt: '2027-01-01', showTitle: false, note: '等到冬天再说。' },
      versions: [
        {
          id: 'v1', operation: '初稿', createdAt: '2026-11-18T20:40',
          title: '未寄出的信', form: '散文诗',
          stanzas: [['信纸在抽屉里放了很久。'], ['每次打开，都像把一扇窗推开一点，又关上。']],
        },
        {
          id: 'v2', operation: 'AI 修改', createdAt: '2026-11-18T20:52',
          title: '未寄出的信', form: '散文诗',
          stanzas: [['信纸在抽屉里放了很久。'], ['我没有把它寄出去，也没有把抽屉关上。']],
        },
      ],
    },
  ];

  const THEMES = [
    { id: 'night', name: '夜行', en: 'NIGHT WALK', desc: '那些在夜里仍然亮着的句子，和没有立刻回家的路。', works: ['homecoming', 'corridor', 'room'] },
    { id: 'room', name: '房间与灯', en: 'ROOM & LIGHT', desc: '门、灯、钥匙，和一个人停留的地方。', works: ['homecoming', 'room', 'eaves'] },
    { id: 'rain', name: '雨', en: 'AFTER RAIN', desc: '雨停之后，屋顶还在说话。', works: ['after-rain', 'eaves'] },
    { id: 'letters', name: '未寄出的信', en: 'UNSENT', desc: '写给没有收件人的那些话。', works: ['unsent'] },
  ];

  const COLLECTIONS = [
    { id: 'night-walk', name: '夜行记', en: 'NIGHT WALK', desc: '一组关于夜路、门和灯的作品。', works: ['homecoming', 'corridor', 'room'] },
    { id: 'rain-notes', name: '雨声札记', en: 'RAIN NOTES', desc: '从一场雨里留下来的几页。', works: ['after-rain', 'eaves'] },
    { id: 'letters', name: '未寄出的信', en: 'UNSENT LETTERS', desc: '只有一封，暂时没有收件人。', works: ['unsent'] },
  ];

  const HOME_PHOTOS = {
    hero: 'archive-hero-desk.webp',
    featured: 'archive-featured-window.webp',
    recentTree: 'archive-recent-tree.webp',
    recentRain: 'archive-recent-rain.webp',
    recentLetter: 'archive-recent-letter.webp',
    themeRoom: 'archive-theme-room.webp',
    collections: 'archive-collections-books.webp',
    capsule: 'archive-capsule-envelope.webp',
    closing: 'archive-closing-paper.webp',
  };

  const state = {
    view: 'works',
    activeWork: null,
    versionSelection: [],
    lastFocus: null,
    capsuleWork: null,
    toastTimer: null,
  };

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function workById(id) {
    return WORKS.find((work) => work.id === id) || null;
  }

  function currentVersion(work) {
    return work?.versions?.find((version) => version.id === work.currentVersionId)
      || work?.versions?.[work.versions.length - 1]
      || null;
  }

  function isSealed(work) {
    return Boolean(work?.capsule && !work.capsule.opened && new Date(work.capsule.openAt) > NOW);
  }

  function displayTitle(work) {
    if (isSealed(work) && !work.capsule.showTitle) return '封存中的作品';
    return currentVersion(work)?.title || work.title;
  }

  function pairWork(work) {
    if (!work?.pairId) return null;
    return WORKS.find((item) => item.id !== work.id && item.pairId === work.pairId) || null;
  }

  function dateShort(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  }

  function dateTime(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return `${dateShort(value)} · ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  }

  function timeOnly(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  }

  function yearOf(value) {
    return String(new Date(value).getFullYear());
  }

  function monthOf(value) {
    return `${String(new Date(value).getMonth() + 1).padStart(2, '0')} 月`;
  }

  function themeName(id) {
    return THEMES.find((theme) => theme.id === id)?.name || id;
  }

  function collectionName(id) {
    return COLLECTIONS.find((collection) => collection.id === id)?.name || id;
  }

  function excerpt(work) {
    if (isSealed(work)) return '正文在胶囊开启前保持封存。';
    const version = currentVersion(work);
    const lines = version?.stanzas?.flat?.() || [];
    return lines.slice(0, 2).join(' / ');
  }

  function poemText(version) {
    return version?.stanzas?.map((stanza) => stanza.join('\n')).join('\n\n') || '';
  }

  function workHref(work) {
    return `?work=${encodeURIComponent(work.id)}`;
  }

  function viewHref(view) {
    return view === 'works' ? '?view=works' : `?view=${encodeURIComponent(view)}`;
  }

  function showToast(message) {
    if (!toast) return;
    clearTimeout(state.toastTimer);
    toast.textContent = message;
    toast.classList.add('is-show');
    state.toastTimer = setTimeout(() => toast.classList.remove('is-show'), 3200);
  }

  function closeMenu() {
    if (!mast || !nav || !menu) return;
    mast.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
  }

  function renderSearchResults(query = '') {
    if (!searchResults) return;
    const term = query.trim().toLowerCase();
    const results = WORKS.filter((work) => {
      if (!term) return true;
      return [displayTitle(work), work.title, work.form, ...work.themes.map(themeName)]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
    const personal = window.PoetArchive.list().filter(w=>[w.title,w.brief,w.moodName,w.spark?.starName,...(w.poems||[]).map(p=>p.stanzas.flat().join(' ')),...['eastern','haiku','western'].map(k=>w.spark?.[k]?.lines?.join(' '))].join(' ').toLowerCase().includes(term));
    const matches=personal.map(w=>`<a class="search-result" href="${window.PoetArchive.href(w)}"><span>✧</span><div><strong>${escapeHtml(w.title)}</strong><small>${w.mode==='direct'?'我的作品 · 双诗':'我的作品 · 三折'}</small></div></a>`).join('');
    if (!results.length && !personal.length) {
      searchResults.innerHTML = '<p class="search-empty">没有找到对应的作品。试试“雨”“房间”或“自由诗”。</p>';
      return;
    }
    searchResults.innerHTML = matches + results.map((work, index) => `<a class="search-result" href="${workHref(work)}">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <div><strong>${escapeHtml(displayTitle(work))}</strong><small>${escapeHtml(work.form)} · ${escapeHtml(work.themes.map(themeName).join(' / '))} · 示例馆藏 ${escapeHtml(work.currentVersionId)}</small></div>
      <span>→</span>
    </a>`).join('');
  }

  function openSearch() {
    if (!searchDialog) return;
    if (!searchDialog.open) searchDialog.showModal();
    document.body.style.overflow = 'hidden';
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 40);
  }

  function closeSearch() {
    if (searchDialog?.open) searchDialog.close();
  }

  function tabs(active) {
    return `<nav class="view-tabs" aria-label="档案视图">
      ${VIEWS.map((view, index) => `
        <a class="view-tab" href="${viewHref(view.id)}" ${active === view.id ? 'aria-current="page"' : ''}>
          <span class="tab-num">${String(index + 1).padStart(2, '0')}</span>
          <span class="tab-en">${view.en}</span>
          <span class="tab-cn">${view.cn}</span>
        </a>
      `).join('')}
    </nav>`;
  }

  function pairMark(work) {
    const pair = pairWork(work);
    if (!pair) return '';
    return `<span class="pair-mark" title="与《${escapeHtml(displayTitle(pair))}》同源">同源</span>`;
  }

  function workCard(work) {
    const sealed = isSealed(work);
    const title = displayTitle(work);
    return `<a class="work-card${sealed ? ' work-card--sealed' : ''}" href="${workHref(work)}" aria-label="${escapeHtml(title)}，${escapeHtml(work.form)}">
      <div class="work-top">
        <span>${String(work.slot).padStart(2, '0')} / ${escapeHtml(work.form)}</span>
        <span class="work-form">${escapeHtml(themeName(work.themes[0]))}</span>
      </div>
      <h3 class="work-title">${escapeHtml(title)}</h3>
      <p class="work-excerpt">${escapeHtml(excerpt(work))}</p>
      <div class="work-bottom">
        <span class="work-current">当前 ${escapeHtml(work.currentVersionId)}</span>
        ${pairMark(work)}
        <span class="work-arrow" aria-hidden="true">↗</span>
      </div>
    </a>`;
  }

  function sectionHead(title, note, link, linkLabel) {
    return `<div class="section-head">
      <h2>${escapeHtml(title)}</h2>
      ${note ? `<p class="section-note">${escapeHtml(note)}</p>` : ''}
      ${link ? `<a class="section-link" href="${link}">${escapeHtml(linkLabel || '查看全部')} →</a>` : ''}
    </div>`;
  }

  function capsuleCard(work) {
    const capsule = work.capsule;
    if (!capsule) return '';
    const sealed = isSealed(work);
    const title = capsule.showTitle ? displayTitle(work) : '封存中的作品';
    return `<article class="capsule-card">
      <p class="capsule-kicker">${sealed ? 'SEALED UNTIL' : 'OPENED'}</p>
      <h3 class="capsule-title ${capsule.showTitle ? '' : 'capsule-title--sealed'}">${escapeHtml(title)}</h3>
      <p class="capsule-copy">${sealed ? '正文与版本在开启日前保持封存。' : '这枚时间胶囊已经开启。'}</p>
      <div class="capsule-meta">
        <span>开启日 <time>${dateShort(capsule.openAt)}</time></span>
        ${sealed ? `<button class="capsule-open" type="button" data-capsule-open="${work.id}">提前开启</button>` : ''}
      </div>
    </article>`;
  }

  function themeBlock(theme) {
    return `<section class="theme-block" id="theme-${theme.id}">
      <div class="theme-head">
        <h2>${escapeHtml(theme.name)}</h2>
        <span>${escapeHtml(theme.en)} · ${theme.works.length}</span>
      </div>
      <p class="theme-desc">${escapeHtml(theme.desc)}</p>
      <div class="theme-works">
        ${theme.works.map((id) => {
          const work = workById(id);
          return work ? `<a class="theme-work" href="${workHref(work)}">${escapeHtml(displayTitle(work))}<span>${escapeHtml(work.form)}</span></a>` : '';
        }).join('')}
      </div>
    </section>`;
  }

  function threadPreview() {
    const items = [...WORKS].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
    return `<div class="thread-preview">
      ${items.map((work) => `<a class="thread-preview-item" href="${workHref(work)}">
        <span class="thread-date">${dateShort(work.createdAt)}</span>
        <h3>${escapeHtml(displayTitle(work))}</h3>
        <p>${escapeHtml(work.form)} · ${escapeHtml(themeName(work.themes[0]))}</p>
      </a>`).join('')}
    </div>`;
  }

  function renderWorks() {
    const works = [...WORKS].sort((a, b) => new Date(b.archivedAt) - new Date(a.archivedAt));
    return `<section class="ha-view-section ha-works-view">
      <div class="ha-view-section-head">
        <div><p class="ha-overline">WORKS / PRIVATE INDEX</p><h2>作品索引</h2><p>点开标题，读原稿、看版本，也可以找同一组里的另一首诗。</p></div>
        <span class="ha-view-section-count">${WORKS.length} 首 · PRIVATE</span>
      </div>
      <article class="ha-works-sheet">
        <header class="ha-sheet-head"><span>THE AFTERLIGHT ARCHIVE / WORKS</span><span>ALL FOLIOS</span></header>
        ${works.map((work, index) => `<a class="ha-work-row" href="${workHref(work)}">
          <span class="ha-work-row-no">No. ${String(17 + index).padStart(3, '0')}</span>
          <div><h3>${escapeHtml(displayTitle(work))}</h3><p>${escapeHtml(work.form)} · ${escapeHtml(work.themes.map(themeName).join(' / '))} · ${pairWork(work) ? '同源双诗' : '单首'}</p></div>
          <span class="ha-work-row-meta">${dateShort(work.archivedAt)}<b>${escapeHtml(work.currentVersionId)}</b></span>
          <span class="ha-work-row-arrow">→</span>
        </a>`).join('')}
        <footer class="ha-sheet-foot"><span>KEEP THE LIGHT / ARCHIVE 01</span><span>PRIVATE COLLECTION</span></footer>
      </article>
    </section>`;
  }

  function renderTimeline() {
    const groups = new Map();
    [...WORKS].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).forEach((work) => {
      const year = yearOf(work.createdAt);
      if (!groups.has(year)) groups.set(year, new Map());
      const months = groups.get(year);
      const month = monthOf(work.createdAt);
      if (!months.has(month)) months.set(month, []);
      months.get(month).push(work);
    });
    return `<section class="ha-view-section ha-timeline-view">
      <div class="ha-view-section-head">
        <div><p class="ha-overline">TIME LEDGER / 2026</p><h2>按时间归档</h2><p>按月份翻阅，点开一首诗就能查看它的各次修订。</p></div>
        <span class="ha-view-section-count">${WORKS.length} 首 · PRIVATE</span>
      </div>
      <article class="ha-timeline-sheet">
        <header class="ha-sheet-head"><span>THE AFTERLIGHT ARCHIVE / TIME LEDGER</span><span>PRIVATE COLLECTION</span></header>
        ${[...groups.entries()].map(([year, months]) => `<div class="ha-ledger-year">
          <div class="ha-ledger-year-label">${escapeHtml(year)}</div>
          ${[...months.entries()].map(([month, works]) => `<div class="ha-ledger-month">
            <p>${escapeHtml(month)} / ${works.length} 首</p>
            ${works.map((work) => `<a class="ha-ledger-entry" href="${workHref(work)}">
              <time>${dateShort(work.createdAt).slice(-5)}</time>
              <div><h3>${escapeHtml(displayTitle(work))}</h3><span>${escapeHtml(work.form)} · ${escapeHtml(work.themes.map(themeName).join(' / '))} · ${pairWork(work) ? '同源双诗' : '单首'}</span></div>
              <b>${escapeHtml(work.currentVersionId)}</b>
            </a>`).join('')}
          </div>`).join('')}
        </div>`).join('')}
        <footer class="ha-sheet-foot"><span>KEEP THE LIGHT / ARCHIVE 01</span><span>${dateShort(WORKS[0].archivedAt)}</span></footer>
      </article>
    </section>`;
  }

  function renderThemes() {
    return `<section class="ha-view-section ha-themes-view">
      <div class="ha-view-section-head">
        <div><p class="ha-overline">THEMES / A COLLECTION OF LIGHT</p><h2>主题收藏</h2><p>点开一个意象，看看它在不同作品里怎样出现。</p></div>
        <span class="ha-view-section-count">${THEMES.length} 个主题 · ${WORKS.length} 首作品</span>
      </div>
      <div class="ha-theme-shelf">
        ${THEMES.map((theme, index) => {
          const works = theme.works.map(workById).filter(Boolean);
          return `<article class="ha-theme-sheet ha-theme-sheet--${index + 1}" id="theme-${theme.id}">
            <a class="ha-theme-sheet-media" href="${workHref(works[0])}" aria-label="进入主题 ${escapeHtml(theme.name)}">
              ${index < 2 ? haPhoto(['4% 30%', '78% 44%'][index], '暖光中的旧纸与门', 'ha-theme-sheet-photo') : '<span class="ha-theme-sheet-paper" aria-hidden="true"></span>'}
              <span class="ha-theme-sheet-no">${String(index + 1).padStart(2, '0')} / ${escapeHtml(theme.en)}</span>
            </a>
            <div class="ha-theme-sheet-copy">
              <h3>${escapeHtml(theme.name)}</h3>
              <p>${escapeHtml(theme.desc)}</p>
              <ol>${works.map((work) => `<li><a href="${workHref(work)}">${escapeHtml(displayTitle(work))}</a><span>${escapeHtml(work.form)}</span></li>`).join('')}</ol>
              <span class="ha-theme-sheet-count">${works.length} 首作品 <i>↗</i></span>
            </div>
          </article>`;
        }).join('')}
      </div>
    </section>`;
  }

  function renderCollections() {
    return `<section class="ha-view-section ha-collections-view">
      <div class="ha-view-section-head">
        <div><p class="ha-overline">COLLECTIONS / PRIVATE EDITIONS</p><h2>个人诗集</h2><p>从一册的第一首读起，或直接翻到感兴趣的篇目。</p></div>
        <span class="ha-view-section-count">${COLLECTIONS.length} 本 · HAND BOUND</span>
      </div>
      <div class="ha-collection-shelf">
        ${COLLECTIONS.map((collection, index) => `<article class="ha-collection-sheet ha-collection-sheet--${index + 1}">
          <div class="ha-collection-cover">
            <span>NO. ${String(index + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(collection.name)}</h3>
            <em>${escapeHtml(collection.en)}</em>
            <small>${collection.works.length} 首</small>
          </div>
          <div class="ha-collection-copy">
            <p>${escapeHtml(collection.desc)}</p>
            <ol>${collection.works.map((id, i) => {
              const work = workById(id);
              return work ? `<li><span>${String(i + 1).padStart(2, '0')}</span><a href="${workHref(work)}">${escapeHtml(displayTitle(work))}</a><em>${escapeHtml(work.form)}</em></li>` : '';
            }).join('')}</ol>
          </div>
        </article>`).join('')}
      </div>
    </section>`;
  }

  function renderCapsules() {
    const capsuleWorks = WORKS.filter((work) => work.capsule);
    const work = capsuleWorks[0];
    if (!work) return `<section class="ha-view-section"><p class="empty-state">还没有时间胶囊。</p></section>`;
    const title = work.capsule.showTitle ? displayTitle(work) : '封存中的作品';
    return `<section class="ha-view-section ha-capsule-view">
      <div class="ha-capsule-view-copy">
        <p class="ha-overline">CAPSULES / LETTERS TO LATER</p>
        <h2>把一页诗，<br>交给未来。</h2>
        <p>Archive 不是结束。你可以把一件作品封存起来，在约定的日期重新打开。标题是否公开，由你决定。</p>
        <span class="ha-capsule-rule"></span>
        <dl><div><dt>封存中</dt><dd>1 枚</dd></div><div><dt>正文</dt><dd>完全遮蔽</dd></div><div><dt>标题</dt><dd>不公开</dd></div></dl>
        <button class="button button--outline" type="button" data-capsule-open="${work.id}">提前开启</button>
      </div>
      <div class="ha-capsule-view-object">
        <article class="ha-envelope ha-envelope--large">
          <span class="ha-envelope-thread" aria-hidden="true"></span>
          <span class="ha-envelope-wax" aria-hidden="true">✦</span>
          <span class="ha-envelope-kicker">SEALED / PRIVATE</span>
          <strong>${escapeHtml(title)}</strong>
          <span>开启于 ${dateShort(work.capsule.openAt)}</span>
          <small>正文与版本在开启日前保持封存。</small>
          <span class="ha-capsule-object-label">NO. 021 / TIME CAPSULE</span>
        </article>
        <p class="ha-capsule-footnote">示例胶囊 · 提前开启只做确认演示，不会真正打开或保存。</p>
      </div>
    </section>`;
  }

  function renderNotBuilt() {
    return `<section class="view">
      <p class="empty-state"><strong>这页还没有档案。</strong>返回作品浏览，或打开另一首诗。</p>
      <a class="button button--outline" href="archive.html">回到档案馆</a>
    </section>`;
  }

  function renderWorkDetail(work) {
    const sealed = isSealed(work);
    const version = currentVersion(work);
    const pair = pairWork(work);
    const title = displayTitle(work);
    const themeLinks = work.themes.map((id) => `<a class="text-link" href="${viewHref('themes')}#theme-${id}">${themeName(id)}</a>`).join(' / ');
    const collectionLinks = work.collections.map((id) => `<a class="text-link" href="${viewHref('collections')}">${collectionName(id)}</a>`).join(' / ');

    const poem = sealed
      ? `<div class="ha-sealed-sheet">
          <span class="ha-sealed-kicker">SEALED / PRIVATE</span>
          <h2>封存中的作品</h2>
          <p>时间胶囊开启前，正文与版本都不出现在这里。</p>
          <span class="ha-sealed-date">开启日 ${dateShort(work.capsule.openAt)}</span>
          <span class="ha-sealed-wax" aria-hidden="true">✦</span>
        </div>`
      : `<div class="poem-display">${(version?.stanzas || []).map((stanza) => `<p class="poem-stanza">${stanza.map((line) => `<span>${escapeHtml(line)}</span>`).join('')}</p>`).join('')}</div>`;

    const story = work.story && !sealed
      ? `<details class="story-block ha-story"><summary>创作故事 <span>STORY / PRIVATE</span></summary><p class="story-copy">${escapeHtml(work.story)}</p></details>`
      : '';

    return `<article class="work-page ha-work-page">
      <div class="ha-work-topline">
        <a class="work-back ha-back" href="archive.html">← 档案馆</a>
        <span>FOLIO ${String(work.slot).padStart(2, '0')} / PRIVATE COLLECTION</span>
      </div>

      <header class="ha-work-header">
        <div class="ha-work-title-block">
          <p class="work-kicker">${escapeHtml(work.slot === 1 ? 'I' : 'II')} / ${escapeHtml(work.form)} · ${escapeHtml(work.currentVersionId)}</p>
          <h1 class="work-detail-title">${escapeHtml(title)}</h1>
          <div class="work-detail-meta">
            <span>${escapeHtml(dateShort(work.createdAt))}</span>
            <span>当前 ${escapeHtml(work.currentVersionId)}</span>
            <span>${pair ? '同源双诗' : '单首作品'}</span>
            <span class="accent">私密</span>
          </div>
        </div>
        <span class="ha-work-stamp" aria-hidden="true">PRIVATE<br>ARCHIVE</span>
      </header>

      <div class="ha-work-desk">
        <div class="ha-work-poem-wrap">
          <div class="poem-paper ha-poem-paper">
            <span class="ha-paper-clip" aria-hidden="true"></span>
            <div class="ha-poem-head">
              <span>No. ${String(17 + WORKS.indexOf(work)).padStart(3, '0')}</span>
              <span>${escapeHtml(work.form)} / ${dateShort(work.archivedAt)}</span>
            </div>
            ${poem}
            <div class="ha-poem-foot">
              <span>《${escapeHtml(version?.title || work.title)}》</span>
              <span>${escapeHtml(work.currentVersionId)} · CURRENT</span>
            </div>
            <span class="ha-paper-tape" aria-hidden="true"></span>
          </div>
          ${sealed ? '' : story}
        </div>

        <aside class="work-aside ha-work-aside">
          <figure class="ha-work-photo">${haPhoto('66% 46%', '门与暖光')}</figure>
          <span class="ha-work-card-stamp" aria-hidden="true">No. ${String(17 + WORKS.indexOf(work)).padStart(3, '0')}</span>
          <p class="aside-label">ARCHIVE NOTE</p>
          <dl class="aside-facts">
            <div><dt>形式</dt><dd>${escapeHtml(work.form)}</dd></div>
            <div><dt>创作</dt><dd>${escapeHtml(dateShort(work.createdAt))}</dd></div>
            <div><dt>入档</dt><dd>${escapeHtml(dateShort(work.archivedAt))}</dd></div>
            <div><dt>可见性</dt><dd class="gold">私密</dd></div>
            ${work.capsule ? `<div><dt>时间胶囊</dt><dd>${sealed ? `封存至 ${dateShort(work.capsule.openAt)}` : '已开启'}</dd></div>` : ''}
          </dl>
          ${pair ? `<div class="pair-link"><span>同源双诗</span><a href="${workHref(pair)}">《${escapeHtml(displayTitle(pair))}》 →</a></div>` : ''}
          <div class="aside-facts">
            <div><dt>主题</dt><dd>${themeLinks}</dd></div>
            <div><dt>诗集</dt><dd>${collectionLinks}</dd></div>
          </div>
          <p class="aside-note">示例手稿 · 供试读和查看修订过程，不会改动你的作品。</p>
        </aside>
      </div>

      ${sealed ? `<section class="version-block ha-version-block"><div class="version-head"><h2>版本脊</h2><p>开启后可见</p></div><p class="version-empty">时间胶囊开启前，版本历史也保持封存。</p></section>` : renderVersionBlock(work)}
    </article>`;
  }

  function renderVersionBlock(work) {
    return `<section class="version-block ha-version-block">
      <div class="version-head">
        <h2>版本脊</h2>
        <p>普通修改沿主线；恢复记录会留下来源。完整演化树将在后续阶段展开。</p>
      </div>
      <div class="version-body">
        <ol class="version-spine">
          ${work.versions.map((version) => `<li class="version-item ${version.id === work.currentVersionId ? 'is-current' : ''}">
            <button class="version-row" type="button" data-version-view="${version.id}" aria-label="查看 ${version.id} ${version.operation}">
              <span class="version-id">${escapeHtml(version.id)}</span>
              <span class="version-label">${escapeHtml(version.operation)}${version.id === work.currentVersionId ? '<em>当前版本</em>' : `<em>${escapeHtml(version.title)}</em>`}</span>
              <time class="version-time">${timeOnly(version.createdAt)}</time>
            </button>
            <label class="version-pick"><input type="checkbox" data-version-pick="${version.id}" aria-label="选择 ${version.id} 用于对比">对比</label>
          </li>`).join('')}
        </ol>
        <div class="version-tools">
          <p>勾选两个版本，查看完整标题、形式和正文。当前版本也可与任一早稿对照。</p>
          <button class="button button--outline" type="button" id="compare-versions" disabled>对比选中版本</button>
        </div>
      </div>
    </section>`;
  }

  function homeRecent(limit = 3) {
    return [...WORKS]
      .sort((a, b) => new Date(b.archivedAt) - new Date(a.archivedAt))
      .slice(0, limit);
  }

  function homeVersion(work) {
    return currentVersion(work);
  }

  function homeQuote(work) {
    if (isSealed(work)) return '正文在胶囊开启前保持封存。';
    const lines = homeVersion(work)?.stanzas?.flat?.() || [];
    return lines.slice(0, 3).map((line) => escapeHtml(line)).join('<br>');
  }

  function homeRecentCard(work, index, variant) {
    const sealed = isSealed(work);
    const version = homeVersion(work);
    return `<a class="hp-recent-card hp-recent-card--${variant}${sealed ? ' is-sealed' : ''}" href="${workHref(work)}">
      <span class="hp-recent-index">${String(index + 1).padStart(2, '0')}</span>
      <span class="hp-recent-date">${dateShort(work.archivedAt)}</span>
      <span class="hp-recent-form">${escapeHtml(work.form)}</span>
      <h3>${escapeHtml(displayTitle(work))}</h3>
      <p class="hp-recent-quote">${homeQuote(work)}</p>
      <span class="hp-recent-foot"><span>当前 ${escapeHtml(work.currentVersionId)}</span><span>${pairWork(work) ? '同源' : '单首'} · ${escapeHtml(themeName(work.themes[0]))}</span></span>
    </a>`;
  }

  function homeLedgerEvents() {
    return WORKS.map((work) => {
      const version = homeVersion(work);
      return {
        work,
        version,
        date: version?.createdAt || work.createdAt,
        operation: version?.operation || '初稿',
      };
    }).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
  }

  function homeThemeCollage() {
    return `<div class="hp-theme-collage">
      ${THEMES.slice(0, 4).map((theme, index) => {
        const works = theme.works.map(workById).filter(Boolean);
        const first = works[0];
        return `<a class="hp-theme hp-theme--${index + 1}" href="${viewHref('themes')}#theme-${theme.id}">
          <span class="hp-theme-no">${String(index + 1).padStart(2, '0')} / ${escapeHtml(theme.en)}</span>
          <h3>${escapeHtml(theme.name)}</h3>
          <p>${escapeHtml(theme.desc)}</p>
          ${first ? `<span class="hp-theme-quote">“${homeQuote(first).replaceAll('<br>', ' / ')}”</span>` : ''}
          <span class="hp-theme-count">${works.length} 首 <i>↗</i></span>
        </a>`;
      }).join('')}
    </div>`;
  }

  function homeBook(collection, index) {
    return `<a class="hp-book hp-book--${index + 1}" href="${viewHref('collections')}">
      <span class="hp-book-no">${String(index + 1).padStart(2, '0')}</span>
      <span class="hp-book-en">${escapeHtml(collection.en)}</span>
      <h3>${escapeHtml(collection.name)}</h3>
      <p>${escapeHtml(collection.desc)}</p>
      <span class="hp-book-count">${collection.works.length} 首 <i>↗</i></span>
    </a>`;
  }

  function homeCapsuleBlock() {
    const work = WORKS.find((item) => item.capsule && isSealed(item));
    if (!work) return '';
    const title = work.capsule.showTitle ? displayTitle(work) : '封存中的作品';
    return `<section class="hp-capsule" id="capsules">
      <div class="hp-capsule-copy">
        <p class="hp-section-kicker">06 · TIME CAPSULE</p>
        <h2>把一页诗，<br>交给未来。</h2>
        <p>Archive 不是结束。你可以把一件作品封存起来，在约定的日期重新打开。标题是否公开，由你决定。</p>
        <a class="hp-text-link" href="${viewHref('capsules')}">查看时间胶囊 →</a>
      </div>
      <div class="hp-envelope" aria-label="封存中的时间胶囊">
        <span class="hp-envelope-thread" aria-hidden="true"></span>
        <span class="hp-wax"></span>
        <span class="hp-envelope-kicker">SEALED / PRIVATE</span>
        <strong>${escapeHtml(title)}</strong>
        <span class="hp-envelope-date">开启日 ${dateShort(work.capsule.openAt)}</span>
        <span class="hp-envelope-note">正文与版本在开启日前保持封存。</span>
      </div>
    </section>`;
  }

  function haPhoto(position, alt, extra = '') {
    return `<span class="ha-photo ${extra}" aria-hidden="true"><img src="night-folio.webp" alt="${escapeHtml(alt)}" width="1122" height="1402" loading="lazy" style="object-position:${position}"></span>`;
  }

  function haHomePhoto(src, alt, extra = '', position = '50% 50%') {
    return `<span class="ha-photo ${extra}" aria-hidden="true"><img src="${encodeURIComponent(src)}" alt="${escapeHtml(alt)}" width="498" height="292" loading="eager" style="object-position:${position}"></span>`;
  }

  function haRecentCard(work, index, image) {
    const sealed = isSealed(work);
    return `<a class="ha-recent-card ha-recent-card--${index + 1}${sealed ? ' is-sealed' : ''}" href="${workHref(work)}">
      ${haHomePhoto(image, '与作品对应的档案照片', 'ha-recent-photo')}
      <span class="ha-recent-label">
        <span class="ha-recent-no">No. ${String(17 + index).padStart(3, '0')}</span>
        <strong>${escapeHtml(displayTitle(work))}</strong>
        <span class="ha-recent-meta">${escapeHtml(work.currentVersionId)} · ${dateShort(work.archivedAt)}</span>
      </span>
    </a>`;
  }

  function haThemeCover(theme, index) {
    const works = theme.works.map(workById).filter(Boolean);
    const image = index === 1 ? HOME_PHOTOS.themeRoom : null;
    return `<a class="ha-theme-cover ha-theme-cover--${index + 1}" href="${viewHref('themes')}#theme-${theme.id}">
      ${image ? haHomePhoto(image, '旧房间里的一盏灯', 'ha-theme-photo') : '<span class="ha-theme-paper" aria-hidden="true"></span>'}
      <span class="ha-theme-caption">
        <strong>${escapeHtml(theme.name)}</strong>
        <span>${works.length} 首</span>
      </span>
    </a>`;
  }

  function haBook(collection, index) {
    return `<a class="ha-book ha-book--${index + 1}" href="${viewHref('collections')}" aria-label="${escapeHtml(collection.name)}，${collection.works.length} 首">
      <span class="ha-book-spine">${escapeHtml(collection.en)}</span>
      <span class="ha-book-title">${escapeHtml(collection.name)}</span>
      <span class="ha-book-count">${collection.works.length} 首</span>
    </a>`;
  }

  function renderHome() {
    const counts = {
      works: WORKS.length,
      themes: THEMES.length,
      collections: COLLECTIONS.length,
      capsules: WORKS.filter((work) => work.capsule).length,
    };
    const portal = WORKS.find((work) => work.id === 'homecoming') || WORKS[0];
    const portalVersion = homeVersion(portal);
    const feature = WORKS.find((work) => work.id === 'corridor') || WORKS[1];
    const featureVersion = homeVersion(feature);
    const recent = homeRecent(3);
    const ledger = homeLedgerEvents();
    const capsule = WORKS.find((work) => work.capsule && isSealed(work));

    return `<div class="ha-home">
      <section class="ha-hero" aria-labelledby="ha-home-title">
        <div class="ha-hero-left">
          <p class="ha-overline">PRIVATE EDITIONS　/　私人手稿</p>
          <h1 class="ha-title" id="ha-home-title"><span><i>The</i> Afterlight</span><span>Archive</span></h1>
          <p class="ha-cn"><span>灯下</span>档案馆</p>
          <p class="ha-intro">有些话，当时只写到一半。<br>翻回那一页，看看今天会怎么写。</p>
          <a class="open-file" href="#saved-works">我的作品 <span>重读与修订　↓</span></a><div class="ha-stats">
            <span><strong>${counts.works}</strong>首作品</span>
            <span><strong>${counts.themes}</strong>个主题</span>
            <span><strong>${counts.collections}</strong>本诗集</span>
            <span><strong>${counts.capsules}</strong>枚胶囊</span>
          </div>
          <p class="ha-private-note"><span aria-hidden="true">✦</span> 私人档案 · 默认仅自己可见</p>
        </div>

        <div class="ha-collage" aria-label="一份被收藏的诗歌档案：旧照片、手稿、档案卡与封蜡">
          <span class="ha-back-sheet" aria-hidden="true"></span>
          <span class="hx-envelope-back" aria-hidden="true"></span>
          <figure class="ha-photo-frame hx-hero-photo">${haHomePhoto(HOME_PHOTOS.hero, '灯下书桌上的手稿、信封与封蜡')}<span class="ha-photo-tape" aria-hidden="true"></span><span class="hx-photo-stamp" aria-hidden="true">ARCHIVE<br>01</span></figure>
          <span class="hx-hero-record" aria-hidden="true"><b>INDEX / 017</b><i></i><i></i><i></i><em>PRIVATE COLLECTION</em></span>

          <article class="ha-manuscript">
            <span class="ha-clip" aria-hidden="true"></span>
            <span class="ha-torn-edge" aria-hidden="true"></span>
            <span class="hx-index-tab" aria-hidden="true">017</span>
            <div class="ha-manuscript-top">
              <span>No. 017</span>
              <span>PRIVATE / V${escapeHtml(portal.currentVersionId.replace('v', ''))}</span>
            </div>
            <h2>${escapeHtml(displayTitle(portal))}</h2>
            <p class="ha-manuscript-poem">${(portalVersion?.stanzas || []).map((stanza) => stanza.map((line) => escapeHtml(line)).join('<br>')).join('<br><br>')}</p>
            <p class="ha-manuscript-note"><span>MARGINALIA</span> 写于末班车之后，门开着，灯还没有亮。</p>
            <div class="ha-manuscript-foot">
              <span>${escapeHtml(portal.form)} · ${dateShort(portal.archivedAt)}</span>
              <a href="${workHref(portal)}">打开这一页 →</a>
            </div>
            <span class="ha-wax" aria-hidden="true">✦</span>
          </article>

          <svg class="ha-sprig" viewBox="0 0 130 230" aria-hidden="true">
            <g fill="none" stroke="#b49a75" stroke-width="1.1" stroke-linecap="round">
              <path d="M78 225 C69 172 62 111 48 55"/>
              <path d="M72 186 C58 174 48 160 45 143"/>
              <path d="M67 150 C81 138 91 123 94 105"/>
              <path d="M60 112 C48 101 43 88 43 73"/>
            </g>
            <g fill="#c8b191" opacity=".72">
              <ellipse cx="44" cy="139" rx="9" ry="3.1" transform="rotate(42 44 139)"/>
              <ellipse cx="91" cy="111" rx="9" ry="3.1" transform="rotate(-37 91 111)"/>
              <ellipse cx="44" cy="77" rx="8" ry="2.8" transform="rotate(35 44 77)"/>
              <ellipse cx="53" cy="58" rx="7" ry="2.6" transform="rotate(48 53 58)"/>
              <circle cx="47" cy="48" r="3.5"/><circle cx="55" cy="44" r="2.8"/><circle cx="41" cy="42" r="2.5"/>
            </g>
          </svg>

          <div class="ha-file-card">
            <span>Poem Archive</span>
            <strong>No. 017</strong>
            <span>Form: ${escapeHtml(portal.form)}</span>
            <span>${escapeHtml(portal.currentVersionId)} (Current)</span>
            <span>${dateShort(portal.archivedAt)}</span>
          </div>

          <span class="ha-paper-scrap" aria-hidden="true"><i>COLLECTED</i> 2026.12.08</span>
          <span class="ha-tape ha-tape--one" aria-hidden="true"></span>
          <span class="ha-tape ha-tape--two" aria-hidden="true"></span>
          <span class="ha-hairline" aria-hidden="true"></span>
        </div>

        <nav class="ha-hero-index" aria-label="档案馆快捷入口">
          <div class="contents-head"><span class="hx-nav-label">馆内索引</span><i>Contents</i></div>
          ${VIEWS.map(({id, en, title}, i) => `<a href="${viewHref(id)}" data-shelf="${id}">
            <i>0${i+1}</i><span><strong>${title}</strong><em lang="en">${en}</em><small>${['重读原作，查看每一次修改','按日期找回写过的诗','从雨、夜晚等意象找到相关作品','按编排顺序，读完整本诗集','查看封存的诗和开启日期'][i]}</small></span><b aria-hidden="true">↗</b>
          </a>`).join('')}
          <p class="sample-key">主题、诗集与时间胶囊展示示例馆藏</p>
        </nav>
      </section>

      <section class="ha-featured" id="featured">
        <div class="ha-featured-main">
          <div class="ha-section-label"><span>FEATURED WORK</span><em>本月精选</em></div>
          <div class="ha-featured-layout">
            <figure class="ha-featured-photo">${haHomePhoto(HOME_PHOTOS.featured, '旧窗、树影与窗台上的花')}<span class="hx-feature-label">PLATE 04 / 2026</span></figure>
            <span class="hx-feature-stamp" aria-hidden="true">SELECTED<br>FOLIO</span>
            <div class="ha-featured-copy">
              <span class="ha-featured-meta">同源双诗 · ${escapeHtml(feature.currentVersionId)} · ${dateShort(feature.createdAt)}</span>
              <h2>${escapeHtml(displayTitle(feature))}</h2>
              <p>${homeQuote(feature).replaceAll('<br>', '<br>')}</p>
              <a class="ha-read-link" href="${workHref(feature)}">阅读完整作品 <span>→</span></a>
            </div>
          </div>
        </div>

        <div class="ha-recent" id="recent">
          <div class="ha-panel-head">
            <div><span>RECENTLY ARCHIVED</span><h2>最近入档</h2></div>
            <a href="${viewHref('works')}">查看全部 →</a>
          </div>
          <div class="ha-recent-stack">
            ${recent.map((work, index) => haRecentCard(work, index, [HOME_PHOTOS.recentLetter, HOME_PHOTOS.recentTree, HOME_PHOTOS.recentRain][index])).join('')}
          </div>
          <span class="hx-recent-tab" aria-hidden="true">NEW ACCESSIONS<br>NO. 03</span>
        </div>
      </section>

      <section class="ha-board" aria-label="档案索引">
        <div class="ha-board-item ha-board-item--timeline" id="timeline">
          <div class="ha-board-label">
            <span>TIMELINE / 03</span>
            <h2>时间轴</h2>
            <a href="${viewHref('timeline')}">进入 →</a>
          </div>
          <div class="ha-timeline-note">
            <span class="hx-timeline-clip" aria-hidden="true"></span>
            <span class="hx-timeline-tab" aria-hidden="true">2026 / WINTER</span>
            <header><span>THE AFTERLIGHT ARCHIVE</span><span>2026</span></header>
            <ol class="ha-timeline-list">
              ${ledger.slice(0, 4).map((event, index) => `<li>
                <span class="ha-timeline-dot" aria-hidden="true"></span>
                <time>${dateShort(event.date)}</time>
                <a href="${workHref(event.work)}">${escapeHtml(displayTitle(event.work))}${pairWork(event.work) ? ' · 双诗' : ''}</a>
                <span>${escapeHtml(event.work.currentVersionId)}</span>
              </li>`).join('')}
            </ol>
            <span class="ha-timeline-stamp" aria-hidden="true">PRIVATE<br>ARCHIVE</span>
            <a class="ha-note-link" href="${viewHref('timeline')}">进入时间线 →</a>
          </div>
        </div>

        <div class="ha-board-item ha-board-item--themes" id="themes">
          <div class="ha-board-label">
            <span>THEMES / 04</span>
            <h2>主题收藏</h2>
            <a href="${viewHref('themes')}">浏览全部 →</a>
          </div>
          <div class="ha-theme-scatter">${THEMES.map(haThemeCover).join('')}</div>
          <span class="hx-theme-note" aria-hidden="true">4 COVERS / PRIVATE</span>
        </div>

        <div class="ha-board-item ha-board-item--collections" id="collections">
          <div class="ha-board-label">
            <span>COLLECTIONS / 05</span>
            <h2>诗集</h2>
            <a href="${viewHref('collections')}">进入 →</a>
          </div>
          <div class="ha-book-shelf">
            <span class="hx-collection-photo">${haHomePhoto(HOME_PHOTOS.collections, '旧诗集、布面书脊与干燥花')}</span>
            <a class="ha-book-front" href="${viewHref('collections')}" aria-label="进入诗集：夜行记">
              <span>PRIVATE EDITIONS</span>
              <strong>夜行记</strong>
              <em>A NIGHT JOURNEY</em>
              <i aria-hidden="true">✦</i>
            </a>
            ${COLLECTIONS.slice(1).map(haBook).join('')}
          </div>
          <span class="hx-book-note" aria-hidden="true">HAND BOUND / 03</span>
        </div>

        <div class="ha-board-item ha-board-item--capsule" id="capsules">
          <div class="ha-board-label">
            <span>CAPSULES / 06</span>
            <h2>时间胶囊</h2>
            <a href="${viewHref('capsules')}">查看 →</a>
          </div>
          ${capsule ? `<div class="hx-capsule-wrap">
            <span class="hx-capsule-box" aria-hidden="true"></span>
            <div class="hx-capsule-photo">
              ${haHomePhoto(HOME_PHOTOS.capsule, '用棉线与封蜡封存的档案信封')}
              <span class="hx-capsule-shade" aria-hidden="true"></span>
              <span class="hx-capsule-kicker">SEALED / PRIVATE</span>
              <strong>封存中的作品</strong>
              <span class="hx-capsule-date">开启于 ${dateShort(capsule.capsule.openAt)}</span>
              <small>正文与版本保持遮蔽</small>
            </div>
            <span class="hx-capsule-tag" aria-hidden="true">NO. 021 / NOT YET</span>
          </div>` : ''}
        </div>
      </section>

      <section class="ha-closing">
        <span class="hx-closing-photo">${haHomePhoto(HOME_PHOTOS.closing, '树影落在旧纸与照片边缘')}</span>
        <span class="ha-closing-mark" aria-hidden="true">✦</span>
        <p>THE AFTERLIGHT ARCHIVE</p>
        <h2>把光留在行间，<br>也留在你回来的时候。</h2>
        <span>个人手稿保存在此浏览器中，示例馆藏独立展示。</span>
      </section>
    </div>`;
  }

  function renderView(viewId) {
    const view = VIEWS.find((item) => item.id === viewId) || VIEWS[0];
    const content = view.id === 'timeline' ? renderTimeline()
      : view.id === 'themes' ? renderThemes()
        : view.id === 'collections' ? renderCollections()
          : view.id === 'capsules' ? renderCapsules()
            : renderWorks();
    return `<section class="ha-view-head">
      <div>
        <a href="archive.html" class="return-index">←　灯下档案馆　/　馆内索引</a>
        <h1>${escapeHtml(view.title)} <span>${escapeHtml(view.en)}</span></h1>
        <p>${escapeHtml(view.desc)}</p>
      </div>
      ${tabs(view.id)}
    </section>
    <div class="ha-view-content">${content}</div>`;
  }

  function render() {
    const params = new URLSearchParams(window.location.search);
    const workId = params.get('work');
    const hasView = params.has('view');
    const viewId = params.get('view') || 'works';
    state.activeWork = workId ? workById(workId) : null;
    state.view = VIEWS.some((view) => view.id === viewId) ? viewId : 'works';

    if (state.activeWork) {
      app.innerHTML = renderWorkDetail(state.activeWork);
      bindWorkDetail(state.activeWork);
      if (isSealed(state.activeWork)) {
        document.title = '封存中的作品 · AI Poet Archive';
        return;
      }
      document.title = `${displayTitle(state.activeWork)} · AI Poet Archive`;
      return;
    }

    if (!hasView) {
      app.innerHTML = renderHome();
      document.title = 'AI Poet · The Afterlight Archive';
      bindCapsuleButtons();
      return;
    }

    app.innerHTML = renderView(state.view);
    document.title = `${VIEWS.find((view) => view.id === state.view)?.title || 'Archive'} · AI Poet Archive`;
    bindCapsuleButtons();
  }

  function selectedVersionIds() {
    return [...state.versionSelection];
  }

  function updateVersionSelection() {
    const boxes = $$('[data-version-pick]', app);
    boxes.forEach((box) => {
      const checked = state.versionSelection.includes(box.dataset.versionPick);
      box.checked = checked;
      box.disabled = state.versionSelection.length >= 2 && !checked;
    });
    const compare = $('#compare-versions', app);
    if (compare) compare.disabled = state.versionSelection.length !== 2;
  }

  function openVersionDialog(work, ids) {
    const versions = ids.map((id) => work.versions.find((version) => version.id === id)).filter(Boolean);
    if (!versions.length) return;
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    versionDialogTitle.textContent = versions.length > 1 ? '版本对比' : '版本查看';
    versionDialogSub.textContent = `${work.slot === 1 ? 'I' : 'II'} · 《${displayTitle(work)}》 · ${versions.length} 个版本`;
    versionDocs.dataset.count = String(versions.length);
    versionDocs.innerHTML = versions.map((version) => `<article class="version-doc">
      <header class="version-doc-head">
        <span class="version-doc-id">${escapeHtml(version.id)}</span>
        <span class="version-doc-op">${escapeHtml(version.operation)}</span>
        ${version.id === work.currentVersionId ? '<span class="version-doc-current">当前</span>' : ''}
        <time>${timeOnly(version.createdAt)}</time>
      </header>
      <h3>《${escapeHtml(version.title)}》</h3>
      <p class="version-doc-form">${escapeHtml(version.form)}</p>
      <div class="version-doc-body">${escapeHtml(poemText(version))}</div>
    </article>`).join('');
    if (!versionDialog.open) versionDialog.showModal();
    document.body.style.overflow = 'hidden';
    versionDialogClose.focus({ preventScroll: true });
  }

  function closeVersionDialog() {
    if (versionDialog.open) versionDialog.close();
  }

  function bindWorkDetail(work) {
    state.versionSelection = [];
    updateVersionSelection();
    $$('[data-version-view]', app).forEach((button) => {
      button.addEventListener('click', () => openVersionDialog(work, [button.dataset.versionView]));
    });
    $$('[data-version-pick]', app).forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.dataset.versionPick;
        if (input.checked) {
          if (state.versionSelection.length >= 2) {
            input.checked = false;
            return;
          }
          if (!state.versionSelection.includes(id)) state.versionSelection.push(id);
        } else {
          state.versionSelection = state.versionSelection.filter((item) => item !== id);
        }
        updateVersionSelection();
      });
    });
    const compare = $('#compare-versions', app);
    compare?.addEventListener('click', () => {
      if (state.versionSelection.length === 2) openVersionDialog(work, selectedVersionIds());
    });
  }

  function bindCapsuleButtons() {
    $$('[data-capsule-open]', app).forEach((button) => {
      button.addEventListener('click', () => openCapsuleDialog(button.dataset.capsuleOpen));
    });
  }

  function openCapsuleDialog(workId) {
    const work = workById(workId);
    if (!work?.capsule) return;
    state.capsuleWork = work;
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const title = work.capsule.showTitle ? `《${displayTitle(work)}》` : '这枚时间胶囊';
    capsuleDialogTitle.textContent = '提前开启？';
    capsuleDialogCopy.textContent = `${title} 原定在 ${dateShort(work.capsule.openAt)} 开启。提前开启需要你的明确确认；本页是设计原型，不会真正打开或保存。`;
    if (!capsuleDialog.open) capsuleDialog.showModal();
    document.body.style.overflow = 'hidden';
    capsuleDialogClose.focus({ preventScroll: true });
  }

  function closeCapsuleDialog() {
    if (capsuleDialog.open) capsuleDialog.close();
  }

  function onDialogClose(dialog) {
    if (dialog.open) return;
    document.body.style.overflow = '';
    const focus = state.lastFocus;
    state.lastFocus = null;
    if (focus?.isConnected) focus.focus({ preventScroll: true });
  }

  if (versionDialogClose) versionDialogClose.addEventListener('click', closeVersionDialog);
  versionDialog?.addEventListener('click', (event) => { if (event.target === versionDialog) closeVersionDialog(); });
  versionDialog?.addEventListener('close', () => onDialogClose(versionDialog));

  capsuleDialogClose?.addEventListener('click', closeCapsuleDialog);
  capsuleCancel?.addEventListener('click', closeCapsuleDialog);
  capsuleConfirm?.addEventListener('click', () => {
    closeCapsuleDialog();
    showToast('设计原型：没有真正开启时间胶囊。');
  });
  capsuleDialog?.addEventListener('click', (event) => { if (event.target === capsuleDialog) closeCapsuleDialog(); });
  capsuleDialog?.addEventListener('close', () => onDialogClose(capsuleDialog));

  searchOpen?.addEventListener('click', openSearch);
  saveOpen?.addEventListener('click', () => { const list=document.querySelector('#saved-works'); if(list.hidden)location.href='archive.html?view=works';else list.scrollIntoView(); });
  searchDialogClose?.addEventListener('click', closeSearch);
  searchDialog?.addEventListener('click', (event) => { if (event.target === searchDialog) closeSearch(); });
  searchDialog?.addEventListener('close', () => {
    document.body.style.overflow = '';
    searchOpen?.focus({ preventScroll: true });
  });
  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    renderSearchResults(searchInput.value);
  });
  searchInput?.addEventListener('input', () => renderSearchResults(searchInput.value));

  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    mast.classList.toggle('is-open', !open);
    menu.setAttribute('aria-expanded', String(!open));
    menu.textContent = open ? '目录' : '收起';
  });
  document.addEventListener('pointerdown', (event) => {
    if (!event.target.closest('.mast')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (searchDialog?.open) { closeSearch(); return; }
      if (versionDialog?.open) { closeVersionDialog(); return; }
      if (capsuleDialog?.open) { closeCapsuleDialog(); return; }
      if (mast?.classList.contains('is-open')) closeMenu();
    }
  });

  render();
})();
