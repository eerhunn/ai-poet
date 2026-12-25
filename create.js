(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const body = document.body;
  const mast = $('#mast');
  const menu = $('.menu-toggle');
  const nav = $('#navigation');
  const compact = window.matchMedia('(width < 768px)');
  const mobile = window.matchMedia('(width < 768px)');
  const sourceDrawer = window.matchMedia('(width >= 768px)');
  const phases = {
    draft: $('#draft'),
    composing: $('#composing'),
    studio: $('#studio'),
  };
  const phaseNum = $('#phase-num');
  const phaseName = $('#phase-name');

  const form = $('#brief-form');
  const inspiration = $('#inspiration');
  const startBtn = $('#start-btn');
  const sampleBtn = $('#use-sample');
  const optionsToggle = $('#options-toggle');
  const optionsPanel = $('#options-panel');
  const briefNote = $('#brief-note');
  const composeBrief = $('#compose-brief');
  const composeStatusText = $('#compose-status-text');
  const stopBtn = $('#stop-btn');

  const studio = $('#studio-shell');
  const poemsContainer = $('#poems');
  const stageModeNote = $('#stage-mode-note');
  const saveNote = $('#save-note');
  const reviseNote = $('#revise-note');
  const exportMenu = $('#export-menu');
  const exportTrigger = $('.export-trigger', exportMenu);
  const copyButtons = $$('[data-copy]');
  const downloadButtons = $$('[data-download]');
  const requiresTwo = $$('[data-requires-two]');
  const versionList = $('#version-list');
  const versionSummary = $('#version-summary');
  const versionScopeLabel = $('#version-scope-label');
  const versionScopeButtons = $$('[data-version-poem]');
  const versionEmpty = $('#version-empty');
  const compareVersionsBtn = $('#compare-versions');
  const versionNote = $('#version-note');
  const versionDialog = $('#version-dialog');
  const versionDialogTitle = $('#version-dialog-title');
  const versionDialogSub = $('#version-dialog-sub');
  const versionCompareGrid = $('#version-compare-grid');
  const versionDialogClose = $('#version-dialog-close');
  const sourceQuote = $('#source-quote');
  const briefQuote = $('#brief-strip-quote');
  const briefMeta = $('#brief-strip-meta');
  const metaMood = $('#meta-mood');
  const metaForm = $('#meta-form');
  const metaInnovation = $('#meta-innovation');
  const coreText = $('#core-text');
  const poemArea = $('#poem-area');
  const poemCards = $$('.poem-card');
  const lineToggles = $$('.line-toggle');
  const editContext = $('#edit-context');
  const reviseInput = $('#revise-input');
  const applyRevisionBtn = $('#apply-revision');
  const undoRevisionBtn = $('#undo-revision');

  const tabs = $$('.studio-tabs [role="tab"]');
  const backdrop = $('#drawer-backdrop');
  const toastEl = $('#toast');
  const closeSource = $('#close-source');
  const closeTools = $('#close-tools');
  const openSource = $('#open-source');
  const openTools = $('#open-tools');
  const openSourceButton = openSource;
  const intentDisplay = $('#intent-display');
  const intentEditor = $('#intent-editor');
  const intentInput = $('#intent-input');
  const intentEdit = $('#intent-edit');
  const intentSave = $('#intent-save');
  const intentCancel = $('#intent-cancel');
  const supplementOpen = $('#supplement-open');
  const supplementEditor = $('#supplement-editor');
  const supplementInput = $('#supplement-input');
  const supplementSave = $('#supplement-save');
  const supplementCancel = $('#supplement-cancel');

  let lastVersionFocus = null;

  const state = {
    phase: 'draft',
    locks: ['', ''],
    brief: '',
    mood: '',
    form: 'any',
    innovation: 'balanced',
    activePoem: 1,
    activeLine: null,
    lineMode: false,
    panelTrigger: null,
    toastTimer: null,
    generateTimer: null,
    resultMode: null,
    liveModel: '',
    abortRequested: false,
    poems: null,
    revisionBusy: false,
    undoSnapshot: null,
    versionHistory: [[], []],
    currentVersionId: [null, null],
    versionScopeIndex: 1,
    compareSelection: [],
    versionDialogIndex: null,
    versionDialogIds: [],
  };

  const formLabels = {
    any: 'AI 选择', classical: '中国古典诗词', aphoristic: '微型哲思诗',
    free: '自由诗',
    prose: '散文诗',
    haiku: '俳句',
    sonnet: '十四行诗',
  };
  const innovationLabels = {
    traditional: 'Traditional',
    balanced: 'Balanced',
    experimental: 'Experimental',
  };
  const poemNames = { 1: 'I', 2: 'II' };
  const apiFormLabels = {
    classical: '中国古典诗词', aphoristic: '微型哲思诗', free_verse: '自由诗',
    prose_poem: '散文诗',
    haiku: '俳句',
    sonnet: '十四行诗',
    free: '自由诗',
    prose: '散文诗',
  };

  const samples = {
    classical: ['夜渡', 'zh-Hans', ['潮平灯火远，','雨细渡船迟。','隔岸一声笛，','故园春尽时。']],
    haiku: ['春の駅', 'ja', ['春雨や','切符の裏に','母の文字']],
    prose: ['The Return Ticket', 'en', ['At the window I ask for a return. The clerk wants a date. Behind him a little fan turns its face from me, considers the wall, and turns back.']],
    free: ['末班车', 'zh-Hans', ['雨把站牌擦得很亮。','我没有走。'],['远处的车窗，','替我亮了一次。']],
    sonnet: ['At the Crossing', 'en',
      ['The ferry drags a seam across the bay,','A thread of silver through a coat of blue.','I watch the houses slowly slip away,','And count the windows I can see you through.'],
      ['A gull unbuttons evening from the mast,','The engines shake a coin loose in my sleeve.','How little freight is needed for the past,','How much of it we carry when we leave.'],
      ['But now the shore ahead begins to shine,','A child is waving from the farther pier.','For half a breath I take his hand for mine,','As if I had been waiting for me here.'],
      ['The ropes fall slack. I step into the rain,','The boat goes back across the bay again.']],
    aphoristic: ['迟到', 'zh-Hans', ['钟走得很准。','错过我的，是那一分钟。']]
  };
  function samplePair(settings, brief) {
    const chosen = settings.formValue.split(',').filter(key => key !== 'any');
    const pool = /春|冬|秋|夏|雪|花/.test(brief) ? ['haiku','classical'] :
      /时间|意义|生死|为何/.test(brief) ? ['aphoristic','sonnet'] : ['free','prose'];
    const pair = [...new Set([...chosen,...pool])].slice(0,2);
    return {core:'选读示例 · 等待与远行', poems:pair.map((form,i)=>{
      const [title,language,...stanzas] = samples[form];
      return {slot:i+1,form,title,language,stanzas:structuredClone(stanzas)};
    })};
  }

  function formLabel(value) {
    return apiFormLabels[value] || value || '自由诗';
  }

  function connectionStatus() {
    try {
      return window.AIPoetAI?.getStatus?.() || { state: 'disconnected', model: '', teacher: false };
    } catch {
      return { state: 'disconnected', model: '', teacher: false };
    }
  }

  function isLive() {
    return connectionStatus().state === 'connected';
  }

  function liveLabel(detail = '') {
    const status = connectionStatus();
    if (status.teacher) return '课程体验 · 已连接';
    return `AI 实时 · ${detail || status.model || '已连接模型'}`;
  }

  function showToast(message) {
    if (!toastEl) return;
    clearTimeout(state.toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    state.toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3600);
  }

  function setPhase(next) {
    state.phase = next;
    Object.entries(phases).forEach(([name, section]) => {
      if (section) section.hidden = name !== next;
    });
    body.dataset.phase = next;
    window.scrollTo({top:0,behavior:'instant'});
    const labels = {
      draft: ['01', '表达'],
      composing: ['02', '成诗'],
      studio: ['03', '润色'],
    };
    const [num, name] = labels[next];
    phaseNum.textContent = num;
    phaseName.textContent = name;
    closeDrawers(false);
    if (next === 'studio') {
      setMobileView('poems');
      setLineMode(false);
      window.setTimeout(() => {
        $('#poem-one-title')?.focus({ preventScroll: true });
      }, 120);
    }
    if (next === 'draft') {
      closeMenu();
    }
    updateModeLabels();
  }

  function updateStartState() {
    const hasText = inspiration.value.trim().length > 0;
    const status = connectionStatus();
    const live = status.state === 'connected';
    const model = status.model || '已连接模型';
    startBtn.disabled = !hasText;

    if (!hasText) {
      briefNote.textContent = live
        ? `${liveLabel(model)}。写下一句开始。`
        : '体验模式 · 写下一句，查看所选诗体的示例。';
    } else if (inspiration.value.trim().length < 10) {
      briefNote.textContent = live
        ? (status.teacher ? '课程体验 · 已连接。将发送到阿里云百炼生成。' : `AI 实时 · 将调用 ${model}。`)
        : '体验模式 · 将展示诗体示例，不调用 AI。';
    } else {
      briefNote.textContent = live
        ? (status.teacher ? '课程体验 · 已连接。将发送到阿里云百炼生成。' : `AI 实时 · 将使用 ${model} 生成。`)
        : '体验模式 · 诗体示例，不调用 AI。';
    }
  }

  function updateModeLabels() {
    const status = connectionStatus();
    const live = status.state === 'connected';
    const model = status.model || '已连接模型';

    document.body.dataset.creationMode = live ? 'live' : 'demo';

    if (state.phase === 'studio' && state.resultMode) {
      if (state.resultMode === 'live') {
        stageModeNote.textContent = live
          ? liveLabel(state.liveModel || model)
          : '上次 AI 生成 · 已断开；下一次为体验示例';
      } else {
        stageModeNote.textContent = live
          ? '体验示例 · 下一次生成使用 AI'
          : '体验模式 · 诗体示例';
      }
    } else {
      stageModeNote.textContent = live
        ? liveLabel(model)
        : '体验模式 · 诗体示例';
    }

    const noteMode = state.resultMode || (live ? 'live' : 'demo');
    saveNote.textContent = noteMode === 'live'
      ? `${status.teacher ? '课程体验' : 'AI 实时'} · 点击归档保存作品与修订历史`
      : '体验模式 · 点击归档保存作品与修订历史';

    if (reviseNote) {
      reviseNote.textContent = noteMode === 'live'
        ? '整首修改会替换当前选中的这一首；另一首保持不变。'
        : '可以直接编辑文字。连接模型后可用自然语言修改。';
    }

    updateStartState();
  }

  function clonePoem(poem) {
    return JSON.parse(JSON.stringify(poem));
  }

  function updateFormMeta() {
    const first = state.poems?.[0];
    const firstForm = first?.form ? state.poems.map(p=>formLabel(p.form)).join(' / ') : (formLabels[state.form] || '自由诗');
    metaForm.textContent = firstForm;
    briefMeta.textContent = `${state.mood || '未命名'} · ${firstForm} · ${innovationLabels[state.innovation] || 'Balanced'}`;
  }

  function renderPoemCards(poemList, options = {}) {
    state.poems = poemList;
    poemsContainer.dataset.count = String(poemList.length);

    poemCards.forEach((card, cardIndex) => {
      const number = Number(card.dataset.poem);
      const poem = poemList.find((item) => Number(item.slot) === number) || poemList[cardIndex];
      card.dataset.form = poem?.form || '';
      const context=[state.brief,state.mood,poem?.title,...(poem?.stanzas.flat()||[])].join(' ');
      card.dataset.tone=/雪|霜|冬|寒|snow/i.test(context)?'snow':/日落|黄昏|夕阳|暮|阳光|火|sunset/i.test(context)?'amber':/春|花|草|叶|森林|green/i.test(context)?'leaf':/雨|夜|海|潮|rain|sea/i.test(context)?'rain':'ink';
      const body = $('.poem-body', card);
      const toggle = $('.line-toggle', card);
      const title = $(`#poem-${number === 1 ? 'one' : 'two'}-title`);
      const form = $(`#poem-${number === 1 ? 'one' : 'two'}-form`);

      if (!poem || !body) {
        card.hidden = true;
        if (toggle) toggle.hidden = true;
        return;
      }

      card.hidden = false;
      if (toggle) toggle.hidden = false;
      if (title) title.textContent = poem.title || '无题';
      if (form) form.textContent = formLabel(poem.form);
      body.lang = poem.language || 'zh-Hans';
      body.replaceChildren();

      const stanzas = Array.isArray(poem.stanzas)
        ? (Array.isArray(poem.stanzas[0]) ? poem.stanzas : [poem.stanzas])
        : [];
      let lineIndex = 0;
      stanzas.forEach((stanza, stanzaIndex) => {
        const lines = Array.isArray(stanza) ? stanza : [stanza];
        lines.forEach((line) => {
          const text = String(line ?? '').trim();
          if (!text) return;
          const lineEl = document.createElement('span');
          lineEl.className = 'line';
          lineEl.dataset.line = String(lineIndex);
          lineEl.style.setProperty('--line', Math.min(12,lineIndex));
          lineEl.textContent = text;
          lineIndex += 1;
          body.append(lineEl);
        });
        if (stanzaIndex < stanzas.length - 1) {
          const gap = document.createElement('span');
          gap.className = 'poem-gap';
          gap.setAttribute('aria-hidden', 'true');
          body.append(gap);
        }
      });
    });

    const secondPoem = poemList[1];
    $('#form-one').textContent = poemList[0]?.form ? formLabel(poemList[0].form) : (formLabels[state.form] || '自由诗');
    $('#form-two').textContent = secondPoem ? formLabel(secondPoem.form) : '—';
    const secondModeButton = $('.mode-btn[data-poem-target="2"]');
    if (secondModeButton) secondModeButton.hidden = !secondPoem;

    if (!options.preserveSelection || state.activePoem > poemList.length) state.activePoem = 1;
    state.activeLine = null;
    setLineMode(false);
    updateModeButtons(state.activePoem);
    editContext.textContent = `整首 ${poemNames[state.activePoem]} · 当前诗稿`;
    reviseInput.placeholder = '例如：更克制，保留雨的意象……';
    bindLineEvents();
    updateFormMeta();
    updateExportLabels();
  }

  function updateExportLabels() {
    const first = state.poems?.[0];
    const second = state.poems?.[1];
    const firstTitle = first?.title || '第一首';
    const secondTitle = second?.title || '第二首';
    const copyOne = $('#copy-one');
    const copyTwo = $('#copy-two');
    const downloadOne = $('#download-one');
    const downloadTwo = $('#download-two');
    const copyBoth = $('#copy-both');
    const downloadBoth = $('#download-both');

    if (copyOne) copyOne.textContent = `复制《${firstTitle}》`;
    if (copyTwo) copyTwo.textContent = `复制《${secondTitle}》`;
    if (downloadOne) downloadOne.textContent = `下载《${firstTitle}》TXT`;
    if (downloadTwo) downloadTwo.textContent = `下载《${secondTitle}》TXT`;
    if (copyBoth) copyBoth.textContent = '复制双诗';
    if (downloadBoth) downloadBoth.textContent = '下载双诗合集 TXT';

    requiresTwo.forEach((button) => {
      button.hidden = !second;
    });
  }

  function poemToText(poem) {
    const title = String(poem?.title || '无题').trim();
    const form = formLabel(poem?.form);
    const stanzas = Array.isArray(poem?.stanzas)
      ? poem.stanzas.map((stanza) => (Array.isArray(stanza) ? stanza : [stanza]))
      : [];
    const body = stanzas
      .map((stanza) => stanza.map((line) => String(line ?? '')).join('\n'))
      .join('\n\n');
    return `《${title}》\n${form}\n\n${body}`.trimEnd();
  }

  function safeFilePart(value) {
    const cleaned = String(value || '无题')
      .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-')
      .replace(/\s+/g, ' ')
      .replace(/[. ]+$/g, '')
      .trim()
      .slice(0, 60);
    return cleaned || '无题';
  }

  function getExportData(target) {
    const list = state.poems || [];
    if (!list.length) return null;
    if (target === 'both') {
      if (list.length < 2) return null;
      return {
        text: `${poemToText(list[0])}\n\n---\n\n${poemToText(list[1])}`,
        label: '双诗',
        filename: 'AI-Poet-双诗.txt',
      };
    }
    const poem = list[Number(target) - 1];
    if (!poem) return null;
    const title = String(poem.title || '无题').trim();
    return {
      text: poemToText(poem),
      label: title,
      filename: `AI-Poet-${safeFilePart(title)}.txt`,
    };
  }

  async function writeClipboard(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to the legacy path.
      }
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.append(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      textarea.remove();
    }
    return copied;
  }

  function closeExportMenu(restoreFocus = true) {
    if (exportMenu?.open) exportMenu.open = false;
    if (restoreFocus) exportTrigger?.focus({ preventScroll: true });
  }

  async function copyCurrent(target) {
    const data = getExportData(target);
    if (!data) {
      showToast('当前只有一首诗，双诗操作不可用。');
      return;
    }
    const copied = await writeClipboard(data.text);
    showToast(copied
      ? (target === 'both' ? '已复制双诗。' : `已复制《${data.label}》。`)
      : '复制失败，请手动选择文本。');
    closeExportMenu();
  }

  function downloadCurrent(target) {
    const data = getExportData(target);
    if (!data) {
      showToast('当前只有一首诗，双诗操作不可用。');
      return;
    }
    const blob = new Blob([data.text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = data.filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    showToast(`已下载 ${data.filename}。`);
    closeExportMenu();
  }

  function setRevisionBusy(busy) {
    state.revisionBusy = Boolean(busy);
    if (applyRevisionBtn) {
      applyRevisionBtn.disabled = state.revisionBusy;
      applyRevisionBtn.textContent = state.revisionBusy ? '修改中…' : '应用修改';
    }
    if (undoRevisionBtn) undoRevisionBtn.disabled = state.revisionBusy;
  }

  function versionOperationLabel(operation) {
    if (operation === 'manual') return '文字修改';
    if (operation === 'revision') return 'AI 修改';
    if (operation === 'restore') return '版本恢复';
    return '初稿';
  }

  function formatVersionTime(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '--:--';
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  }

  function versionStanzasText(version) {
    const stanzas = Array.isArray(version?.stanzas)
      ? version.stanzas.map((stanza) => (Array.isArray(stanza) ? stanza : [stanza]))
      : [];
    return stanzas.map((stanza) => stanza.map((line) => String(line ?? '')).join('\n')).join('\n\n');
  }

  function createVersionRecord(index, poem, operation, sourceVersionId = null) {
    const history = state.versionHistory[index] || (state.versionHistory[index] = []);
    const seq = history.length + 1;
    const record = {
      id: `v${seq}`,
      seq,
      title: String(poem?.title || '无题').trim(),
      form: String(poem?.form || 'free_verse').trim(),
      language: String(poem?.language || 'zh-Hans').trim(),
      stanzas: clonePoem(poem?.stanzas || []),
      slot: poem?.slot ?? index + 1,
      role: poem?.role || 'poem',
      createdAt: new Date().toISOString(),
      operation,
      sourceVersionId: sourceVersionId || state.currentVersionId[index] || null,
    };
    history.push(record);
    state.currentVersionId[index] = record.id;
    return record;
  }

  function initializeVersionHistory(poemList) {
    state.versionHistory = [[], []];
    state.currentVersionId = [null, null];
    state.compareSelection = [];
    state.versionScopeIndex = 1;
    poemList.forEach((poem, index) => createVersionRecord(index, poem, 'initial'));
    renderVersionPanel();
  }

  function updateVersionCompareState() {
    if (compareVersionsBtn) compareVersionsBtn.disabled = state.compareSelection.length !== 2;
    $$('.version-pick input', versionList).forEach((input) => {
      const checked = state.compareSelection.includes(input.dataset.versionPick);
      input.checked = checked;
      input.disabled = state.compareSelection.length >= 2 && !checked;
    });
  }

  function toggleVersionCompare(id, checked, input) {
    if (checked && state.compareSelection.length >= 2) {
      input.checked = false;
      return;
    }
    if (checked) {
      if (!state.compareSelection.includes(id)) state.compareSelection.push(id);
    } else {
      state.compareSelection = state.compareSelection.filter((item) => item !== id);
    }
    updateVersionCompareState();
  }

  function renderVersionPanel() {
    if (!versionList || !versionSummary) return;
    const count = state.poems?.length || 0;
    const activeIndex = count ? Math.max(0, Math.min((state.activePoem || 1) - 1, count - 1)) : 0;
    if (state.versionScopeIndex !== activeIndex + 1) {
      state.versionScopeIndex = activeIndex + 1;
      state.compareSelection = [];
    }
    if (!count) {
      versionSummary.textContent = '—';
      versionScopeLabel.textContent = '当前诗：—';
      versionList.replaceChildren();
      versionEmpty.hidden = false;
      compareVersionsBtn.disabled = true;
      return;
    }

    const poem = state.poems[activeIndex];
    const history = state.versionHistory[activeIndex] || [];
    const currentId = state.currentVersionId[activeIndex];
    versionScopeLabel.textContent = `当前诗：${poemNames[activeIndex + 1]} · 《${poem?.title || '无题'}》`;
    versionSummary.textContent = currentId || '—';
    versionNote.textContent = '归档时保存完整历史；从 Archive 可继续修订。';

    versionScopeButtons.forEach((button) => {
      const buttonIndex = Number(button.dataset.versionPoem);
      button.hidden = buttonIndex > count;
      button.classList.toggle('is-active', buttonIndex === activeIndex + 1);
      button.setAttribute('aria-pressed', String(buttonIndex === activeIndex + 1));
    });

    versionList.replaceChildren();
    history.slice().reverse().forEach((version) => {
      const item = document.createElement('li');
      item.className = 'version-item';

      const row = document.createElement('button');
      row.className = 'version-row';
      row.type = 'button';
      row.setAttribute('aria-label', `查看 ${version.id}，${versionOperationLabel(version.operation)}`);
      const id = document.createElement('span');
      id.className = 'version-id';
      id.textContent = version.id;
      const op = document.createElement('span');
      op.className = 'version-op';
      op.textContent = versionOperationLabel(version.operation);
      row.append(id, op);
      if (version.id === currentId) {
        const current = document.createElement('span');
        current.className = 'version-current';
        current.textContent = '当前';
        row.append(current);
      }
      const time = document.createElement('time');
      time.dateTime = version.createdAt;
      time.textContent = formatVersionTime(version.createdAt);
      row.append(time);
      row.addEventListener('click', () => openVersionDialog([version.id]));

      const pick = document.createElement('label');
      pick.className = 'version-pick';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.dataset.versionPick = version.id;
      input.checked = state.compareSelection.includes(version.id);
      input.disabled = state.compareSelection.length >= 2 && !input.checked;
      input.setAttribute('aria-label', `选择 ${version.id} 用于对比`);
      input.addEventListener('change', () => toggleVersionCompare(version.id, input.checked, input));
      pick.append(input, document.createTextNode('对比'));

      item.append(row, pick);
      versionList.append(item);
    });

    versionEmpty.hidden = history.length > 0;
    updateVersionCompareState();
  }

  function selectVersionPoem(index) {
    const count = state.poems?.length || 0;
    if (index < 0 || index >= count) return;
    setLineMode(false);
    state.activePoem = index + 1;
    state.activeLine = null;
    updateModeButtons(index + 1);
    editContext.textContent = `整首 ${poemNames[index + 1]} · 当前诗稿`;
    state.compareSelection = [];
    renderVersionPanel();
  }

  function openVersionDialog(ids) {
    const index = Math.max(0, Math.min((state.activePoem || 1) - 1, (state.poems?.length || 1) - 1));
    const history = state.versionHistory[index] || [];
    const versions = ids
      .map((id) => history.find((version) => version.id === id))
      .filter(Boolean);
    if (!versions.length) return;

    state.versionDialogIndex = index;
    state.versionDialogIds = versions.map((version) => version.id);
    lastVersionFocus = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement
      : null;
    versionDialog.dataset.count = String(versions.length);
    versionDialogTitle.textContent = versions.length > 1 ? '版本对比' : '版本查看';
    versionDialogSub.textContent = `${poemNames[index + 1]} · 《${state.poems[index]?.title || '无题'}》 · ${versions.length} 个版本`;
    versionCompareGrid.dataset.count = String(versions.length);
    versionCompareGrid.replaceChildren();

    versions.forEach((version) => {
      const doc = document.createElement('article');
      doc.className = 'version-doc';

      const head = document.createElement('header');
      head.className = 'version-doc-head';
      const id = document.createElement('span');
      id.className = 'version-doc-id';
      id.textContent = version.id;
      const op = document.createElement('span');
      op.className = 'version-doc-op';
      op.textContent = versionOperationLabel(version.operation);
      head.append(id, op);
      if (version.id === state.currentVersionId[index]) {
        const current = document.createElement('span');
        current.className = 'version-doc-current';
        current.textContent = '当前';
        head.append(current);
      }
      const time = document.createElement('time');
      time.dateTime = version.createdAt;
      time.textContent = formatVersionTime(version.createdAt);
      head.append(time);

      const title = document.createElement('h3');
      title.textContent = `《${version.title}》`;
      const form = document.createElement('p');
      form.className = 'version-doc-form';
      form.textContent = formLabel(version.form);
      const body = document.createElement('div');
      body.className = 'version-doc-body';
      if(versions.length===1)body.textContent=versionStanzasText(version);
      else {
        const other=versionStanzasText(versions.find(v=>v!==version)).split('\n');
        versionStanzasText(version).split('\n').forEach((text,i)=>{
          const line=document.createElement(text===other[i]?'span':'mark');
          line.textContent=text || ' ';
          body.append(line,document.createTextNode('\n'));
        });
      }

      const restore = document.createElement('button');
      restore.className = 'version-doc-restore';
      restore.type = 'button';
      restore.textContent = version.id === state.currentVersionId[index] ? '当前版本' : '恢复此版本';
      restore.disabled = version.id === state.currentVersionId[index];
      restore.addEventListener('click', () => restoreVersion(index, version.id));

      doc.append(head, title, form, body, restore);
      versionCompareGrid.append(doc);
    });

    if (!versionDialog.open) versionDialog.showModal();
    document.body.classList.add('is-version-open');
    versionDialogClose.focus({ preventScroll: true });
  }

  function closeVersionDialog() {
    if (versionDialog.open) versionDialog.close();
  }

  function onVersionDialogClose() {
    document.body.classList.remove('is-version-open');
    const target = lastVersionFocus;
    lastVersionFocus = null;
    if (target?.isConnected) {
      target.focus({ preventScroll: true });
      return;
    }
    const fallback = versionScopeButtons.find((button) => !button.hidden) || versionDialogClose;
    fallback?.focus({ preventScroll: true });
  }

  function restoreVersion(index, versionId) {
    const history = state.versionHistory[index] || [];
    const record = history.find((version) => version.id === versionId);
    if (!record) return;
    if (state.currentVersionId[index] === versionId) {
      closeVersionDialog();
      return;
    }
    const current = state.poems[index];
    if (!current) return;
    const restored = {
      ...current,
      title: record.title,
      form: record.form,
      language: record.language,
      stanzas: clonePoem(record.stanzas),
    };
    state.poems[index] = restored;
    state.activePoem = index + 1;
    state.activeLine = null;
    state.compareSelection = [];
    clearUndo();
    const created = createVersionRecord(index, restored, 'restore', versionId);
    renderPoemCards(state.poems, { preserveSelection: true });
    updateModeLabels();
    renderVersionPanel();
    closeVersionDialog();
    showToast(`已恢复 ${versionId}，并创建 ${created.id}。`);
  }

  function showUndo() {
    if (!undoRevisionBtn || !state.undoSnapshot) return;
    undoRevisionBtn.hidden = false;
    undoRevisionBtn.disabled = false;
    undoRevisionBtn.textContent = `撤销本次修改 · ${state.undoSnapshot.label}`;
  }

  function clearUndo() {
    state.undoSnapshot = null;
    if (undoRevisionBtn) {
      undoRevisionBtn.hidden = true;
      undoRevisionBtn.disabled = false;
      undoRevisionBtn.textContent = '撤销本次修改';
    }
  }

  function renderResult(result, mode) {
    const poemList = Array.isArray(result?.poems) ? result.poems.slice(0, 2) : [];
    if (!poemList.length) throw new Error('模型没有返回可用诗稿。');

    state.resultMode = mode;
    state.liveModel = mode === 'live' ? (result.model || connectionStatus().model || '') : '';
    state.activePoem = 1;
    state.activeLine = null;
    state.revisionBusy = false;
    clearUndo();
    setRevisionBusy(false);

    sourceQuote.textContent = state.brief;
    briefQuote.textContent = state.brief;
    metaMood.textContent = state.mood || '未命名';
    metaInnovation.textContent = innovationLabels[state.innovation] || 'Balanced';
    $('[data-tool=style] summary span').textContent=metaInnovation.textContent;
    $$('[data-level]').forEach(b=>b.classList.toggle('is-active',b.dataset.level===metaInnovation.textContent));
    $$('[data-style]').forEach(b=>b.classList.remove('is-active'));
    intentDisplay.textContent = result.core || '等待里有一点释然。';
    coreText.textContent = result.core || '等待里有一点释然。';

    renderPoemCards(poemList, { preserveSelection: false });
    initializeVersionHistory(poemList);
    updateModeLabels();
  }

  function readSettings() {
    const mood = $('#mood').value.trim();
    const formValue = $$('input[name="form"]:checked').map(x => x.value).join(',') || 'any';
    const innovation = $('input[name="innovation"]:checked')?.value || 'balanced';
    return { mood, formValue, innovation };
  }

  function secondForm(formValue) {
    if (formValue === 'prose') return '自由诗';
    if (formValue === 'haiku') return '自由诗';
    if (formValue === 'sonnet') return '散文诗';
    return '散文诗';
  }

  async function submitBrief(event) {
    event.preventDefault();
    const brief = inspiration.value.trim();
    if (!brief) {
      inspiration.focus();
      return;
    }
    const settings = readSettings();
    const live = isLive();
    const status = connectionStatus();
    state.locks = ['', ''];
    state.archiveId = null;
    if(location.search) history.replaceState(null,'',location.pathname);
    state.brief = brief;
    state.mood = settings.mood;
    state.form = settings.formValue;
    state.innovation = settings.innovation;
    state.abortRequested = false;
    window.AIPoetAI?.abortRevision?.();
    state.revisionBusy = false;
    clearUndo();

    composeBrief.textContent = `“${brief}”`;
    clearTimeout(state.generateTimer);
    setPhase('composing');
    composeStatusText.textContent = live
      ? (status.teacher ? '课程体验 · 正在成诗' : 'AI 实时 · 正在成诗')
      : '体验模式 · 载入示例';

    if (!live) {
      state.resultMode = null;
      state.generateTimer = window.setTimeout(() => {
        if (state.abortRequested) return;
        renderResult(samplePair(settings,brief), 'demo');
        setPhase('studio');
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1600);
      return;
    }

    try {
      if (!window.AIPoetAI?.generatePoems) {
        throw new Error('连接模块不可用，请刷新页面后重试。');
      }
      const result = await window.AIPoetAI.generatePoems({
        brief,
        mood: settings.mood,
        form: settings.formValue,
        innovation: settings.innovation,
      });
      if (state.abortRequested) return;
      renderResult(result, 'live');
      setPhase('studio');
    } catch (error) {
      if (state.abortRequested || error?.code === 'ABORTED') return;
      setPhase('draft');
      updateModeLabels();
      showToast(error?.message || '真实生成失败，请检查模型连接后重试。');
    }
  }

  function stopGeneration() {
    state.abortRequested = true;
    clearTimeout(state.generateTimer);
    window.AIPoetAI?.abortGeneration?.();
    setPhase('draft');
    inspiration.focus();
    showToast('已停止；你的表达还在这里。');
  }

  function useSample() {
    inspiration.value = '末班车开走后，雨还在站台上等。';
    inspiration.dispatchEvent(new Event('input', { bubbles: true }));
    inspiration.focus();
  }

  function toggleOptions() {
    const open = optionsToggle.getAttribute('aria-expanded') === 'true';
    optionsToggle.setAttribute('aria-expanded', String(!open));
    if (open) {
      optionsPanel.hidden = true;
    } else {
      optionsPanel.hidden = false;
    }
  }

  /* ---------- Drawers and mobile views ---------- */
  function setMobileView(view) {
    if (!studio) return;
    studio.dataset.mobileView = view;
    tabs.forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.view === view));
    });
  }

  function anyDrawerOpen() {
    return studio.classList.contains('is-source-open') || studio.classList.contains('is-tools-open');
  }

  function updateBackdrop() {
    const open = anyDrawerOpen();
    backdrop.hidden = !open;
    body.classList.toggle('is-locked', open);
  }

  function openPanel(kind, trigger) {
    const isMobile = mobile.matches;
    if (isMobile) {
      setMobileView(kind);
      window.scrollTo(0,0);
      if (kind === 'tools') {
        window.setTimeout(() => reviseInput.focus({ preventScroll: true }), 30);
      }
      return;
    }

    state.panelTrigger = trigger || document.activeElement;
    if (kind === 'source') {
      studio.classList.remove('is-tools-open');
      studio.classList.add('is-source-open');
      updateBackdrop();
      closeSource.focus({preventScroll:true});
      return;
    }
    studio.classList.remove('is-source-open');
    studio.classList.add('is-tools-open');
    updateBackdrop();
    openTool('revise');
    reviseInput.focus({preventScroll:true});
  }
  $$('.edit-leaf').forEach(button=>button.addEventListener('click',()=>{
    selectWholePoem(Number(button.dataset.leaf));
    openPanel('tools',button);
  }));

  function closeDrawers(restoreFocus = true) {
    const hadOpen = anyDrawerOpen();
    studio?.classList.remove('is-source-open', 'is-tools-open');
    updateBackdrop();
    if (restoreFocus && hadOpen && state.panelTrigger instanceof HTMLElement) {
      state.panelTrigger.focus({ preventScroll: true });
    }
  }

  function openTool(name) {
    $$('.craft-rail .tool').forEach((tool) => {
      if (tool.dataset.tool === name) {
        tool.open = true;
      }
    });
  }

  function closeMobilePanels() {
    if (mobile.matches && studio.dataset.mobileView !== 'poems') {
      setMobileView('poems');
    }
  }

  /* ---------- Menu ---------- */
  function closeMenu(returnFocus = false) {
    mast.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = '目录';
    if (returnFocus) menu.focus();
  }

  function updateMenu() {
    menu.hidden = !compact.matches;
    closeMenu();
  }

  /* ---------- Line editing ---------- */
  function setLineMode(on, poemNumber = null) {
    if (poemNumber) state.activePoem = Number(poemNumber);
    state.lineMode = Boolean(on);
    poemCards.forEach((card) => {
      const num = Number(card.dataset.poem);
      const active = state.lineMode && num === state.activePoem;
      card.classList.toggle('is-line-editing', active);
      $$('.line', card).forEach((line, index) => {
        if (active) {
          line.setAttribute('tabindex', '0');
          line.setAttribute('role', 'button');
          line.setAttribute('aria-label', `修改第 ${index + 1} 行：${line.textContent}`);
        } else {
          line.removeAttribute('tabindex');
          line.removeAttribute('role');
          line.removeAttribute('aria-label');
          line.classList.remove('is-selected');
        }
      });
    });
    lineToggles.forEach((button) => {
      button.setAttribute('aria-pressed', String(state.lineMode && Number(button.dataset.poem) === state.activePoem));
      button.textContent = state.lineMode && Number(button.dataset.poem) === state.activePoem
        ? '退出逐句修改'
        : '选中一行修改';
    });
    if (!state.lineMode) {
      state.activeLine = null;
      editContext.textContent = '整首 '+poemNames[state.activePoem]+' · 当前诗稿';
      updateModeButtons(state.activePoem);
    }
  }

  function updateModeButtons(poemNumber) {
    syncEditor();
    $$('.mode-btn').forEach((button) => {
      button.classList.toggle('is-active', Number(button.dataset.poemTarget) === poemNumber);
    });
  }

  function selectLine(line, card) {
    if (!state.lineMode || card.dataset.poem !== String(state.activePoem)) return;
    const poemNumber = Number(card.dataset.poem);
    $$('.line.is-selected').forEach((el) => el.classList.remove('is-selected'));
    line.classList.add('is-selected');
    state.activeLine = {
      poem: poemNumber,
      index: Number(line.dataset.line),
      text: line.textContent,
    };
    editContext.textContent = `第 ${state.activeLine.index + 1} 行 · ${poemNames[poemNumber]}`;
    updateModeButtons(poemNumber);
    renderVersionPanel();
    reviseInput.placeholder = `修改这一行：${state.activeLine.text}`;
    openTool('revise');
    openPanel('tools', line);
  }

  function selectWholePoem(poemNumber) {
    setLineMode(false, poemNumber);
    state.activeLine = null;
    $$('.line.is-selected').forEach((el) => el.classList.remove('is-selected'));
    editContext.textContent = `整首 ${poemNames[poemNumber]} · 当前诗稿`;
    updateModeButtons(poemNumber);
    state.compareSelection = [];
    renderVersionPanel();
    reviseInput.placeholder = '例如：更克制，保留雨的意象……';
    openTool('revise');
  }

  /* ---------- Intent / supplement ---------- */
  function openIntentEditor() {
    if (sourceDrawer.matches && !mobile.matches) {
      const wasOpen = studio.classList.contains('is-source-open');
      openPanel('source', $('#edit-core'));
      if (!wasOpen) return;
    }
    if (mobile.matches) {
      setMobileView('source');
    }
    intentDisplay.hidden = true;
    intentEdit.hidden = true;
    intentEditor.hidden = false;
    intentInput.value = intentDisplay.textContent;
    intentInput.focus({ preventScroll: true });
  }

  function closeIntentEditor() {
    intentEditor.hidden = true;
    intentDisplay.hidden = false;
    intentEdit.hidden = false;
  }

  function saveIntent() {
    const value = intentInput.value.trim();
    if (value) {
      intentDisplay.textContent = value;
      coreText.textContent = value;
      showToast('已更新「我听见的是」。');
    }
    closeIntentEditor();
  }

  function editCoreIntent() {
    openIntentEditor();
  }

  function openSupplementEditor() {
    supplementEditor.hidden = false;
    supplementOpen.hidden = true;
    supplementInput.focus({ preventScroll: true });
  }

  function closeSupplementEditor() {
    supplementEditor.hidden = true;
    supplementOpen.hidden = false;
  }

  function saveSupplement() {
    const value = supplementInput.value.trim();
    if (!value) {
      supplementInput.focus();
      return;
    }
    state.brief = `${state.brief}\n\n补充：${value}`;
    sourceQuote.textContent = state.brief;
    briefQuote.textContent = state.brief;
    inspiration.value = state.brief;
    closeSupplementEditor();
    showToast('补充已保存；重新成诗后才会进入新的稿件。');
  }

  /* ---------- Events ---------- */
  form.addEventListener('submit', submitBrief);
  inspiration.addEventListener('input', updateStartState);
  $('#mood').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') event.preventDefault();
  });
  sampleBtn.addEventListener('click', useSample);
  optionsToggle.addEventListener('click', toggleOptions);
  stopBtn.addEventListener('click', stopGeneration);

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    if (open) {
      closeMenu();
    } else {
      mast.classList.add('is-open');
      menu.setAttribute('aria-expanded', 'true');
      menu.textContent = '收起';
    }
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  compact.addEventListener('change', updateMenu);
  updateMenu();

  document.addEventListener('pointerdown', (event) => {
    if (!event.target.closest('.mast')) closeMenu();
    if (exportMenu?.open && !exportMenu.contains(event.target)) closeExportMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && exportMenu?.open) {
      event.preventDefault();
      closeExportMenu(true);
    }
  }, true);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && exportMenu?.open) {
      closeExportMenu(true);
      return;
    }
    if (versionDialog.open) return;
    if (event.key === 'Tab' && anyDrawerOpen()) {
      const panel = studio.classList.contains('is-tools-open') ? $('#craft-rail') : $('#source-rail');
      const focusables = [...panel.querySelectorAll('button, [href], input, textarea, summary, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => !el.disabled && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    if (event.key === 'Escape') {
      if (menu.getAttribute('aria-expanded') === 'true') {
        closeMenu(true);
        return;
      }
      if (anyDrawerOpen()) {
        closeDrawers(true);
        return;
      }
      if (state.lineMode) {
        setLineMode(false);
      }
    }
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && state.phase === 'draft') {
      form.requestSubmit();
    }
  });

  // Tools accordion.
  $$('.craft-rail .tool').forEach((tool) => {
    tool.addEventListener('toggle', () => {
      if (!tool.open) return;
      $$('.craft-rail .tool').forEach((other) => {
        if (other !== tool) other.open = false;
      });
    });
  });

  // Poem line mode and line selection.
  lineToggles.forEach((button) => {
    button.addEventListener('click', () => {
      const poemNumber = Number(button.dataset.poem);
      const isSame = state.lineMode && state.activePoem === poemNumber;
      state.activeLine=null;
      setLineMode(!isSame, poemNumber);
      updateModeButtons(poemNumber);
      renderVersionPanel();
      if (!isSame) {
        showToast('点选想改的诗行，打开修订手记。');
      }
    });
  });

  function bindLineEvents() {
    poemCards.forEach((card) => {
      $$('.line', card).forEach((line) => {
        line.addEventListener('click', () => selectLine(line, card));
        line.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectLine(line, card);
          }
        });
      });
    });
  }
  bindLineEvents();

  $$('.mode-btn').forEach((button) => {
    button.addEventListener('click', () => {
      selectWholePoem(Number(button.dataset.poemTarget));
    });
  });

  $$('.quick').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.insert;
      reviseInput.value = reviseInput.value.trim()
        ? `${reviseInput.value.trim()}，${value}`
        : value;
      $$('.quick').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      reviseInput.focus();
    });
  });

  async function applyRevision() {
    if (state.revisionBusy) return;

    const instruction = reviseInput.value.trim();
    if (!instruction) {
      reviseInput.focus();
      showToast('先写下想改的方向。');
      return;
    }

    if (!isLive()) {
      reviseNote.textContent = '模型已断开；请先重新连接，再修改这一首。';
      showToast('模型已断开；请先重新连接，再修改这一首。');
      return;
    }

    const index = Math.max(0, (Number(state.activePoem) || 1) - 1);
    const current = state.poems?.[index];
    if (!current) {
      showToast('找不到当前要修改的诗稿。');
      return;
    }

    const poemLabel = poemNames[index + 1] || String(index + 1);
    const selectedLine = state.activeLine;
    const snapshot = clonePoem(current);
    const previousVersionId = state.currentVersionId[index] || null;
    setRevisionBusy(true);
    reviseNote.textContent = `AI 正在修改第 ${poemLabel} 首…`;

    try {
      const revised = await window.AIPoetAI?.revisePoem?.({
        poem: clonePoem(current),
        brief: state.brief,
        core: coreText.textContent,
        mood: state.mood,
        form: state.form,
        innovation: state.innovation,
        instruction: instruction + ' '+$$('[data-style].is-active').map(b=>b.dataset.style).join('、') + (selectedLine ? '\n仅修改第'+(selectedLine.index+1)+'行：'+selectedLine.text+'。其余行及分节保持逐字不变。' : '') + '\n必须逐字保留以下句段：'+(state.locks[index] || ''),
        index,
      });
      if (!revised || !Array.isArray(revised.stanzas) || !revised.stanzas.length) {
        throw new Error('模型没有返回完整的修改稿。');
      }

      if (selectedLine) {
        const oldLines=current.stanzas.flat(), newLines=revised.stanzas.flat();
        if (current.stanzas.map(s=>s.length).join()!==revised.stanzas.map(s=>s.length).join() || oldLines.length!==newLines.length || oldLines.some((line,i)=>i!==selectedLine.index && line!==newLines[i])) throw new Error('模型改动了未选中的诗行，已保留原稿。请重试。');
      }
      if ((state.locks[index] || '').split('\n').filter(Boolean).some(line=>!revised.stanzas.flat().join('\n').includes(line))) throw new Error('模型改动了保留句段，已保留原稿。');
      const nextPoem = {
        ...current,
        ...revised,
        form:current.form,
        title:selectedLine?current.title:revised.title,
        slot: current.slot ?? index + 1,
        role: current.role || 'poem',
        language: current.language || revised.language || 'zh-Hans',
      };
      state.poems[index] = nextPoem;
      state.activePoem = index + 1;
      state.undoSnapshot = { index, label: poemLabel, poem: snapshot, versionId: previousVersionId };
      const version = createVersionRecord(index, nextPoem, 'revision');
      state.compareSelection = [];

      renderPoemCards(state.poems, { preserveSelection: true });
      updateModeLabels();
      renderVersionPanel();
      showUndo();
      reviseInput.value = '';
      reviseNote.textContent = `已更新第 ${poemLabel} 首（${version.id}）；另一首未改变。可撤销本次修改。`;
      showToast(`已更新第 ${poemLabel} 首（${version.id}）；另一首未改变。`);
    } catch (error) {
      if (error?.code === 'ABORTED') return;
      reviseNote.textContent = `修改失败：${error?.message || '模型没有返回可用修改稿。'}`;
      showToast(error?.message || '修改失败，原诗未改变。');
    } finally {
      setRevisionBusy(false);
    }
  }

  function undoRevision() {
    if (!state.undoSnapshot || !state.poems) return;
    const snapshot = state.undoSnapshot;
    state.poems[snapshot.index] = clonePoem(snapshot.poem);
    state.activePoem = snapshot.index + 1;
    if (snapshot.versionId && (state.versionHistory[snapshot.index] || []).some((version) => version.id === snapshot.versionId)) {
      state.currentVersionId[snapshot.index] = snapshot.versionId;
    }
    state.compareSelection = [];
    renderPoemCards(state.poems, { preserveSelection: true });
    updateModeLabels();
    renderVersionPanel();
    clearUndo();
    reviseNote.textContent = `已撤销第 ${snapshot.label} 首的本次修改。`;
    showToast('已撤销本次修改。');
  }

  applyRevisionBtn.addEventListener('click', applyRevision);
  undoRevisionBtn.addEventListener('click', undoRevision);

  function refreshImagery() {
    const poem=state.poems?.[state.activePoem-1];
    if (!poem) return;
    const body=poem.stanzas.flat().join(' ');
    const words=poem.sourceEchoes?.length ? poem.sourceEchoes :
      body.match(/雨|春|駅|母|潮|笛|灯|故园|钟|分钟|车窗|ticket|window|fan|ferry|bay|coin|shore/gi) || [];
    const tags=$('.image-tags');
    tags.replaceChildren();
    const choices=[...new Set(words)].slice(0,6);
    $('[data-tool=imagery] summary span').textContent=choices.length;
    $('#image-suggestions').hidden=true;
    choices.forEach(word=>{
      const button=document.createElement('button');
      button.className='image-tag';
      button.textContent=word;
      button.onclick=()=>{
        if(!body.includes(word)) {reviseInput.value+=' 加入'+word;openTool('revise');return;}
        const keep=new Set(lockField.value.split('\n').filter(Boolean));
        if(keep.has(word))keep.delete(word);else keep.add(word);
        lockField.value=[...keep].join('\n');
        lockField.dispatchEvent(new Event('input'));
        button.classList.toggle('is-locked',keep.has(word));
        button.setAttribute('aria-pressed',String(keep.has(word)));
      };
      const locked=lockField.value.split('\n').includes(word);
      button.classList.toggle('is-locked',locked);
      button.setAttribute('aria-pressed',String(locked));
      tags.append(button);
    });
  }
  $('#more-images').addEventListener('click', async () => {
    const suggestions = $('#image-suggestions');
    const poem=state.poems[state.activePoem-1];
    const source=state.brief+' '+poem.stanzas.flat().join(' ');
    try {
      const words=isLive()?await AIPoetAI.suggestImages(source):PoetMuses.local(source);
      if(poem!==state.poems[state.activePoem-1])return;
      suggestions.replaceChildren();
      for(const word of words){
        const button=document.createElement('button');
        button.className='image-tag';button.textContent=word;
        button.onclick=()=>{reviseInput.value+=' 融入「'+word+'」';openTool('revise');reviseInput.focus();};
        suggestions.append(button);
      }
      suggestions.hidden=false;
    }catch(error){showToast(error.message);}
  });

  versionScopeButtons.forEach((button) => {
    button.addEventListener('click', () => selectVersionPoem(Number(button.dataset.versionPoem) - 1));
  });
  compareVersionsBtn.addEventListener('click', () => {
    if (state.compareSelection.length === 2) openVersionDialog(state.compareSelection);
  });
  versionDialogClose.addEventListener('click', closeVersionDialog);
  versionDialog.addEventListener('click', (event) => {
    if (event.target === versionDialog) closeVersionDialog();
  });
  versionDialog.addEventListener('close', onVersionDialogClose);

  // Style chips.
  $$('[data-level]').forEach((button) => {
    button.addEventListener('click', () => {
      $$('[data-level]').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      state.innovation=button.dataset.level.toLowerCase();
      metaInnovation.textContent=button.dataset.level;
      $('[data-tool=style] summary span').textContent=button.dataset.level;
    });
  });
  $$('[data-style]').forEach((button) => {
    button.addEventListener('click', () => {
      button.classList.toggle('is-active');
    });
  });

  // Source / tools panels.
  openSourceButton.addEventListener('click', (event) => openPanel('source', event.currentTarget));
  openTools.addEventListener('click', (event) => openPanel('tools', event.currentTarget));
  closeSource.addEventListener('click', () => closeDrawers(true));
  closeTools.addEventListener('click', () => closeDrawers(true));
  backdrop.addEventListener('click', () => closeDrawers(true));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setMobileView(tab.dataset.view));
  });

  // Intent.
  intentEdit.addEventListener('click', openIntentEditor);
  $('#edit-core').addEventListener('click', (event) => {
    if (sourceDrawer.matches && !mobile.matches) {
      openPanel('source', event.currentTarget);
      window.setTimeout(() => {
        if (studio.classList.contains('is-source-open')) openIntentEditor();
      }, 280);
      return;
    }
    openIntentEditor();
  });
  intentSave.addEventListener('click', saveIntent);
  intentCancel.addEventListener('click', closeIntentEditor);

  // Supplement.
  supplementOpen.addEventListener('click', openSupplementEditor);
  supplementSave.addEventListener('click', saveSupplement);
  supplementCancel.addEventListener('click', closeSupplementEditor);

  // Actions.
  exportTrigger?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      exportMenu.open = !exportMenu.open;
    }
  });
  exportMenu?.addEventListener('toggle', () => {
    if (exportMenu.open) {
      window.setTimeout(() => exportTrigger?.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 0);
    }
  });
  const bindActionKeys = (button) => {
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });
  };
  copyButtons.forEach((button) => {
    button.addEventListener('click', () => copyCurrent(button.dataset.copy));
    bindActionKeys(button);
  });
  downloadButtons.forEach((button) => {
    button.addEventListener('click', () => downloadCurrent(button.dataset.download));
    bindActionKeys(button);
  });
  exportMenu?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeExportMenu(true);
    }
  });
  $('#save-btn').addEventListener('click', () => {
    try {
      if (!state.poems) return;
      state.archiveId ||= crypto.randomUUID();
      window.PoetArchive.save({id: state.archiveId, mode:'direct', title:state.poems.map(p=>p.title).join(' / '), createdAt:new Date().toISOString(), brief:state.brief, mood:state.mood, form:state.form, innovation:state.innovation, core:coreText.textContent, poems:state.poems, versionHistory:state.versionHistory, currentVersionId:state.currentVersionId, resultMode:state.resultMode, locks:state.locks});
      history.replaceState(null,'','?work='+encodeURIComponent(state.archiveId));
      const seal=document.createElement('div');
      seal.className='postmark';seal.ariaHidden='true';
      const tag=document.createElement('span');
      tag.textContent='✦　'+new Date().toLocaleDateString('zh-CN')+'　/　'+state.archiveId.slice(0,6).toUpperCase();
      seal.append(tag);body.append(seal);
      setTimeout(()=>seal.remove(),1650);
      showToast('已保存两首诗及完整修订历史到灯下档案馆。');
    } catch (error) { showToast(error.message); }
  });
  $('#again-btn').addEventListener('click', () => {
    window.AIPoetAI?.abortRevision?.();
    state.revisionBusy = false;
    clearUndo();
    state.resultMode = null;
    state.poems = null;
    setPhase('draft');
    inspiration.value = state.brief || inspiration.value;
    inspiration.dispatchEvent(new Event('input'));
    updateModeLabels();
    inspiration.focus();
    showToast('已保留这次表达；修改后可以再次成诗。');
  });

  // Keep mobile view coherent on resize.
  const onViewportChange = () => {
    if (!mobile.matches) closeMobilePanels();
    if (!sourceDrawer.matches) studio.classList.remove('is-source-open');
    if (!sourceDrawer.matches) studio.classList.remove('is-tools-open');
    updateBackdrop();
    if (mobile.matches) {
      setMobileView(studio.dataset.mobileView || 'poems');
    }
  };
  mobile.addEventListener('change', onViewportChange);
  sourceDrawer.addEventListener('change', onViewportChange);


  window.addEventListener('aipoet:connectionchange', () => {
    updateModeLabels();
  });

  const manual = document.createElement('details');
  manual.className='manual-editor';
  manual.innerHTML='<summary>直接编辑诗句 / 句段保留</summary><label>必须保留的句段（每行一段）<textarea id="protected-text" rows="2"></textarea></label><label><span id="manual-label"></span><textarea id="manual-poem" rows="8"></textarea></label><button type="button" id="load-manual">载入当前诗稿</button><button type="button" id="save-manual">保存文字修改</button>';
  applyRevisionBtn.parentElement.after(manual);
  const lockField = $('#protected-text'), manualField = $('#manual-poem');
  function syncEditor() {
    const i = state.activePoem-1, poem = state.poems?.[i];
    if (!poem) return;
    lockField.value = state.locks[i];
    markKeepsakes();
    refreshImagery();
    manualField.value = state.activeLine?.text ?? poem.stanzas.map(s=>s.join('\n')).join('\n\n');
    $('#manual-label').textContent = state.activeLine ? '替换选中的这一行' : '《'+poem.title+'》（空行分节）';
  }
  function markKeepsakes(){
    poemCards.forEach((card,i)=>{
      const kept=(state.locks[i]||'').split('\n').filter(Boolean);
      $$('.line',card).forEach(line=>line.classList.toggle('kept',kept.some(part=>line.textContent.includes(part))));
    });
  }
  lockField.oninput = () => { state.locks[state.activePoem-1] = lockField.value;markKeepsakes(); };
  $('#load-manual').onclick=syncEditor;
  $('#save-manual').onclick = () => {
    const index=state.activePoem-1, current=state.poems?.[index], text=manualField.value.trim();
    if (state.revisionBusy || !current || !text) return;
    const next=clonePoem(current);
    if (state.activeLine) {
      if (text.includes('\n')) return showToast('逐行修改时请输入一行。');
      let n=0;
      next.stanzas=next.stanzas.map(group=>group.map(line=>n++===state.activeLine.index ? text : line));
    } else next.stanzas=text.split(/\n\s*\n/).map(s=>s.split('\n').map(l=>l.trim()));
    if (state.locks[index].split('\n').filter(Boolean).some(t=>!next.stanzas.flat().join('\n').includes(t))) return showToast('请保留已锁定的句段。');
    if (JSON.stringify(next.stanzas)===JSON.stringify(current.stanzas)) return showToast('诗句没有变化。');
    state.undoSnapshot={index,label:poemNames[index+1],poem:clonePoem(current),versionId:state.currentVersionId[index]};
    state.poems[index]=next;
    createVersionRecord(index,next,'manual');
    state.compareSelection=[];
    renderPoemCards(state.poems,{preserveSelection:true});
    renderVersionPanel();
    showUndo();
    showToast('文字修改已保存为新版本。');
  };
  const savedId = new URLSearchParams(location.search).get('work');
  if (savedId) {
    let saved;
    try {saved=window.PoetArchive.get(savedId);} catch {showToast('无法读取档案，请检查浏览器存储权限。');}
    if (saved?.mode === 'direct') {
      $('#mood').value = saved.mood;
      $$('input[name=form]').forEach(el=>el.checked=saved.form.split(',').includes(el.value));
      $$('input[name=innovation]').forEach(el=>el.checked=el.value===saved.innovation);
      Object.assign(state, {brief:saved.brief, mood:saved.mood, form:saved.form, innovation:saved.innovation, archiveId:saved.id, locks:saved.locks || ["",""]});
      renderResult({core:saved.core, poems:saved.poems}, saved.resultMode || 'demo');
      state.versionHistory = saved.versionHistory;
      state.currentVersionId = saved.currentVersionId;
      renderVersionPanel();
      setPhase('studio');
    }
  }
  // Initial state: unconnected = experience mode, connected = real AI mode.
  updateModeLabels();
})();
