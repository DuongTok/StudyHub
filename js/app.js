(function () {
  const ALL_SUBJECTS = window.APP_SUBJECTS || [];
  const SUBJECTS = ALL_SUBJECTS.filter((s) => !s.disabled);
  const SUBJECT_DATA = window.SUBJECT_DATA || {};
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  const STORAGE_KEY = 'studyhub_state_v2';

  const ICONS = {
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    folder: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    bookmark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    bookmarkFill: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    grid: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    spark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8z"/></svg>',
    settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
  };

  const CHAPTER_TO_FILTER = {
    'tong-quan-ma-tran': { lecture: 'all', topic: 'all' },
    'chuong-1-lecture-1': { lecture: '1', topic: 'all' },
    'chuong-2-lecture-2': { lecture: '2', topic: 'all' },
    'chuong-2-lecture-3': { lecture: '3', topic: 'all' },
    'chuong-3-lecture-4': { lecture: '4', topic: 'all' },
    'chuong-3-lecture-5': { lecture: '5', topic: 'all' },
    'chuong-4-lecture-6': { lecture: '6', topic: 'all' },
    'bay-de-thi-tong-hop': { lecture: 'all', topic: 'all' },
  };

  const BLOOM_LABELS = {
    nho: 'Nhớ',
    hieu: 'Hiểu',
    'van-dung': 'Vận dụng',
  };

  const DEFAULT_LECTURE_LABELS = {
    1: 'Lecture 1 · Ch.I & SNMP',
    2: 'Lecture 2 · Thiết bị & Static',
    3: 'Lecture 3 · RIPv2/OSPF/NAT/VLAN',
    4: 'Lecture 4 · Win Server & AD',
    5: 'Lecture 5 · Policy, File & Backup',
    6: 'Lecture 6 · Ch.IV Bảo mật',
  };

  // Default 50-question exam matrix (QTM fallback); subjects can override via data.matrixSpec
  const EXAM_MATRIX_SPEC = [
    { lecture: 1, clo: 'CLO 1.1', nho: 3, hieu: 5, 'van-dung': 0 },
    { lecture: 2, clo: 'CLO 1.2', nho: 2, hieu: 4, 'van-dung': 3 },
    { lecture: 3, clo: 'CLO 1.2', nho: 2, hieu: 3, 'van-dung': 3 },
    { lecture: 4, clo: 'CLO 1.3', nho: 2, hieu: 4, 'van-dung': 3 },
    { lecture: 5, clo: 'CLO 1.3', nho: 2, hieu: 3, 'van-dung': 3 },
    { lecture: 6, clo: 'CLO 1.4', nho: 3, hieu: 5, 'van-dung': 0 },
  ];

  function loadPersisted() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  const persisted = loadPersisted();

  const defaultAiModels = window.StudyAI?.DEFAULT_MODELS || ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
  const localAiCfg = window.STUDYHUB_LOCAL_CONFIG || {};
  const hasPersistedKey = !!(persisted.aiConfig?.apiKey || '').trim();
  const initialAiKey = hasPersistedKey ? persisted.aiConfig.apiKey : (localAiCfg.apiKey || '');
  const initialAiModel = hasPersistedKey
    ? (persisted.aiConfig?.model || localAiCfg.model || defaultAiModels[0])
    : (localAiCfg.model || persisted.aiConfig?.model || defaultAiModels[0]);
  const baseAvailableModels =
    Array.isArray(persisted.aiConfig?.availableModels) && persisted.aiConfig.availableModels.length
      ? [...persisted.aiConfig.availableModels]
      : [...defaultAiModels];
  if (initialAiModel && !baseAvailableModels.includes(initialAiModel)) {
    baseAvailableModels.unshift(initialAiModel);
  }

  const initialSubjectId = SUBJECTS.some((s) => s.id === persisted.subjectId)
    ? persisted.subjectId
    : SUBJECTS[0]?.id || 'tri-tue-nhan-tao';

  const state = {
    subjectId: initialSubjectId,
    view: 'overview', // overview | knowledge | practice | exam
    theme: persisted.theme || 'light',
    mobileMenuOpen: false,
    bySubject: persisted.bySubject || {}, // { [subjectId]: { progress: {}, bookmarks: [], aiNotes: [], aiChats: {} } }
    aiConfig: {
      apiKey: initialAiKey,
      model: initialAiModel,
      availableModels: baseAvailableModels,
      allowInActiveExam: !!persisted.aiConfig?.allowInActiveExam,
    },
    ai: {
      openForQId: null,
      input: '',
      loading: false,
      extracting: false,
      streamingText: '',
      elapsedSec: 0,
      abortCtrl: null,
      error: '',
      modalOpen: false,
      keyVisible: false,
      modalMsg: '',
      draftNote: null,
    },
    practice: {
      mode: 'all', // all | unanswered | wrong | bookmarked | flashcard
      topic: 'all',
      lecture: 'all',
      source: 'all',
      search: '',
      shuffle: false,
      shuffledList: null,
      index: 0,
      showJump: false,
      flipped: false,
      drafts: {},
      checked: {},
    },
    exam: {
      active: null, // { preset, questions }
      answers: {},
      flags: [],
      index: 0,
      timeLeft: 0,
      submitted: false,
      reviewWrongOnly: false,
      timerId: null,
    },
    knowledge: {
      activeId: '',
      search: '',
    },
  };

  function persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        subjectId: state.subjectId,
        theme: state.theme,
        bySubject: state.bySubject,
        aiConfig: state.aiConfig,
      })
    );
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isSelectionCorrect(sel, corr) {
    if (!sel || sel.length === 0 || sel.length !== corr.length) return false;
    const a = [...sel].sort((x, y) => x - y);
    const b = [...corr].sort((x, y) => x - y);
    return a.every((v, i) => v === b[i]);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function curSubjectMeta() {
    return SUBJECTS.find((s) => s.id === state.subjectId) || SUBJECTS[0];
  }

  function curData() {
    return SUBJECT_DATA[state.subjectId] || { topics: [], sources: [], questions: [], knowledge: [] };
  }

  function isEssayMode() {
    return curSubjectMeta()?.examMode === 'essay' || curData()?.examMode === 'essay';
  }

  function essayApi() {
    return { state, curSubjectMeta, curData, curSubjectProgress, persist, render, ICONS };
  }

  function curSubjectProgress() {
    if (!state.bySubject[state.subjectId]) {
      state.bySubject[state.subjectId] = { progress: {}, bookmarks: [], aiNotes: [], aiChats: {}, examHistory: {} };
    }
    const sub = state.bySubject[state.subjectId];
    if (!sub.progress) sub.progress = {};
    if (!Array.isArray(sub.bookmarks)) sub.bookmarks = [];
    if (!Array.isArray(sub.aiNotes)) sub.aiNotes = [];
    if (!sub.aiChats) sub.aiChats = {};
    if (!sub.examHistory) sub.examHistory = {};
    return sub;
  }

  function topicShort(id) {
    return curData().topics.find((t) => t.id === id)?.short || id;
  }

  function recordAnswer(qId, isCorrect) {
    const sub = curSubjectProgress();
    sub.progress[qId] = { correct: isCorrect, updatedAt: Date.now() };
    persist();
  }

  function toggleBookmark(qId) {
    const sub = curSubjectProgress();
    const idx = sub.bookmarks.indexOf(qId);
    if (idx >= 0) sub.bookmarks.splice(idx, 1);
    else sub.bookmarks.push(qId);
    persist();
  }

  function resetSubjectProgress() {
    const prev = curSubjectProgress();
    state.bySubject[state.subjectId] = {
      progress: {},
      bookmarks: [],
      aiNotes: prev.aiNotes || [],
      aiChats: prev.aiChats || {},
      examHistory: {},
    };
    state.practice.drafts = {};
    state.practice.checked = {};
    persist();
  }

  function curChapterToFilter() {
    return curData().chapterToFilter || CHAPTER_TO_FILTER;
  }

  function curMatrixSpec() {
    return curData().matrixSpec || EXAM_MATRIX_SPEC;
  }

  function curMatrixDurationMin() {
    return curData().matrixDurationMin || 70;
  }

  function curLectureLabels() {
    return curData().lectureLabels || DEFAULT_LECTURE_LABELS;
  }

  function getMatrixSummary() {
    const spec = curMatrixSpec();
    const nho = spec.reduce((a, r) => a + (r.nho || 0), 0);
    const hieu = spec.reduce((a, r) => a + (r.hieu || 0), 0);
    const vd = spec.reduce((a, r) => a + (r['van-dung'] || 0), 0);
    return { total: nho + hieu + vd, nho, hieu, vd, durationMin: curMatrixDurationMin() };
  }

  function buildMatrixExam(questions) {
    const picked = [];
    const usedIds = new Set();
    for (const row of curMatrixSpec()) {
      for (const bloom of ['nho', 'hieu', 'van-dung']) {
        const need = row[bloom] || 0;
        if (need <= 0) continue;
        const pool = shuffleArray(
          questions.filter(
            (q) => q.lecture === row.lecture && q.bloom === bloom && !usedIds.has(q.id)
          )
        );
        for (const q of pool.slice(0, need)) {
          picked.push(q);
          usedIds.add(q.id);
        }
      }
    }
    return picked;
  }

  function formatSourceSpread(sourceCounts) {
    if (!sourceCounts) return '';
    const data = curData();
    const fallbackLabels = {
      K52: 'K52',
      'K54-K55': 'K54-K55',
      WS2012R2: 'WS2012R2',
      '108-QTM': '108-QTM',
      'SLIDE-LAB': 'Lab',
      'SLIDE-CHUAN': 'Slide',
    };
    const orderedKeys = [];
    (data.sources || []).forEach((s) => {
      if (sourceCounts[s.id] > 0) orderedKeys.push([s.id, s.short || fallbackLabels[s.id] || s.id]);
    });
    Object.keys(sourceCounts).forEach((k) => {
      if (sourceCounts[k] > 0 && !orderedKeys.some(([ok]) => ok === k)) {
        orderedKeys.push([k, fallbackLabels[k] || k]);
      }
    });
    return orderedKeys.map(([k, lbl]) => `${lbl} (${sourceCounts[k]})`).join(' · ');
  }

  function getExamPresets() {
    const data = curData();
    if (!data.questions.length) return [];
    const presets = [];
    const qById = new Map(data.questions.map((q) => [q.id, q]));
    const ms = getMatrixSummary();

    if (Array.isArray(data.customExams) && data.customExams.length) {
      data.customExams.forEach((m) => {
        presets.push({
          id: m.id,
          group: 'custom-fixed',
          number: m.number,
          name: m.name,
          desc: m.desc || formatSourceSpread(m.sourceCounts) || `${m.questionIds.length} câu hỏi chọn lọc.`,
          originalSourceCount: m.originalSourceCount,
          sourceCounts: m.sourceCounts,
          durationMin: m.durationMin || Math.max(25, Math.round(m.questionIds.length * 0.9)),
          count: m.questionIds.length,
          build: () => m.questionIds.map((id) => qById.get(id)).filter(Boolean),
        });
      });
    }

    if (Array.isArray(data.matrixExams) && data.matrixExams.length) {
      data.matrixExams.forEach((m) => {
        presets.push({
          id: m.id,
          group: 'matrix-fixed',
          number: m.number,
          name: m.name,
          desc:
            formatSourceSpread(m.sourceCounts) ||
            `${ms.total} câu chuẩn ma trận (${ms.nho} Nhớ · ${ms.hieu} Hiểu · ${ms.vd} Vận dụng).`,
          originalSourceCount: m.originalSourceCount,
          sourceCounts: m.sourceCounts,
          durationMin: m.durationMin || ms.durationMin,
          count: m.questionIds.length,
          build: () => m.questionIds.map((id) => qById.get(id)).filter(Boolean),
        });
      });
    }

    const hasMatrix = data.questions.some((q) => q.lecture && q.bloom);
    if (hasMatrix) {
      const sampleCount = buildMatrixExam(data.questions).length;
      presets.push({
        id: 'MA-TRAN-CHUAN',
        group: 'matrix-random',
        name: `Đề Ma trận ngẫu nhiên (${sampleCount} câu)`,
        desc: `Tự bốc ngẫu nhiên ${sampleCount} câu mới chuẩn ma trận (${ms.nho} Nhớ · ${ms.hieu} Hiểu · ${ms.vd} Vận dụng) — ${ms.durationMin} phút.`,
        durationMin: ms.durationMin,
        count: sampleCount,
        build: () => buildMatrixExam(data.questions),
      });
    }

    data.sources.forEach((s) => {
      const qs = data.questions.filter((q) => q.sources.includes(s.id));
      if (!qs.length) return;
      presets.push({
        id: s.id,
        group: 'source',
        name: s.name,
        desc: s.desc || `Bộ câu hỏi theo nguồn ${s.name} (${qs.length} câu).`,
        durationMin: s.durationMin || Math.max(30, Math.round(qs.length * 1.4)),
        count: qs.length,
        build: () => data.questions.filter((q) => q.sources.includes(s.id)),
      });
    });

    if (data.questions.length >= 20) {
      const n = Math.min(40, data.questions.length);
      presets.push({
        id: 'RANDOM-MIX',
        group: 'source',
        name: `Đề thi thử Tổng hợp (${n} câu)`,
        desc: `Trộn ngẫu nhiên ${n} câu từ toàn bộ ngân hàng môn ${curSubjectMeta().name} (60 phút).`,
        durationMin: 60,
        count: n,
        build: () => shuffleArray(data.questions).slice(0, n),
      });
    }
    return presets;
  }

  function stopExamTimer() {
    if (state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
  }

  function startExam(presetId) {
    const preset = getExamPresets().find((p) => p.id === presetId);
    if (!preset) return;
    stopExamTimer();
    const questions = preset.build();
    state.exam = {
      active: { preset, questions },
      answers: {},
      flags: [],
      index: 0,
      timeLeft: preset.durationMin * 60,
      submitted: false,
      reviewWrongOnly: false,
      timerId: null,
    };
    state.exam.timerId = setInterval(() => {
      if (!state.exam.active || state.exam.submitted) {
        stopExamTimer();
        return;
      }
      state.exam.timeLeft -= 1;
      if (state.exam.timeLeft <= 0) {
        state.exam.timeLeft = 0;
        submitExam();
      } else {
        const badge = document.getElementById('exam-timer-badge');
        if (badge) {
          badge.innerHTML = `${ICONS.clock} ${formatTime(state.exam.timeLeft)}`;
          if (state.exam.timeLeft < 300) badge.className = 'tag tag-danger';
        }
      }
    }, 1000);
    state.view = 'exam';
    render();
  }

  function submitExam() {
    if (!state.exam.active || state.exam.submitted) return;
    stopExamTimer();
    state.exam.submitted = true;
    let correctCount = 0;
    const allQs = state.exam.active.questions;
    allQs.forEach((q) => {
      const ok = isSelectionCorrect(state.exam.answers[q.id] || [], q.correct);
      if (ok) correctCount++;
      recordAnswer(q.id, ok);
    });
    const sub = curSubjectProgress();
    const pid = state.exam.active.preset.id;
    const score10 = allQs.length ? Number(((correctCount / allQs.length) * 10).toFixed(2)) : 0;
    const prev = sub.examHistory[pid];
    sub.examHistory[pid] = {
      bestScore10: prev ? Math.max(prev.bestScore10, score10) : score10,
      lastScore10: score10,
      attempts: (prev?.attempts || 0) + 1,
      updatedAt: Date.now(),
    };
    persist();
    render();
  }

  function switchSubject(subjectId) {
    if (subjectId === state.subjectId) return;
    stopExamTimer();
    window.StudyEssayUI?.stopTimer(state);
    state.subjectId = subjectId;
    state.view = 'overview';
    state.mobileMenuOpen = false;
    state.practice = {
      mode: 'all',
      topic: 'all',
      lecture: 'all',
      source: 'all',
      search: '',
      shuffle: false,
      shuffledList: null,
      index: 0,
      showJump: false,
      flipped: false,
      drafts: {},
      checked: {},
    };
    state.exam = {
      active: null,
      answers: {},
      flags: [],
      index: 0,
      timeLeft: 0,
      submitted: false,
      reviewWrongOnly: false,
      timerId: null,
    };
    const kn = curData().knowledge;
    state.knowledge = { activeId: kn[0]?.id || '', search: '' };
    persist();
    render();
  }

  function getPracticeList() {
    const data = curData();
    const sub = curSubjectProgress();
    const p = state.practice;
    const qLower = p.search.trim().toLowerCase();

    const base = data.questions.filter((q) => {
      if (p.topic !== 'all' && q.topic !== p.topic) return false;
      if (p.lecture !== 'all' && String(q.lecture || '') !== String(p.lecture)) return false;
      if (p.source !== 'all' && !q.sources.includes(p.source)) return false;
      if (p.mode === 'unanswered' && sub.progress[q.id]) return false;
      if (p.mode === 'wrong' && (!sub.progress[q.id] || sub.progress[q.id].correct)) return false;
      if (p.mode === 'bookmarked' && !sub.bookmarks.includes(q.id)) return false;
      if (qLower) {
        const hitQ = q.question.toLowerCase().includes(qLower);
        const hitOpt = q.options.some((o) => o.toLowerCase().includes(qLower));
        if (!hitQ && !hitOpt) return false;
      }
      return true;
    });

    if (p.mode === 'flashcard') {
      const wrongOrMarked = base.filter(
        (q) => (sub.progress[q.id] && !sub.progress[q.id].correct) || sub.bookmarks.includes(q.id)
      );
      if (wrongOrMarked.length > 0 && p.topic === 'all' && p.lecture === 'all' && p.source === 'all' && !qLower) {
        return p.shuffle ? getStableShuffle(wrongOrMarked) : wrongOrMarked;
      }
    }

    return p.shuffle ? getStableShuffle(base) : base;
  }

  function getStableShuffle(base) {
    if (!state.practice.shuffledList) {
      state.practice.shuffledList = shuffleArray(base);
    }
    const idSet = new Set(base.map((x) => x.id));
    return state.practice.shuffledList.filter((x) => idSet.has(x.id));
  }

  function resetPracticeList() {
    state.practice.shuffledList = null;
    state.practice.index = 0;
    state.practice.flipped = false;
  }

  function openQuestionInPractice(qId) {
    const data = curData();
    const idx = data.questions.findIndex((q) => q.id === qId);
    if (idx < 0) return;
    state.practice.mode = 'all';
    state.practice.topic = 'all';
    state.practice.lecture = 'all';
    state.practice.source = 'all';
    state.practice.search = '';
    state.practice.shuffle = false;
    state.practice.shuffledList = null;
    state.practice.index = idx;
    state.practice.flipped = false;
    state.ai.openForQId = qId;
    state.view = 'practice';
    render();
  }

  function getNotesForChapter(chId, aiNotes) {
    if (!Array.isArray(aiNotes) || !aiNotes.length) return [];
    if (chId === 'bay-de-thi-tong-hop' || chId === 'ttnt-cong-thuc-bai-tap' || chId === 'tmdt-bang-tra-cuu') return aiNotes;
    const f = curChapterToFilter()[chId];
    if (f && f.lecture && f.lecture !== 'all') {
      return aiNotes.filter((n) => String(n.lecture || '') === String(f.lecture) || n.chapterId === chId);
    }
    return aiNotes.filter((n) => n.chapterId === chId);
  }

  function renderAiTutorDrawer(curQ, userSel, allowAsk, lockReason) {
    const sub = curSubjectProgress();
    const qId = curQ.id;
    const isOpen = state.ai.openForQId === qId;
    const chat = sub.aiChats[qId] || [];
    const savedNotesCount = sub.aiNotes.filter((n) => n.questionId === qId).length;
    const hasKey = !!(state.aiConfig.apiKey || '').trim();
    const draft = state.ai.draftNote && state.ai.draftNote.questionId === qId ? state.ai.draftNote : null;
    const hasAiReply = chat.some((m) => m.role === 'ai');

    const toggleBtn = `
      <button class="btn btn-outline btn-sm" id="ai-toggle-btn" style="${isOpen ? 'border-color:var(--primary);color:var(--primary);background:var(--primary-soft);' : ''}">
        ${ICONS.spark} ${isOpen ? 'Ẩn Gia sư AI' : 'Hỏi AI câu này'}
        ${savedNotesCount ? `<span class="tag tag-success" style="margin-left:0.25rem;padding:0.08rem 0.42rem;">${savedNotesCount} note</span>` : ''}
      </button>
    `;

    if (!isOpen) return `<div class="row" style="margin-top:0.85rem;">${toggleBtn}</div>`;

    if (!allowAsk) {
      return `
        <div class="ai-panel">
          <div class="row-between">
            <div class="row" style="font-weight:700;font-size:0.9rem;">${ICONS.spark} Gia sư AI (Gemini)</div>
            ${toggleBtn}
          </div>
          <div class="callout warn" style="margin:0;">
            ${esc(lockReason || 'Hỏi AI tạm khóa trong lúc đang thi thử. Bạn có thể hỏi ngay sau khi bấm Nộp bài (hoặc bật cho phép trong Cài đặt AI).')}
          </div>
        </div>
      `;
    }

    const wrongPrompt =
      Array.isArray(userSel) && userSel.length && !isSelectionCorrect(userSel, curQ.correct)
        ? 'Vì sao đáp án tôi vừa chọn bị sai và đáp án đúng khác ở điểm nào?'
        : 'Giải thích dễ hiểu bản chất câu hỏi này theo slide chuẩn';

    return `
      <div class="ai-panel">
        <div class="row-between">
          <div class="row" style="font-weight:700;font-size:0.9rem;">
            ${ICONS.spark} Gia sư AI · ${esc(state.aiConfig.model)}
            ${curQ.lecture ? `<span class="tag">Ngữ cảnh Lecture ${curQ.lecture}</span>` : ''}
          </div>
          <div class="row">
            ${!hasKey ? `<button class="btn btn-outline btn-sm" id="ai-open-settings-inline">${ICONS.settings} Nhập API Key</button>` : ''}
            ${chat.length ? `<button class="btn btn-ghost btn-sm" id="ai-clear-chat-btn">Xóa chat</button>` : ''}
            ${toggleBtn}
          </div>
        </div>

        <div class="ai-chip-row">
          <button class="ai-chip" data-ai-quick="${esc(wrongPrompt)}">${esc(wrongPrompt)}</button>
          <button class="ai-chip" data-ai-quick="Phân tích nhanh từng phương án A, B, C, D vì sao đúng/sai.">Phân tích từng đáp án</button>
          <button class="ai-chip" data-ai-quick="Cho 1 mẹo nhớ ngắn gọn nhất để không dính bẫy câu này.">Mẹo nhớ tránh bẫy</button>
        </div>

        ${
          chat.length || (state.ai.loading && state.ai.streamingText)
            ? `<div class="ai-thread" id="ai-thread">
                ${chat
                  .map((m) =>
                    m.role === 'user'
                      ? `<div class="ai-msg ai-msg-user">${esc(m.text)}</div>`
                      : `<div class="ai-msg ai-msg-ai">${window.StudyAI.renderMarkdownSafe(m.text, esc)}</div>`
                  )
                  .join('')}
                ${
                  state.ai.loading && state.ai.streamingText
                    ? `<div class="ai-msg ai-msg-ai" id="ai-stream-bubble">${window.StudyAI.renderMarkdownSafe(state.ai.streamingText, esc)}</div>`
                    : ''
                }
              </div>`
            : `<div style="font-size:0.83rem;color:var(--text-muted);">Chọn gợi ý phía trên hoặc đặt câu hỏi bất kỳ về câu này. AI đã đọc sẵn đáp án chuẩn &amp; kiến thức ${curQ.lecture ? `Lecture ${curQ.lecture}` : 'môn học'} để giải thích chính xác.</div>`
        }

        ${
          state.ai.loading
            ? `<div class="row-between" style="font-size:0.84rem;color:var(--primary);font-weight:600;">
                <span>${state.ai.streamingText ? 'Đang trả lời...' : `Đang hỏi Gemini (${esc(state.aiConfig.model)})...`} <span id="ai-elapsed-sec">${state.ai.elapsedSec}s</span></span>
                <button class="btn btn-outline btn-sm" id="ai-cancel-btn">Dừng</button>
              </div>`
            : ''
        }
        ${
          state.ai.error
            ? `<div class="callout warn" style="margin:0;">${esc(state.ai.error)}</div>`
            : ''
        }

        <div class="row" style="align-items:stretch;">
          <input class="input" id="ai-chat-input" style="flex:1;min-width:200px;" placeholder="Hỏi thêm AI (VD: Tại sao không chọn câu C?)..." value="${esc(state.ai.input)}" ${state.ai.loading ? 'disabled' : ''} />
          <button class="btn btn-primary btn-sm" id="ai-send-btn" ${state.ai.loading ? 'disabled' : ''}>Gửi</button>
          ${
            hasAiReply
              ? `<button class="btn btn-success btn-sm" id="ai-extract-note-btn" ${state.ai.loading || state.ai.extracting ? 'disabled' : ''}>
                  ${state.ai.extracting ? 'Đang chắt lọc...' : `Chốt vào Kiến thức ${curQ.lecture ? `L${curQ.lecture}` : 'chương'}`}
                </button>`
              : ''
          }
        </div>

        ${
          draft
            ? `<div class="ai-draft-card">
                <div class="row-between">
                  <strong style="font-size:0.88rem;">Xem trước Ghi chú sẽ lưu vào Tổng hợp kiến thức (${curQ.lecture ? `Lecture ${curQ.lecture}` : 'Chương'})</strong>
                  <button class="btn btn-ghost btn-sm" id="ai-draft-cancel">Hủy</button>
                </div>
                <input class="input" id="ai-draft-title" placeholder="Tiêu đề ngắn..." value="${esc(draft.title)}" />
                <textarea class="ai-textarea" id="ai-draft-takeaway" placeholder="Kiến thức cốt lõi...">${esc(draft.takeaway)}</textarea>
                <input class="input" id="ai-draft-trap" placeholder="Lưu ý bẫy dễ nhầm..." value="${esc(draft.trap)}" />
                <div class="row-between">
                  <span style="font-size:0.78rem;color:var(--text-secondary);">Gắn kèm câu #${esc(curQ.id)} để ôn lại 1 chạm</span>
                  <button class="btn btn-primary btn-sm" id="ai-draft-save">Lưu vào Kiến thức chương</button>
                </div>
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderAiSettingsModal() {
    if (!state.ai.modalOpen) return '';
    const sub = curSubjectProgress();
    const cfg = state.aiConfig;
    const models = cfg.availableModels.includes(cfg.model)
      ? cfg.availableModels
      : [cfg.model, ...cfg.availableModels];

    return `
      <div class="modal-backdrop" id="ai-modal-backdrop">
        <div class="modal-box stack-md">
          <div class="row-between">
            <div>
              <h2 style="margin:0;font-size:1.15rem;font-weight:800;">Cài đặt Gia sư AI (Gemini)</h2>
              <div style="font-size:0.82rem;color:var(--text-muted);">Chạy trực tiếp trên web tĩnh bằng Gemini API Key cá nhân</div>
            </div>
            <button class="btn btn-outline btn-sm" id="ai-modal-close">Đóng</button>
          </div>

          <div class="stack-sm">
            <label style="font-size:0.84rem;font-weight:700;">Gemini API Key (Google AI Studio)</label>
            <div class="row">
              <input class="input" id="ai-key-input" type="${state.ai.keyVisible ? 'text' : 'password'}" style="flex:1;" placeholder="Dán API Key (bắt đầu bằng AQ. hoặc AIza...)" value="${esc(cfg.apiKey)}" />
              <button class="btn btn-outline btn-sm" id="ai-key-toggle">${state.ai.keyVisible ? 'Ẩn' : 'Hiện'}</button>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);">
              Key chỉ lưu trong trình duyệt của máy bạn (<code>localStorage</code>). Lấy key miễn phí tại <code>aistudio.google.com/apikey</code>.
            </div>
          </div>

          <div class="stack-sm">
            <label style="font-size:0.84rem;font-weight:700;">Model Gemini sử dụng</label>
            <div class="row">
              <select class="select" id="ai-model-select" style="flex:1;">
                ${models.map((m) => `<option value="${esc(m)}" ${cfg.model === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
              </select>
              <button class="btn btn-outline btn-sm" id="ai-fetch-models-btn">Kiểm tra Key &amp; Tải Model</button>
            </div>
          </div>

          <label class="row" style="font-size:0.86rem;cursor:pointer;">
            <input type="checkbox" id="ai-allow-exam-cb" ${cfg.allowInActiveExam ? 'checked' : ''} />
            <span>Cho phép bấm "Hỏi AI" ngay trong lúc đang làm bài Thi thử (mặc định mở sau khi Nộp bài)</span>
          </label>

          ${state.ai.modalMsg ? `<div class="callout tip" style="margin:0;">${esc(state.ai.modalMsg)}</div>` : ''}

          <div style="border-top:1px solid var(--border);padding-top:0.85rem;" class="stack-sm">
            <div style="font-size:0.84rem;font-weight:700;">Sao lưu &amp; Đồng bộ Ghi chú AI — ${esc(curSubjectMeta().name)} (${sub.aiNotes.length} ghi chú)</div>
            <div class="row">
              <button class="btn btn-outline btn-sm" id="ai-export-md-btn" ${sub.aiNotes.length ? '' : 'disabled'}>Xuất Ghi chú (.md)</button>
              <button class="btn btn-outline btn-sm" id="ai-export-json-btn" ${sub.aiNotes.length ? '' : 'disabled'}>Xuất Backup (.json)</button>
              <label class="btn btn-outline btn-sm" style="margin:0;">
                Nhập Backup (.json)
                <input type="file" id="ai-import-json-input" accept=".json,application/json" style="display:none;" />
              </label>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== RENDERERS ====================

  function renderSidebar() {
    const subj = curSubjectMeta();
    const data = curData();
    const essayMode = isEssayMode();
    const isEmpty = data.questions.length === 0 && data.knowledge.length === 0 && !(data.essays || []).length;
    const hasKey = !!(state.aiConfig.apiKey || '').trim();

    const navItems = essayMode
      ? [
          { id: 'overview', label: 'Tổng quan', icon: ICONS.home },
          { id: 'knowledge', label: 'Hướng dẫn vẽ 5 biểu đồ', icon: ICONS.book },
          { id: 'practice', label: 'Tập vẽ theo từng đề', icon: ICONS.play },
          { id: 'exam', label: 'Thi thử 75 phút', icon: ICONS.check },
        ]
      : [
          { id: 'overview', label: 'Tổng quan', icon: ICONS.home },
          { id: 'knowledge', label: 'Tổng hợp kiến thức', icon: ICONS.book },
          { id: 'practice', label: 'Luyện tập', icon: ICONS.play },
          { id: 'exam', label: 'Thi thử', icon: ICONS.check },
        ];

    return `
      <div class="mobile-bar">
        <div class="row">
          <div class="brand-mark">SH</div>
          <span style="font-weight:700;font-size:0.95rem;">${esc(subj.name)}</span>
        </div>
        <button class="btn btn-outline btn-sm" id="mobile-menu-btn">
          ${ICONS.menu} Môn & Menu
        </button>
      </div>

      <aside class="sidebar ${state.mobileMenuOpen ? '' : 'mobile-collapsed'}">
        <div>
          <div class="brand">
            <div class="brand-mark">SH</div>
            <div>
              <div class="brand-title">StudyHub</div>
              <div class="brand-sub">Hệ thống ôn thi theo môn</div>
            </div>
          </div>

          <div class="side-section-label">Khu vực môn học</div>
          <div class="subject-list">
            ${SUBJECTS.map((s) => {
              const sData = SUBJECT_DATA[s.id] || { questions: [] };
              const isEssaySubj = s.examMode === 'essay' || sData.examMode === 'essay';
              const qLen = (sData.questions || []).length;
              const exLen = (sData.essayExams || []).length;
              const countLabel = isEssaySubj ? (exLen > 0 ? `${exLen} đề` : 'Tự luận') : qLen > 0 ? `${qLen} câu` : 'Trống';
              const isAct = s.id === state.subjectId;
              return `
                <button class="subject-btn ${isAct ? 'active' : ''}" data-switch-subject="${s.id}">
                  <span class="row" style="gap:0.55rem;min-width:0;">
                    <span class="subject-dot" style="background:${s.accent};"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(s.name)}</span>
                  </span>
                  <span class="subject-count">${countLabel}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${
            !isEmpty
              ? `
            <div class="side-section-label">Trong môn: ${esc(subj.code)}</div>
            <nav class="nav-list">
              ${navItems
                .map(
                  (item) => `
                  <button class="nav-item ${state.view === item.id ? 'active' : ''}" data-nav="${item.id}">
                    ${item.icon}
                    <span>${esc(item.label)}</span>
                  </button>`
                )
                .join('')}
            </nav>`
              : ''
          }
        </div>

        <div class="sidebar-footer stack-sm">
          <button class="btn btn-outline btn-sm" id="ai-open-settings-btn" style="width:100%;justify-content:space-between;">
            <span class="row" style="gap:0.45rem;">
              <span class="ai-dot ${hasKey ? 'ready' : 'off'}"></span>
              <span>Gia sư AI (Gemini)</span>
            </span>
            ${ICONS.settings}
          </button>
          <div class="row-between">
            <span style="font-size:0.78rem;color:var(--text-muted);">Giao diện</span>
            <button class="btn btn-outline btn-sm" id="theme-toggle-btn">
              ${state.theme === 'light' ? `${ICONS.moon} Tối` : `${ICONS.sun} Sáng`}
            </button>
          </div>
        </div>
      </aside>
    `;
  }

  function renderEmptySubject() {
    const subj = curSubjectMeta();
    return `
      <div class="empty-box">
        <div style="color:var(--text-muted);margin-bottom:0.75rem;">${ICONS.folder}</div>
        <span class="tag" style="margin-bottom:0.75rem;">Mã môn: ${esc(subj.code)}</span>
        <h1 style="margin:0 0 0.4rem;font-size:1.45rem;font-weight:800;">${esc(subj.name)}</h1>
        <p style="margin:0 0 1.4rem;color:var(--text-secondary);font-size:0.93rem;">
          ${esc(subj.subtitle)}. Khu vực môn học này hiện đang để trống, chưa có dữ liệu câu hỏi hay tài liệu ôn tập.
        </p>

        <div class="grid-3" style="text-align:left;margin-bottom:1.4rem;">
          <div class="card" style="padding:0.9rem;">
            <div class="stat-label">Câu hỏi</div>
            <div style="font-size:1.2rem;font-weight:800;">0</div>
          </div>
          <div class="card" style="padding:0.9rem;">
            <div class="stat-label">Đề thi thử</div>
            <div style="font-size:1.2rem;font-weight:800;">0</div>
          </div>
          <div class="card" style="padding:0.9rem;">
            <div class="stat-label">Kiến thức</div>
            <div style="font-size:1.2rem;font-weight:800;">0 chương</div>
          </div>
        </div>

        <div style="font-size:0.84rem;color:var(--text-muted);background:var(--bg);padding:0.85rem 1rem;border-radius:var(--radius-sm);border:1px solid var(--border);text-align:left;">
          Để nạp nội dung cho môn này sau này, thêm câu hỏi & kiến thức vào tệp
          <code>data/${esc(subj.id)}/index.js</code>.
        </div>
      </div>
    `;
  }

  function renderOverview() {
    const subj = curSubjectMeta();
    const data = curData();
    const sub = curSubjectProgress();
    const total = data.questions.length;
    const answeredIds = Object.keys(sub.progress);
    const correctCount = answeredIds.filter((id) => sub.progress[id]?.correct).length;
    const wrongCount = answeredIds.filter((id) => sub.progress[id] && !sub.progress[id].correct).length;
    const accuracy = answeredIds.length ? Math.round((correctCount / answeredIds.length) * 100) : 0;

    return `
      <div class="stack">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(subj.name)}</h1>
            <p class="page-desc">${esc(subj.subtitle)}</p>
          </div>
          <div class="row">
            <button class="btn btn-outline" data-nav="knowledge">${ICONS.book} Kiến thức</button>
            <button class="btn btn-primary" data-nav="practice">${ICONS.play} Luyện tập</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="card">
            <div class="stat-label">Đã hoàn thành</div>
            <div class="stat-value">${answeredIds.length} <span style="font-size:0.95rem;font-weight:600;color:var(--text-muted);">/ ${total} câu</span></div>
            <div class="progress-track" style="margin-top:0.65rem;">
              <div class="progress-fill" style="width:${total ? Math.round((answeredIds.length / total) * 100) : 0}%"></div>
            </div>
          </div>
          <div class="card">
            <div class="stat-label">Tỷ lệ trả lời đúng</div>
            <div class="stat-value" style="color:var(--success);">${accuracy}%</div>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.25rem;">${correctCount} đúng / ${answeredIds.length} câu đã làm</div>
          </div>
          <div class="card">
            <div class="stat-label">Cần ôn lại</div>
            <div class="stat-value" style="color:var(--danger);">${wrongCount} <span style="font-size:0.9rem;font-weight:600;color:var(--text-muted);">sai · ${sub.bookmarks.length} đã lưu</span></div>
            <div class="row" style="margin-top:0.45rem;">
              <button class="btn btn-outline btn-sm" id="ov-open-wrong">Ôn câu sai</button>
              <button class="btn btn-ghost btn-sm" id="ov-reset-progress">Đặt lại</button>
            </div>
          </div>
        </div>

        ${(() => {
          const notes = sub.aiNotes || [];
          const hasKey = !!(state.aiConfig.apiKey || '').trim();
          if (!notes.length && hasKey) return '';
          const byLec = {};
          notes.forEach((n) => {
            if (n.lecture) byLec[n.lecture] = (byLec[n.lecture] || 0) + 1;
          });
          const topLec = Object.entries(byLec).sort((a, b) => b[1] - a[1])[0];
          return `
            <div class="card row-between" style="border-color:var(--primary);background:var(--primary-soft);">
              <div>
                <div style="font-weight:700;font-size:0.95rem;">
                  ${ICONS.spark} ${notes.length ? `Đã lưu ${notes.length} ghi chú từ Gia sư AI` : 'Gia sư AI (Gemini) sẵn sàng hỗ trợ giải thích từng câu'}
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:0.2rem;">
                  ${
                    notes.length
                      ? `Hỏi nhiều nhất ở ${topLec ? `Lecture ${topLec[0]} (${topLec[1]} ghi chú)` : 'các chuyên đề'} — đã gắn vào tab Tổng hợp kiến thức để bạn ôn lại.`
                      : 'Gắn Gemini API Key miễn phí từ Google AI Studio để bấm "Hỏi AI" ngay khi làm câu khó và tự chắt lọc lưu vào Kiến thức chương.'
                  }
                </div>
              </div>
              <div class="row">
                ${notes.length ? `<button class="btn btn-primary btn-sm" data-nav="knowledge">Xem ghi chú</button>` : ''}
                <button class="btn btn-outline btn-sm" id="ov-open-ai-settings">${hasKey ? 'Cài đặt AI' : 'Gắn API Key'}</button>
              </div>
            </div>
          `;
        })()}

        <div>
          <div class="row-between" style="margin-bottom:0.7rem;">
            <h2 style="margin:0;font-size:1.05rem;font-weight:700;">Chuyên đề (${data.topics.length})</h2>
            <span style="font-size:0.83rem;color:var(--text-muted);">Tổng hợp ${total} câu hỏi</span>
          </div>
          <div class="topic-list">
            ${data.topics
              .map((t) => {
                const tQs = data.questions.filter((q) => q.topic === t.id);
                const tDone = tQs.filter((q) => sub.progress[q.id]?.correct).length;
                const pct = tQs.length ? Math.round((tDone / tQs.length) * 100) : 0;
                return `
                  <div class="topic-row">
                    <div style="font-weight:600;font-size:0.93rem;">${esc(t.name)}</div>
                    <div class="topic-hide-sm" style="font-size:0.84rem;color:var(--text-muted);">${tQs.length} câu</div>
                    <div class="topic-hide-sm">
                      <div class="row-between" style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.25rem;">
                        <span>Thuộc</span><span>${pct}%</span>
                      </div>
                      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                    </div>
                    <div style="text-align:right;">
                      <button class="btn btn-outline btn-sm" data-topic-start="${t.id}">Luyện</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div>
          <div class="row-between" style="margin-bottom:0.7rem;">
            <h2 style="margin:0;font-size:1.05rem;font-weight:700;">Bộ đề thi thử nhanh</h2>
            <button class="btn btn-ghost btn-sm" data-nav="exam">Xem tất cả →</button>
          </div>
          <div class="grid-3">
            ${data.sources
              .slice(0, 3)
              .map((s) => {
                const cnt = data.questions.filter((q) => q.sources.includes(s.id)).length;
                return `
                  <div class="card stack-sm" style="justify-content:space-between;">
                    <div>
                      <div class="row" style="margin-bottom:0.4rem;">
                        <span class="tag tag-primary">${cnt} câu</span>
                        <span class="tag">${s.durationMin} phút</span>
                      </div>
                      <div style="font-weight:700;font-size:0.97rem;">${esc(s.name)}</div>
                      <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:0.25rem;">${esc(s.desc)}</div>
                    </div>
                    <button class="btn btn-outline btn-sm" style="width:100%;" data-exam-start="${s.id}">Bắt đầu làm đề</button>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  function getVisibleExamQuestions() {
    const ex = state.exam;
    if (!ex.active) return [];
    const allQs = ex.active.questions;
    return ex.submitted && ex.reviewWrongOnly
      ? allQs.filter((q) => !isSelectionCorrect(ex.answers[q.id] || [], q.correct))
      : allQs;
  }

  function selectPracticeOption(q, optIdx) {
    if (!q || state.practice.checked[q.id] || optIdx < 0 || optIdx >= q.options.length) return;
    if (q.type === 'single') {
      state.practice.drafts[q.id] = [optIdx];
      state.practice.checked[q.id] = true;
      recordAnswer(q.id, isSelectionCorrect([optIdx], q.correct));
    } else {
      const cur = state.practice.drafts[q.id] || [];
      state.practice.drafts[q.id] = cur.includes(optIdx)
        ? cur.filter((x) => x !== optIdx)
        : [...cur, optIdx];
    }
    render();
  }

  function stepPractice(delta, listLen) {
    if (listLen <= 0) return;
    const nextIdx = Math.max(0, Math.min(listLen - 1, state.practice.index + delta));
    if (nextIdx === state.practice.index) return;
    state.practice.index = nextIdx;
    state.practice.flipped = false;
    render();
  }

  function selectExamOption(q, optIdx) {
    const ex = state.exam;
    if (!q || !ex.active || ex.submitted || optIdx < 0 || optIdx >= q.options.length) return;
    if (q.type === 'single') {
      ex.answers[q.id] = [optIdx];
    } else {
      const cur = ex.answers[q.id] || [];
      ex.answers[q.id] = cur.includes(optIdx)
        ? cur.filter((x) => x !== optIdx)
        : [...cur, optIdx];
    }
    render();
  }

  function stepExam(delta, visibleLen) {
    const ex = state.exam;
    if (!ex.active || visibleLen <= 0) return;
    const nextIdx = Math.max(0, Math.min(visibleLen - 1, ex.index + delta));
    if (nextIdx === ex.index) return;
    ex.index = nextIdx;
    render();
  }

  function handleQuizKeydown(e) {
    if (!e || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.zoomImage) {
      if (e.key === 'Escape') {
        e.preventDefault();
        state.zoomImage = null;
        render();
      }
      return;
    }
    if (state.ai?.modalOpen || isEssayMode()) return;
    const t = e.target;
    const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return;

    const key = e.key || '';
    const code = e.code || '';
    let numIdx = -1;
    if (key >= '1' && key <= '5') {
      numIdx = Number(key) - 1;
    } else if (key === 'Process' && !e.shiftKey && /^(Digit|Numpad)[1-5]$/.test(code)) {
      numIdx = Number(code.slice(-1)) - 1;
    }

    if (state.view === 'practice') {
      const pList = getPracticeList();
      if (!pList.length) return;
      const curPQ = pList[state.practice.index];
      if (key === 'ArrowLeft') {
        e.preventDefault();
        stepPractice(-1, pList.length);
        return;
      }
      if (key === 'ArrowRight') {
        e.preventDefault();
        stepPractice(1, pList.length);
        return;
      }
      if (numIdx >= 0 && state.practice.mode !== 'flashcard' && curPQ && numIdx < curPQ.options.length) {
        if (!state.practice.checked[curPQ.id]) {
          e.preventDefault();
          selectPracticeOption(curPQ, numIdx);
        }
        return;
      }
      if ((key === ' ' || key === 'Enter') && state.practice.mode === 'flashcard' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        state.practice.flipped = !state.practice.flipped;
        render();
        return;
      }
      if (key === 'Enter' && curPQ && curPQ.type === 'multi' && !state.practice.checked[curPQ.id] && tag !== 'BUTTON' && tag !== 'A') {
        const sel = state.practice.drafts[curPQ.id] || [];
        if (sel.length > 0) {
          e.preventDefault();
          state.practice.checked[curPQ.id] = true;
          recordAnswer(curPQ.id, isSelectionCorrect(sel, curPQ.correct));
          render();
        }
      }
      return;
    }

    if (state.view === 'exam' && state.exam.active) {
      const visibleQs = getVisibleExamQuestions();
      if (!visibleQs.length) return;
      const curEQ = visibleQs[state.exam.index];
      if (key === 'ArrowLeft') {
        e.preventDefault();
        stepExam(-1, visibleQs.length);
        return;
      }
      if (key === 'ArrowRight') {
        e.preventDefault();
        stepExam(1, visibleQs.length);
        return;
      }
      if (numIdx >= 0 && !state.exam.submitted && curEQ && numIdx < curEQ.options.length) {
        e.preventDefault();
        selectExamOption(curEQ, numIdx);
      }
    }
  }

  function renderPractice() {
    const data = curData();
    const sub = curSubjectProgress();
    const p = state.practice;
    const list = getPracticeList();
    if (p.index >= list.length) p.index = Math.max(0, list.length - 1);
    const curQ = list[p.index];

    const wrongCount = data.questions.filter((q) => sub.progress[q.id] && !sub.progress[q.id].correct).length;

    const modeTabs = [
      { id: 'all', label: 'Tất cả' },
      { id: 'unanswered', label: 'Chưa làm' },
      { id: 'wrong', label: `Câu sai (${wrongCount})` },
      { id: 'bookmarked', label: `Đã lưu (${sub.bookmarks.length})` },
      { id: 'flashcard', label: 'Flashcard' },
    ];

    const toolbarHTML = `
      <div class="stack-sm">
        <div class="row-between">
          <div class="seg-tabs">
            ${modeTabs
              .map(
                (m) =>
                  `<button class="seg-tab ${p.mode === m.id ? 'active' : ''}" data-prac-mode="${m.id}">${esc(m.label)}</button>`
              )
              .join('')}
          </div>
          <div class="row">
            <button class="btn btn-outline btn-sm ${p.shuffle ? 'btn-ghost active' : ''}" id="prac-shuffle-btn">
              ${p.shuffle ? 'Đang xáo trộn' : 'Xáo trộn'}
            </button>
            <button class="btn btn-outline btn-sm" id="prac-jump-toggle">
              ${ICONS.grid} Bảng câu (${list.length})
            </button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:0.65rem;">
          <select class="select" id="prac-topic">
            <option value="all" ${p.topic === 'all' ? 'selected' : ''}>Tất cả chuyên đề</option>
            ${data.topics
              .map(
                (t) =>
                  `<option value="${t.id}" ${p.topic === t.id ? 'selected' : ''}>${esc(t.name)}</option>`
              )
              .join('')}
          </select>
          <select class="select" id="prac-lecture">
            <option value="all" ${p.lecture === 'all' ? 'selected' : ''}>Tất cả Chương / Lecture</option>
            ${Object.entries(curLectureLabels())
              .map(
                ([k, lbl]) =>
                  `<option value="${k}" ${p.lecture === String(k) ? 'selected' : ''}>${esc(lbl)}</option>`
              )
              .join('')}
          </select>
          <select class="select" id="prac-source">
            <option value="all" ${p.source === 'all' ? 'selected' : ''}>Tất cả nguồn đề</option>
            ${data.sources
              .map(
                (s) =>
                  `<option value="${s.id}" ${p.source === s.id ? 'selected' : ''}>${esc(s.name)}</option>`
              )
              .join('')}
          </select>
          <input class="input" id="prac-search" placeholder="${esc(data.searchPlaceholder || 'Tìm từ khóa (VD: OSPF, NTFS, IDS)...')}" value="${esc(p.search)}" />
        </div>
      </div>
    `;

    let jumpDrawer = '';
    if (p.showJump && list.length > 0) {
      jumpDrawer = `
        <div class="jump-drawer">
          ${list
            .map((q, idx) => {
              const pr = sub.progress[q.id];
              let cls = 'palette-cell';
              if (idx === p.index) cls += ' current';
              if (pr?.correct) cls += ' correct';
              else if (pr && !pr.correct) cls += ' wrong';
              return `<button class="${cls}" data-prac-jump="${idx}">${idx + 1}</button>`;
            })
            .join('')}
        </div>
      `;
    }

    if (!curQ) {
      return `
        <div class="quiz-container stack-md">
          <div class="page-header" style="padding-bottom:0.85rem;">
            <div>
              <h1 class="page-title" style="font-size:1.35rem;">Luyện tập — ${esc(curSubjectMeta().name)}</h1>
            </div>
          </div>
          ${toolbarHTML}
          <div class="card" style="text-align:center;padding:3rem 1.25rem;">
            <p style="margin:0 0 0.85rem;color:var(--text-secondary);">Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
            <button class="btn btn-outline" id="prac-reset-filters">Hiển thị lại tất cả</button>
          </div>
        </div>
      `;
    }

    if (p.mode === 'flashcard') {
      return `
        <div class="quiz-container stack-md">
          <div class="page-header" style="padding-bottom:0.85rem;">
            <div>
              <h1 class="page-title" style="font-size:1.35rem;">Ôn nhanh Flashcard</h1>
              <p class="page-desc">Tự động ưu tiên các câu bạn làm sai hoặc đã đánh dấu</p>
            </div>
          </div>
          ${toolbarHTML}
          ${jumpDrawer}
          <div class="flashcard" id="prac-flashcard">
            <div class="row-between">
              <span class="tag tag-primary">Thẻ ${p.index + 1} / ${list.length}</span>
              <span class="tag">${esc(topicShort(curQ.topic))}</span>
            </div>
            <div style="font-size:1.08rem;font-weight:700;line-height:1.55;">${esc(curQ.question)}</div>
            ${
              !p.flipped
                ? `<div style="font-size:0.86rem;color:var(--primary);font-weight:600;">Nhấn vào thẻ để xem đáp án và giải thích</div>`
                : `<div style="border-top:1px solid var(--border);padding-top:0.9rem;">
                     <div style="font-weight:700;color:var(--success);margin-bottom:0.35rem;">
                       Đáp án: ${curQ.correct.map((i) => `${LETTERS[i]}. ${esc(curQ.options[i])}`).join(' | ')}
                     </div>
                     <div style="font-size:0.89rem;color:var(--text-secondary);">${esc(curQ.explanation)}</div>
                   </div>`
            }
          </div>
          <div class="row-between">
            <button class="btn btn-outline" id="prac-prev" title="Phím tắt: ←" ${p.index === 0 ? 'disabled' : ''}>← Thẻ trước</button>
            <button class="btn btn-primary" id="prac-next" title="Phím tắt: →" ${p.index >= list.length - 1 ? 'disabled' : ''}>Thẻ tiếp →</button>
          </div>
          <div class="kbd-hint">
            <span>Phím tắt:</span>
            <kbd>←</kbd> <kbd>→</kbd> <span>chuyển thẻ</span>
            <span>·</span>
            <kbd>Space</kbd> <span>lật thẻ</span>
          </div>
        </div>
      `;
    }

    const sel = p.drafts[curQ.id] || [];
    const isChecked = !!p.checked[curQ.id];
    const isBM = sub.bookmarks.includes(curQ.id);

    return `
      <div class="quiz-container stack-md">
        <div class="page-header" style="padding-bottom:0.85rem;">
          <div>
            <h1 class="page-title" style="font-size:1.35rem;">Luyện tập — ${esc(curSubjectMeta().name)}</h1>
          </div>
        </div>

        ${toolbarHTML}
        ${jumpDrawer}

        <div class="card" style="padding:1.5rem;">
          <div class="row-between" style="margin-bottom:1rem;">
            <div class="row">
              <span class="tag tag-primary">Câu ${p.index + 1} / ${list.length}</span>
              ${curQ.lecture ? `<span class="tag">Lecture ${curQ.lecture}</span>` : ''}
              ${curQ.bloom && BLOOM_LABELS[curQ.bloom] ? `<span class="tag">${esc(BLOOM_LABELS[curQ.bloom])}</span>` : ''}
              <span class="tag">${esc(topicShort(curQ.topic))}</span>
              ${curQ.sources.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}
              ${curQ.type === 'multi' ? `<span class="tag tag-warning">Chọn ${curQ.correct.length} đáp án</span>` : ''}
            </div>
            <button class="btn btn-outline btn-sm" id="prac-bm-btn" style="${isBM ? 'color:var(--warning);border-color:var(--warning);' : ''}">
              ${isBM ? ICONS.bookmarkFill : ICONS.bookmark} ${isBM ? 'Đã lưu' : 'Đánh dấu'}
            </button>
          </div>

          <h2 style="margin:0 0 1.2rem;font-size:1.08rem;font-weight:700;line-height:1.55;">
            ${esc(curQ.question)}
          </h2>

          <div class="stack-sm">
            ${curQ.options
              .map((opt, idx) => {
                const isSel = sel.includes(idx);
                const isCorr = curQ.correct.includes(idx);
                let cls = 'option-btn';
                if (isChecked) {
                  if (isCorr) cls += ' correct';
                  else if (isSel && !isCorr) cls += ' wrong';
                } else if (isSel) {
                  cls += ' selected';
                }
                return `
                  <button class="${cls}" ${isChecked ? 'disabled' : ''} data-prac-opt="${idx}" title="Phím tắt: ${idx + 1}">
                    <span class="option-key">${LETTERS[idx]}</span>
                    <span style="flex:1;">${esc(opt)}</span>
                    <span class="option-shortcut" aria-hidden="true">${idx + 1}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="row-between" style="margin-top:1.25rem;">
            <div class="row">
              ${curQ.type === 'multi' && !isChecked ? `<button class="btn btn-primary" id="prac-check-multi" ${sel.length === 0 ? 'disabled' : ''}>Kiểm tra</button>` : ''}
              ${!isChecked ? `<button class="btn btn-outline btn-sm" id="prac-reveal">Xem đáp án</button>` : `<button class="btn btn-outline btn-sm" id="prac-redo">Làm lại câu này</button>`}
            </div>
            <div class="row">
              <button class="btn btn-outline" id="prac-prev" title="Phím tắt: ←" ${p.index === 0 ? 'disabled' : ''}>← Trước</button>
              <button class="btn btn-primary" id="prac-next" title="Phím tắt: →" ${p.index >= list.length - 1 ? 'disabled' : ''}>Tiếp →</button>
            </div>
          </div>

          <div class="kbd-hint">
            <span>Phím tắt:</span>
            <kbd>1</kbd>–<kbd>${curQ.options.length}</kbd> <span>chọn đáp án ${LETTERS[0]}–${LETTERS[curQ.options.length - 1] || LETTERS[3]}</span>
            <span>·</span>
            <kbd>←</kbd> <kbd>→</kbd> <span>chuyển câu trước / sau</span>
          </div>

          ${
            isChecked
              ? `
            <div class="stack-sm" style="margin-top:1.15rem;">
              <div class="callout tip">
                <strong>Đáp án đúng: ${curQ.correct.map((i) => LETTERS[i]).join(', ')}</strong>
                <div style="margin-top:0.2rem;">${esc(curQ.explanation)}</div>
              </div>
              ${
                curQ.examNote
                  ? `<div class="callout warn"><strong>Lưu ý đáp án gốc:</strong> ${esc(curQ.examNote)}</div>`
                  : ''
              }
            </div>`
              : ''
          }

          ${renderAiTutorDrawer(curQ, sel, true)}
        </div>
      </div>
    `;
  }

  function renderExam() {
    const presets = getExamPresets();
    const ex = state.exam;
    const sub = curSubjectProgress();

    if (!ex.active) {
      const customFixed = presets.filter((p) => p.group === 'custom-fixed');
      const fixedMatrix = presets.filter((p) => p.group === 'matrix-fixed');
      const randomMatrix = presets.find((p) => p.group === 'matrix-random');
      const otherPresets = presets.filter((p) => p.group !== 'custom-fixed' && p.group !== 'matrix-fixed' && p.group !== 'matrix-random');
      const doneCustomCount = customFixed.filter((p) => sub.examHistory[p.id]).length;
      const doneMatrixCount = fixedMatrix.filter((p) => sub.examHistory[p.id]).length;
      const ms = getMatrixSummary();

      return `
        <div class="stack">
          <div class="page-header">
            <div>
              <h1 class="page-title">Thi thử — ${esc(curSubjectMeta().name)}</h1>
              <p class="page-desc">Bộ ${fixedMatrix.length || 10} đề chuẩn Ma trận chương trình (${ms.total} câu · ${ms.durationMin} phút)${customFixed.length ? ` cùng ${customFixed.length} bộ đề riêng` : ''} — tính giờ và chấm thang 10</p>
            </div>
          </div>

          ${
            customFixed.length
              ? `
            <div class="stack-md">
              <div class="row-between">
                <div>
                  <h2 style="margin:0;font-size:1.08rem;font-weight:800;">Bộ ${customFixed.length} Đề riêng (${esc(customFixed[0].name)} – ${esc(customFixed[customFixed.length - 1].name)})</h2>
                  <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:0.15rem;">
                    Tổng ${customFixed.reduce((acc, p) => acc + p.count, 0)} câu trích từ file Word "câu hỏi", chia đều không trùng lặp · Đã hoàn thành ${doneCustomCount}/${customFixed.length} đề
                  </div>
                </div>
              </div>

              <div class="grid-2">
                ${customFixed
                  .map((p) => {
                    const hist = sub.examHistory[p.id];
                    return `
                      <div class="card stack-sm" style="justify-content:space-between;${hist ? 'border-color:var(--success);' : 'border-color:var(--primary);'}">
                        <div>
                          <div class="row-between" style="margin-bottom:0.45rem;">
                            <div class="row">
                              <span class="tag tag-primary">${esc(p.name)}</span>
                              <span class="tag">${p.count} câu · ${p.durationMin}p</span>
                            </div>
                            ${
                              hist
                                ? `<span class="tag tag-success">Cao nhất: ${hist.bestScore10.toFixed(2)}/10</span>`
                                : `<span class="tag">Chưa làm</span>`
                            }
                          </div>
                          <h3 style="margin:0 0 0.3rem;font-size:1.01rem;font-weight:700;">${esc(p.name)}</h3>
                          <p style="margin:0;font-size:0.8rem;color:var(--text-secondary);line-height:1.45;">
                            ${esc(p.desc)}
                          </p>
                        </div>
                        <div class="row-between" style="padding-top:0.35rem;">
                          <span style="font-size:0.76rem;color:var(--text-muted);">
                            ${hist ? `Đã làm ${hist.attempts} lượt (gần nhất ${hist.lastScore10.toFixed(2)})` : `${p.count} câu từ file "câu hỏi.docx"`}
                          </span>
                          <button class="btn ${hist ? 'btn-outline' : 'btn-primary'} btn-sm" data-exam-start="${p.id}">
                            ${hist ? 'Thi lại' : 'Bắt đầu'}
                          </button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>`
              : ''
          }

          ${
            fixedMatrix.length
              ? `
            <div class="stack-md">
              <div class="row-between">
                <div>
                  <h2 style="margin:0;font-size:1.08rem;font-weight:800;">Bộ ${fixedMatrix.length} Đề thi chuẩn Ma trận chương trình</h2>
                  <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:0.15rem;">
                    Mỗi đề đúng ${ms.total} câu (${ms.nho} Nhớ · ${ms.hieu} Hiểu · ${ms.vd} Vận dụng · ${curMatrixSpec().length} chương) · Đã hoàn thành ${doneMatrixCount}/${fixedMatrix.length} đề
                  </div>
                </div>
                ${
                  randomMatrix
                    ? `<button class="btn btn-outline btn-sm" data-exam-start="${randomMatrix.id}">Tạo đề Ma trận ngẫu nhiên</button>`
                    : ''
                }
              </div>

              <div class="grid-2">
                ${fixedMatrix
                  .map((p) => {
                    const hist = sub.examHistory[p.id];
                    return `
                      <div class="card stack-sm" style="justify-content:space-between;${hist ? 'border-color:var(--success);' : 'border-color:var(--border-strong);'}">
                        <div>
                          <div class="row-between" style="margin-bottom:0.45rem;">
                            <div class="row">
                              <span class="tag tag-primary">Đề #${String(p.number).padStart(2, '0')}</span>
                              <span class="tag">${p.count} câu · ${p.durationMin}p</span>
                            </div>
                            ${
                              hist
                                ? `<span class="tag tag-success">Cao nhất: ${hist.bestScore10.toFixed(2)}/10</span>`
                                : `<span class="tag">Chưa làm</span>`
                            }
                          </div>
                          <h3 style="margin:0 0 0.3rem;font-size:1.01rem;font-weight:700;">${esc(p.name)}</h3>
                          <p style="margin:0;font-size:0.8rem;color:var(--text-secondary);line-height:1.45;">
                            Nguồn rải đều: ${esc(p.desc)}
                          </p>
                        </div>
                        <div class="row-between" style="padding-top:0.35rem;">
                          <span style="font-size:0.76rem;color:var(--text-muted);">
                            ${hist ? `Đã làm ${hist.attempts} lượt (gần nhất ${hist.lastScore10.toFixed(2)})` : `${p.originalSourceCount || 0} câu đề gốc + Slide chuẩn`}
                          </span>
                          <button class="btn ${hist ? 'btn-outline' : 'btn-primary'} btn-sm" data-exam-start="${p.id}">
                            ${hist ? 'Thi lại' : 'Bắt đầu'}
                          </button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>`
              : randomMatrix
              ? `
            <div class="card stack-sm" style="border-color:var(--primary);">
              <div class="row">
                <span class="tag tag-primary">${randomMatrix.count} câu</span>
                <span class="tag">${ICONS.clock} ${randomMatrix.durationMin} phút</span>
                <span class="tag tag-success">Chuẩn Ma trận</span>
              </div>
              <h3 style="margin:0;font-size:1.05rem;font-weight:700;">${esc(randomMatrix.name)}</h3>
              <p style="margin:0;font-size:0.87rem;color:var(--text-secondary);">${esc(randomMatrix.desc)}</p>
              <div><button class="btn btn-primary" data-exam-start="${randomMatrix.id}">Bắt đầu làm bài</button></div>
            </div>`
              : ''
          }

          ${
            otherPresets.length
              ? `
            <div class="stack-md">
              <div>
                <h2 style="margin:0;font-size:1.05rem;font-weight:800;">Đề theo từng nguồn gốc &amp; Đề tổng hợp</h2>
              </div>
              <div class="grid-2">
                ${otherPresets
                  .map((p) => {
                    const cnt = p.count ?? p.build().length;
                    const hist = sub.examHistory[p.id];
                    return `
                      <div class="card stack-sm" style="justify-content:space-between;">
                        <div>
                          <div class="row" style="margin-bottom:0.5rem;">
                            <span class="tag tag-primary">${cnt} câu</span>
                            <span class="tag">${ICONS.clock} ${p.durationMin} phút</span>
                            ${hist ? `<span class="tag tag-success">Cao nhất: ${hist.bestScore10.toFixed(2)}/10</span>` : ''}
                          </div>
                          <h3 style="margin:0 0 0.35rem;font-size:1.02rem;font-weight:700;">${esc(p.name)}</h3>
                          <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${esc(p.desc)}</p>
                        </div>
                        <div style="padding-top:0.4rem;">
                          <button class="btn btn-outline btn-sm" data-exam-start="${p.id}">Bắt đầu làm bài</button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>`
              : ''
          }
        </div>
      `;
    }

    const allQs = ex.active.questions;
    const visibleQs = getVisibleExamQuestions();
    if (ex.index >= visibleQs.length) ex.index = Math.max(0, visibleQs.length - 1);
    const curQ = visibleQs[ex.index];
    const answeredCount = allQs.filter((q) => (ex.answers[q.id] || []).length > 0).length;

    let resultBanner = '';
    if (ex.submitted) {
      let correctCount = 0;
      const byTopic = {};
      const byLecture = {};
      const byBloom = { nho: { total: 0, correct: 0 }, hieu: { total: 0, correct: 0 }, 'van-dung': { total: 0, correct: 0 } };
      allQs.forEach((q) => {
        const ok = isSelectionCorrect(ex.answers[q.id] || [], q.correct);
        if (ok) correctCount++;
        if (!byTopic[q.topic]) byTopic[q.topic] = { total: 0, correct: 0 };
        byTopic[q.topic].total++;
        if (ok) byTopic[q.topic].correct++;
        if (q.lecture) {
          if (!byLecture[q.lecture]) byLecture[q.lecture] = { total: 0, correct: 0 };
          byLecture[q.lecture].total++;
          if (ok) byLecture[q.lecture].correct++;
        }
        if (q.bloom && byBloom[q.bloom]) {
          byBloom[q.bloom].total++;
          if (ok) byBloom[q.bloom].correct++;
        }
      });
      const score10 = allQs.length ? ((correctCount / allQs.length) * 10).toFixed(2) : '0.00';
      const hasLectureStats = Object.keys(byLecture).length > 0;
      resultBanner = `
        <div class="card" style="border-color:var(--success);background:var(--success-soft);">
          <div class="row-between" style="margin-bottom:0.75rem;">
            <div>
              <div style="font-size:0.82rem;font-weight:600;color:var(--text-secondary);">Kết quả bài thi</div>
              <div style="font-size:1.45rem;font-weight:800;">
                ${score10} / 10 điểm
                <span style="font-size:0.95rem;font-weight:600;color:var(--text-secondary);">(${correctCount}/${allQs.length} câu đúng)</span>
              </div>
            </div>
            <div class="row">
              <button class="btn btn-outline btn-sm" id="exam-toggle-wrong">
                ${ex.reviewWrongOnly ? 'Xem tất cả câu' : 'Chỉ xem câu sai'}
              </button>
              <button class="btn btn-primary btn-sm" data-exam-start="${ex.active.preset.id}">Thi lại</button>
            </div>
          </div>
          ${
            hasLectureStats
              ? `<div class="row" style="margin-bottom:0.45rem;">
                   ${Object.keys(byLecture)
                     .sort((a, b) => Number(a) - Number(b))
                     .map((l) => `<span class="tag tag-primary">Lecture ${l}: ${byLecture[l].correct}/${byLecture[l].total}</span>`)
                     .join('')}
                   ${Object.entries(byBloom)
                     .filter(([, st]) => st.total > 0)
                     .map(([b, st]) => `<span class="tag">${esc(BLOOM_LABELS[b])}: ${st.correct}/${st.total}</span>`)
                     .join('')}
                 </div>`
              : ''
          }
          <div class="row">
            ${Object.entries(byTopic)
              .map(([tid, st]) => `<span class="tag">${esc(topicShort(tid))}: ${st.correct}/${st.total}</span>`)
              .join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="stack-md">
        <div class="card row-between" style="padding:0.9rem 1.25rem;">
          <div>
            <div style="font-weight:700;font-size:1rem;">${esc(ex.active.preset.name)}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);">Đã chọn ${answeredCount} / ${allQs.length} câu</div>
          </div>
          <div class="row">
            ${
              !ex.submitted
                ? `<span id="exam-timer-badge" class="tag ${ex.timeLeft < 300 ? 'tag-danger' : 'tag-primary'}" style="font-size:0.88rem;padding:0.35rem 0.7rem;">${ICONS.clock} ${formatTime(ex.timeLeft)}</span>
                   <button class="btn btn-success btn-sm" id="exam-submit-btn">Nộp bài</button>`
                : `<button class="btn btn-outline btn-sm" id="exam-exit-btn">← Chọn đề khác</button>`
            }
          </div>
        </div>

        ${resultBanner}

        <div class="exam-grid">
          ${
            !curQ
              ? `<div class="card" style="text-align:center;padding:2.5rem;">Không có câu làm sai nào trong bài thi này.</div>`
              : `
            <div class="card" style="padding:1.45rem;">
              <div class="row-between" style="margin-bottom:0.95rem;">
                <div class="row">
                  <span class="tag tag-primary">Câu ${ex.index + 1} / ${visibleQs.length}</span>
                  ${curQ.lecture ? `<span class="tag">L${curQ.lecture}</span>` : ''}
                  ${curQ.bloom && BLOOM_LABELS[curQ.bloom] ? `<span class="tag">${esc(BLOOM_LABELS[curQ.bloom])}</span>` : ''}
                  ${curQ.type === 'multi' ? `<span class="tag tag-warning">Chọn ${curQ.correct.length} đáp án</span>` : ''}
                </div>
                ${
                  !ex.submitted
                    ? `<button class="btn btn-outline btn-sm" id="exam-flag-btn" style="${ex.flags.includes(curQ.id) ? 'color:var(--warning);border-color:var(--warning);' : ''}">
                         ${ex.flags.includes(curQ.id) ? 'Đã đánh dấu xem lại' : 'Xem lại sau'}
                       </button>`
                    : ''
                }
              </div>

              <h2 style="margin:0 0 1.15rem;font-size:1.08rem;font-weight:700;line-height:1.55;">${esc(curQ.question)}</h2>

              <div class="stack-sm">
                ${curQ.options
                  .map((opt, idx) => {
                    const sel = (ex.answers[curQ.id] || []).includes(idx);
                    const isCorr = curQ.correct.includes(idx);
                    let cls = 'option-btn';
                    if (ex.submitted) {
                      if (isCorr) cls += ' correct';
                      else if (sel && !isCorr) cls += ' wrong';
                    } else if (sel) {
                      cls += ' selected';
                    }
                    return `
                      <button class="${cls}" ${ex.submitted ? 'disabled' : ''} data-exam-opt="${idx}" title="Phím tắt: ${idx + 1}">
                        <span class="option-key">${LETTERS[idx]}</span>
                        <span style="flex:1;">${esc(opt)}</span>
                        <span class="option-shortcut" aria-hidden="true">${idx + 1}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>

              ${
                ex.submitted
                  ? `
                <div class="stack-sm" style="margin-top:1.1rem;">
                  <div class="callout tip">
                    <strong>Đáp án đúng: ${curQ.correct.map((i) => LETTERS[i]).join(', ')}</strong>
                    <div style="margin-top:0.2rem;">${esc(curQ.explanation)}</div>
                  </div>
                  ${curQ.examNote ? `<div class="callout warn"><strong>Lưu ý đáp án gốc:</strong> ${esc(curQ.examNote)}</div>` : ''}
                </div>`
                  : ''
              }

              <div class="row-between" style="margin-top:1.25rem;">
                <button class="btn btn-outline" id="exam-prev" title="Phím tắt: ←" ${ex.index === 0 ? 'disabled' : ''}>← Trước</button>
                <button class="btn btn-primary" id="exam-next" title="Phím tắt: →" ${ex.index >= visibleQs.length - 1 ? 'disabled' : ''}>Tiếp →</button>
              </div>

              <div class="kbd-hint">
                <span>Phím tắt:</span>
                <kbd>1</kbd>–<kbd>${curQ.options.length}</kbd> <span>chọn đáp án ${LETTERS[0]}–${LETTERS[curQ.options.length - 1] || LETTERS[3]}</span>
                <span>·</span>
                <kbd>←</kbd> <kbd>→</kbd> <span>chuyển câu trước / sau</span>
              </div>

              ${renderAiTutorDrawer(curQ, ex.answers[curQ.id] || [], ex.submitted || state.aiConfig.allowInActiveExam)}
            </div>`
          }

          <div class="card" style="position:sticky;top:1.5rem;">
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.7rem;">Bảng câu hỏi</div>
            <div class="palette-grid">
              ${visibleQs
                .map((q, idx) => {
                  const isAns = (ex.answers[q.id] || []).length > 0;
                  const isFlg = ex.flags.includes(q.id);
                  let cls = 'palette-cell';
                  if (idx === ex.index) cls += ' current';
                  if (ex.submitted) {
                    cls += isSelectionCorrect(ex.answers[q.id] || [], q.correct) ? ' correct' : ' wrong';
                  } else if (isAns) {
                    cls += ' answered';
                  }
                  if (isFlg && !ex.submitted) cls += ' flagged';
                  return `<button class="${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
                })
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderKnowledge() {
    const knowledge = curData().knowledge;
    const k = state.knowledge;
    const q = k.search.trim().toLowerCase();

    const filtered = !q
      ? knowledge
      : knowledge
          .map((ch) => {
            const chMatch = ch.title.toLowerCase().includes(q) || ch.subtitle.toLowerCase().includes(q);
            const secs = ch.sections.filter((sec) => {
              const txt = [
                sec.heading,
                sec.summary || '',
                ...(sec.points || []),
                ...(sec.steps ? sec.steps.map((st) => `${st.label} ${st.title} ${st.detail} ${st.formula || ''}`) : []),
                sec.code || '',
                sec.callout?.text || '',
                ...(sec.table ? [sec.table.headers.join(' '), ...sec.table.rows.flat()] : []),
              ]
                .join(' ')
                .toLowerCase();
              return txt.includes(q);
            });
            if (chMatch) return ch;
            if (secs.length > 0) return { ...ch, sections: secs };
            return null;
          })
          .filter(Boolean);

    const activeCh = filtered.find((c) => c.id === k.activeId) || filtered[0] || null;

    return `
      <div class="stack">
        <div class="page-header">
          <div>
            <h1 class="page-title">Tổng hợp kiến thức — ${esc(curSubjectMeta().name)}</h1>
            <p class="page-desc">Tóm tắt cô đọng theo slide bài giảng, thực hành Lab và lưu ý đề thi</p>
          </div>
          <div style="min-width:250px;flex:0 1 310px;">
            <input class="input" style="width:100%;" id="kb-search" placeholder="${esc(curData().searchPlaceholder || 'Tìm nhanh: SNMP, GPO, VHDX, ACL...')}" value="${esc(k.search)}" />
          </div>
        </div>

        <div class="docs-grid">
          <div class="docs-toc">
            ${filtered
              .map(
                (ch) => `
                <button class="docs-toc-btn ${activeCh?.id === ch.id ? 'active' : ''}" data-kb-id="${ch.id}">
                  <div style="font-size:0.72rem;color:var(--text-muted);font-weight:600;">${esc(ch.badge)}</div>
                  <div>${esc(ch.title)}</div>
                </button>`
              )
              .join('')}
          </div>

          ${
            !activeCh
              ? `<div class="card" style="text-align:center;padding:2.5rem;">Không tìm thấy nội dung nào khớp với từ khóa "${esc(k.search)}".</div>`
              : `
            <div class="stack-md">
              <div class="card row-between">
                <div>
                  <span class="tag tag-primary" style="margin-bottom:0.35rem;">${esc(activeCh.badge)}</span>
                  <h2 style="margin:0 0 0.15rem;font-size:1.22rem;font-weight:800;">${esc(activeCh.title)}</h2>
                  <div style="font-size:0.84rem;color:var(--text-muted);">${esc(activeCh.subtitle)}</div>
                </div>
                <button class="btn btn-primary btn-sm" data-kb-practice="${activeCh.id}">
                  Luyện câu hỏi phần này
                </button>
              </div>

              ${activeCh.sections
                .map(
                  (sec, si) => `
                  <div class="card">
                    <h3 style="margin:0 0 0.6rem;font-size:1.05rem;font-weight:700;">${esc(sec.heading)}</h3>
                    ${sec.summary ? `<p style="margin:0 0 0.6rem;color:var(--text-secondary);font-size:0.93rem;">${esc(sec.summary)}</p>` : ''}
                    ${
                      sec.points
                        ? `<ul style="margin:0.35rem 0 0.6rem;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.42rem;">
                             ${sec.points.map((pt) => `<li style="font-size:0.92rem;">${esc(pt)}</li>`).join('')}
                           </ul>`
                        : ''
                    }
                    ${
                      sec.steps
                        ? `<div class="kb-steps">
                             ${sec.steps
                               .map(
                                 (st) => `
                               <div class="kb-step-card">
                                 <div class="kb-step-head">
                                   <span class="tag tag-primary">${esc(st.label)}</span>
                                   <strong>${esc(st.title)}</strong>
                                 </div>
                                 <div class="kb-step-detail">${esc(st.detail)}</div>
                                 ${st.formula ? `<div class="kb-step-formula mono">${esc(st.formula)}</div>` : ''}
                               </div>`
                               )
                               .join('')}
                           </div>`
                        : ''
                    }
                    ${
                      sec.table
                        ? `<div class="kb-table-wrap"><table class="kb-table">
                             <thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                             <tbody>
                               ${sec.table.rows
                                 .map((row) => `<tr>${row.map((c, ci) => `<td ${ci === 0 ? 'style="font-weight:600;"' : ''}>${esc(c)}</td>`).join('')}</tr>`)
                                 .join('')}
                             </tbody>
                           </table></div>`
                        : ''
                    }
                    ${
                      sec.widget
                        ? `<div class="kb-widget-host" data-widget="${esc(sec.widget)}"></div>`
                        : ''
                    }
                    ${
                      Array.isArray(sec.images) && sec.images.length
                        ? `<div class="pttk-img-section">
                             <div style="font-weight:700;font-size:0.86rem;color:var(--primary);margin-bottom:0.45rem;">Hình ảnh minh họa thực tế trên giấy thi (bấm vào ảnh để phóng to)</div>
                             <div class="pttk-img-grid">
                               ${sec.images
                                 .map(
                                   (im) => `
                                   <figure class="pttk-img-card" data-zoom-img="${esc(im.src)}" data-zoom-cap="${esc(im.caption || '')}">
                                     <img src="${esc(im.src)}" alt="${esc(im.caption || 'Hình minh họa')}" loading="lazy" />
                                     <figcaption>${esc(im.caption || '')}</figcaption>
                                   </figure>`
                                 )
                                 .join('')}
                             </div>
                           </div>`
                        : ''
                    }
                    ${
                      sec.code
                        ? `<div class="code-wrap">
                             <button class="copy-btn" data-copy-sec="${si}">Copy</button>
                             <pre class="code-block"><code id="code-${si}">${esc(sec.code)}</code></pre>
                           </div>`
                        : ''
                    }
                    ${
                      sec.callout
                        ? `<div class="callout ${sec.callout.type === 'tip' ? 'tip' : sec.callout.type === 'warn' || sec.callout.type === 'important' ? 'warn' : ''}">
                             <div style="font-weight:700;margin-bottom:0.2rem;">${esc(sec.callout.title)}</div>
                             <div>${esc(sec.callout.text)}</div>
                           </div>`
                        : ''
                    }
                  </div>
                `
                )
                .join('')}

              ${(() => {
                const subNotes = getNotesForChapter(activeCh.id, curSubjectProgress().aiNotes);
                if (!subNotes.length) return '';
                return `
                  <div class="card stack-sm" style="border-color:var(--primary);background:var(--primary-soft);">
                    <div class="row-between">
                      <h3 style="margin:0;font-size:1.05rem;font-weight:700;">
                        ${ICONS.spark} Lưu ý cá nhân từ Hỏi đáp AI (${subNotes.length})
                      </h3>
                      <span style="font-size:0.78rem;color:var(--text-secondary);">Tự động chắt lọc từ các câu bạn từng hỏi</span>
                    </div>
                    ${subNotes
                      .map(
                        (n) => `
                        <div class="card stack-sm" style="padding:0.9rem 1rem;">
                          <div class="row-between">
                            <div class="row">
                              ${n.lecture ? `<span class="tag tag-primary">Lecture ${n.lecture}</span>` : ''}
                              ${n.questionId ? `<span class="tag">#${esc(n.questionId)}</span>` : ''}
                              <strong style="font-size:0.93rem;">${esc(n.title)}</strong>
                            </div>
                            <div class="row">
                              ${n.questionId ? `<button class="btn btn-outline btn-sm" data-ai-jump-q="${esc(n.questionId)}">Ôn lại câu này</button>` : ''}
                              <button class="btn btn-ghost btn-sm" data-ai-del-note="${esc(n.id)}" title="Xóa ghi chú">${ICONS.trash}</button>
                            </div>
                          </div>
                          <div style="font-size:0.89rem;color:var(--text-secondary);">${esc(n.takeaway)}</div>
                          ${n.trap ? `<div class="callout warn" style="margin:0;padding:0.5rem 0.75rem;"><strong>Cảnh giác bẫy:</strong> ${esc(n.trap)}</div>` : ''}
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                `;
              })()}
            </div>`
          }
        </div>
      </div>
    `;
  }

  function render() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const data = curData();
    const essayMode = isEssayMode() && !!window.StudyEssayUI;
    const isEmpty = data.questions.length === 0 && data.knowledge.length === 0 && !(data.essays || []).length;

    let mainHTML = '';
    if (isEmpty) {
      mainHTML = renderEmptySubject();
    } else if (state.view === 'overview') {
      mainHTML = essayMode ? window.StudyEssayUI.renderOverview(essayApi()) : renderOverview();
    } else if (state.view === 'knowledge') {
      mainHTML = renderKnowledge();
    } else if (state.view === 'practice') {
      mainHTML = essayMode ? window.StudyEssayUI.renderPractice(essayApi()) : renderPractice();
    } else if (state.view === 'exam') {
      mainHTML = essayMode ? window.StudyEssayUI.renderExam(essayApi()) : renderExam();
    }

    document.getElementById('app').innerHTML = `
      <div class="layout">
        ${renderSidebar()}
        <main class="workspace">
          <div class="workspace-inner">${mainHTML}</div>
        </main>
      </div>
      ${renderAiSettingsModal()}
      ${
        state.zoomImage
          ? `<div class="pttk-lightbox" id="pttk-lightbox">
               <div class="pttk-lightbox-inner">
                 <div class="row-between" style="margin-bottom:0.5rem;">
                   <span style="font-weight:700;font-size:0.9rem;color:#fff;">${esc(state.zoomImage.caption || 'Hình ảnh minh họa')}</span>
                   <button class="btn btn-outline btn-sm" id="pttk-lightbox-close" style="background:#fff;color:#111;">Đóng</button>
                 </div>
                 <img src="${esc(state.zoomImage.src)}" alt="${esc(state.zoomImage.caption || '')}" />
               </div>
             </div>`
          : ''
      }
    `;
    bindEvents();
    if (state.view === 'knowledge' || essayMode) {
      window.StudyVisuals?.mountAll(document.getElementById('app'));
    } else {
      window.StudyVisuals?.unmountAll();
    }
  }

  function bindEvents() {
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
    });

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      persist();
      render();
    });

    document.querySelectorAll('[data-switch-subject]').forEach((btn) => {
      btn.addEventListener('click', () => switchSubject(btn.getAttribute('data-switch-subject')));
    });

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.getAttribute('data-nav');
        state.mobileMenuOpen = false;
        render();
      });
    });

    document.getElementById('ov-open-wrong')?.addEventListener('click', () => {
      state.practice.mode = 'wrong';
      state.practice.topic = 'all';
      state.practice.lecture = 'all';
      state.practice.source = 'all';
      resetPracticeList();
      state.view = 'practice';
      render();
    });

    document.getElementById('ov-reset-progress')?.addEventListener('click', () => {
      resetSubjectProgress();
      render();
    });

    document.querySelectorAll('[data-topic-start]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.practice.mode = 'all';
        state.practice.topic = btn.getAttribute('data-topic-start');
        state.practice.lecture = 'all';
        state.practice.source = 'all';
        state.practice.search = '';
        resetPracticeList();
        state.view = 'practice';
        render();
      });
    });

    document.querySelectorAll('[data-kb-practice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chId = btn.getAttribute('data-kb-practice');
        if (isEssayMode()) {
          const dt = (curData().diagramTypes || []).find((d) => d.chapterId === chId);
          if (!state.essayPractice) state.essayPractice = { examId: 'all', diagramType: 'all', index: 0, showSolution: {}, showScenario: false };
          state.essayPractice.examId = 'all';
          state.essayPractice.diagramType = dt ? dt.id : 'all';
          state.essayPractice.index = 0;
          state.view = 'practice';
          render();
          return;
        }
        const cfg = curChapterToFilter()[chId] || { lecture: 'all', topic: 'all' };
        state.practice.mode = 'all';
        state.practice.topic = cfg.topic || 'all';
        state.practice.lecture = cfg.lecture || 'all';
        state.practice.source = 'all';
        state.practice.search = '';
        resetPracticeList();
        state.view = 'practice';
        render();
      });
    });

    if (isEssayMode() && window.StudyEssayUI) {
      window.StudyEssayUI.bindEvents(essayApi());
    }

    document.querySelectorAll('[data-zoom-img]').forEach((el) => {
      el.addEventListener('click', () => {
        state.zoomImage = {
          src: el.getAttribute('data-zoom-img'),
          caption: el.getAttribute('data-zoom-cap') || '',
        };
        render();
      });
    });
    document.getElementById('pttk-lightbox-close')?.addEventListener('click', () => {
      state.zoomImage = null;
      render();
    });
    document.getElementById('pttk-lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'pttk-lightbox') {
        state.zoomImage = null;
        render();
      }
    });

    document.querySelectorAll('[data-exam-start]').forEach((btn) => {
      btn.addEventListener('click', () => startExam(btn.getAttribute('data-exam-start')));
    });

    // Practice events
    document.querySelectorAll('[data-prac-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.practice.mode = btn.getAttribute('data-prac-mode');
        resetPracticeList();
        render();
      });
    });
    document.getElementById('prac-topic')?.addEventListener('change', (e) => {
      state.practice.topic = e.target.value;
      resetPracticeList();
      render();
    });
    document.getElementById('prac-lecture')?.addEventListener('change', (e) => {
      state.practice.lecture = e.target.value;
      resetPracticeList();
      render();
    });
    document.getElementById('prac-source')?.addEventListener('change', (e) => {
      state.practice.source = e.target.value;
      resetPracticeList();
      render();
    });
    document.getElementById('prac-search')?.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.practice.search = e.target.value;
      resetPracticeList();
      render();
      const inp = document.getElementById('prac-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    });
    document.getElementById('prac-shuffle-btn')?.addEventListener('click', () => {
      state.practice.shuffle = !state.practice.shuffle;
      resetPracticeList();
      render();
    });
    document.getElementById('prac-jump-toggle')?.addEventListener('click', () => {
      state.practice.showJump = !state.practice.showJump;
      render();
    });
    document.getElementById('prac-reset-filters')?.addEventListener('click', () => {
      state.practice.mode = 'all';
      state.practice.topic = 'all';
      state.practice.lecture = 'all';
      state.practice.source = 'all';
      state.practice.search = '';
      resetPracticeList();
      render();
    });

    const pList = state.view === 'practice' ? getPracticeList() : [];
    const curPQ = pList[state.practice.index];
    if (curPQ) {
      document.querySelectorAll('[data-prac-opt]').forEach((btn) => {
        btn.addEventListener('click', () => selectPracticeOption(curPQ, Number(btn.getAttribute('data-prac-opt'))));
      });
      document.getElementById('prac-check-multi')?.addEventListener('click', () => {
        const sel = state.practice.drafts[curPQ.id] || [];
        if (sel.length === 0) return;
        state.practice.checked[curPQ.id] = true;
        recordAnswer(curPQ.id, isSelectionCorrect(sel, curPQ.correct));
        render();
      });
      document.getElementById('prac-reveal')?.addEventListener('click', () => {
        state.practice.checked[curPQ.id] = true;
        render();
      });
      document.getElementById('prac-redo')?.addEventListener('click', () => {
        delete state.practice.drafts[curPQ.id];
        delete state.practice.checked[curPQ.id];
        render();
      });
      document.getElementById('prac-bm-btn')?.addEventListener('click', () => {
        toggleBookmark(curPQ.id);
        render();
      });
      document.getElementById('prac-flashcard')?.addEventListener('click', () => {
        state.practice.flipped = !state.practice.flipped;
        render();
      });
    }
    document.getElementById('prac-prev')?.addEventListener('click', () => stepPractice(-1, pList.length));
    document.getElementById('prac-next')?.addEventListener('click', () => stepPractice(1, pList.length));
    document.querySelectorAll('[data-prac-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.practice.index = Number(btn.getAttribute('data-prac-jump'));
        state.practice.flipped = false;
        state.practice.showJump = false;
        render();
      });
    });

    // Exam events
    if (state.view === 'exam' && state.exam.active) {
      const ex = state.exam;
      const visibleQs = getVisibleExamQuestions();
      const curEQ = visibleQs[ex.index];

      document.getElementById('exam-submit-btn')?.addEventListener('click', submitExam);
      document.getElementById('exam-exit-btn')?.addEventListener('click', () => {
        stopExamTimer();
        ex.active = null;
        render();
      });
      document.getElementById('exam-toggle-wrong')?.addEventListener('click', () => {
        ex.reviewWrongOnly = !ex.reviewWrongOnly;
        ex.index = 0;
        render();
      });
      if (curEQ) {
        document.querySelectorAll('[data-exam-opt]').forEach((btn) => {
          btn.addEventListener('click', () => selectExamOption(curEQ, Number(btn.getAttribute('data-exam-opt'))));
        });
        document.getElementById('exam-flag-btn')?.addEventListener('click', () => {
          const i = ex.flags.indexOf(curEQ.id);
          if (i >= 0) ex.flags.splice(i, 1);
          else ex.flags.push(curEQ.id);
          render();
        });
      }
      document.getElementById('exam-prev')?.addEventListener('click', () => stepExam(-1, visibleQs.length));
      document.getElementById('exam-next')?.addEventListener('click', () => stepExam(1, visibleQs.length));
      document.querySelectorAll('[data-exam-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ex.index = Number(btn.getAttribute('data-exam-jump'));
          render();
        });
      });
    }

    // Knowledge events
    document.getElementById('kb-search')?.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.knowledge.search = e.target.value;
      render();
      const inp = document.getElementById('kb-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    });
    document.querySelectorAll('[data-kb-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.knowledge.activeId = btn.getAttribute('data-kb-id');
        render();
      });
    });
    document.querySelectorAll('[data-copy-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const si = btn.getAttribute('data-copy-sec');
        const codeEl = document.getElementById(`code-${si}`);
        if (codeEl) {
          navigator.clipboard?.writeText(codeEl.textContent || '');
          btn.textContent = 'Đã chép';
          setTimeout(() => {
            btn.textContent = 'Copy';
          }, 1500);
        }
      });
    });
    document.querySelectorAll('[data-ai-jump-q]').forEach((btn) => {
      btn.addEventListener('click', () => openQuestionInPractice(btn.getAttribute('data-ai-jump-q')));
    });
    document.querySelectorAll('[data-ai-del-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ai-del-note');
        const sub = curSubjectProgress();
        sub.aiNotes = sub.aiNotes.filter((n) => n.id !== id);
        persist();
        render();
      });
    });

    bindAiEvents();
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function getActiveAiQuestionAndSel() {
    if (state.view === 'practice') {
      const list = getPracticeList();
      const q = list[state.practice.index];
      return q ? { q, userSel: state.practice.drafts[q.id] || [] } : null;
    }
    if (state.view === 'exam' && state.exam.active) {
      const ex = state.exam;
      const visibleQs =
        ex.submitted && ex.reviewWrongOnly
          ? ex.active.questions.filter((x) => !isSelectionCorrect(ex.answers[x.id] || [], x.correct))
          : ex.active.questions;
      const q = visibleQs[ex.index];
      return q ? { q, userSel: ex.answers[q.id] || [] } : null;
    }
    return null;
  }

  async function handleAiSend(promptText) {
    const ctxQ = getActiveAiQuestionAndSel();
    if (!ctxQ || state.ai.loading) return;
    const text = (promptText !== undefined ? promptText : state.ai.input).trim();
    if (!text) return;

    const sub = curSubjectProgress();
    const qId = ctxQ.q.id;
    const history = sub.aiChats[qId] || [];
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    let timedOut = false;

    state.ai.loading = true;
    state.ai.error = '';
    state.ai.streamingText = '';
    state.ai.elapsedSec = 0;
    state.ai.abortCtrl = ctrl;
    if (promptText === undefined) state.ai.input = '';
    sub.aiChats[qId] = [...history, { role: 'user', text, ts: Date.now() }];
    persist();
    render();

    const elapsedTimer = setInterval(() => {
      state.ai.elapsedSec += 1;
      const el = document.getElementById('ai-elapsed-sec');
      if (el) el.textContent = `${state.ai.elapsedSec}s`;
    }, 1000);

    const timeoutTimer = ctrl
      ? setTimeout(() => {
          timedOut = true;
          ctrl.abort();
        }, 30000)
      : null;

    try {
      const reply = await window.StudyAI.askQuestion({
        apiKey: state.aiConfig.apiKey,
        model: state.aiConfig.model,
        subjectMeta: curSubjectMeta(),
        curQ: ctxQ.q,
        userSelectedIndices: ctxQ.userSel,
        knowledge: curData().knowledge,
        history,
        prompt: text,
        signal: ctrl?.signal,
        onChunk: (partial) => {
          const wasEmpty = !state.ai.streamingText;
          state.ai.streamingText = partial;
          if (wasEmpty) {
            render();
          } else {
            const bubble = document.getElementById('ai-stream-bubble');
            if (bubble) {
              bubble.innerHTML = window.StudyAI.renderMarkdownSafe(partial, esc);
            }
          }
          const thread = document.getElementById('ai-thread');
          if (thread) thread.scrollTop = thread.scrollHeight;
        },
      });
      sub.aiChats[qId] = [...sub.aiChats[qId], { role: 'ai', text: reply, ts: Date.now() }];
      persist();
    } catch (err) {
      if (err && err.name === 'AbortError') {
        if (timedOut) {
          state.ai.error = 'Hết thời gian chờ (30s) từ Gemini. Thử chọn model flash-lite trong Cài đặt AI hoặc bấm Gửi lại.';
        } else {
          state.ai.error = 'Đã dừng câu hỏi.';
        }
      } else {
        state.ai.error = err.message || String(err);
      }
    } finally {
      clearInterval(elapsedTimer);
      if (timeoutTimer) clearTimeout(timeoutTimer);
      state.ai.loading = false;
      state.ai.streamingText = '';
      state.ai.elapsedSec = 0;
      state.ai.abortCtrl = null;
      render();
    }
  }

  async function handleAiExtractDraft() {
    const ctxQ = getActiveAiQuestionAndSel();
    if (!ctxQ || state.ai.extracting || state.ai.loading) return;
    const q = ctxQ.q;
    const sub = curSubjectProgress();
    const history = sub.aiChats[q.id] || [];
    const ch = window.StudyAI.findChapterForQuestion(curData().knowledge, q);

    state.ai.extracting = true;
    state.ai.error = '';
    render();

    try {
      const parsed = (state.aiConfig.apiKey || '').trim()
        ? await window.StudyAI.extractNote({
            apiKey: state.aiConfig.apiKey,
            model: state.aiConfig.model,
            subjectMeta: curSubjectMeta(),
            curQ: q,
            knowledge: curData().knowledge,
            history,
          })
        : window.StudyAI.fallbackNoteDraft(q, history);

      state.ai.draftNote = {
        questionId: q.id,
        lecture: q.lecture || null,
        chapterId: ch?.id || '',
        topic: q.topic || '',
        title: parsed.title,
        takeaway: parsed.takeaway,
        trap: parsed.trap,
      };
    } catch {
      const fb = window.StudyAI.fallbackNoteDraft(q, history);
      state.ai.draftNote = {
        questionId: q.id,
        lecture: q.lecture || null,
        chapterId: ch?.id || '',
        topic: q.topic || '',
        ...fb,
      };
    } finally {
      state.ai.extracting = false;
      render();
    }
  }

  function bindAiEvents() {
    const openModal = () => {
      state.ai.modalOpen = true;
      state.ai.modalMsg = '';
      render();
    };
    document.getElementById('ai-open-settings-btn')?.addEventListener('click', openModal);
    document.getElementById('ov-open-ai-settings')?.addEventListener('click', openModal);
    document.getElementById('ai-open-settings-inline')?.addEventListener('click', openModal);

    const ctxQ = getActiveAiQuestionAndSel();
    if (ctxQ) {
      document.getElementById('ai-toggle-btn')?.addEventListener('click', () => {
        state.ai.openForQId = state.ai.openForQId === ctxQ.q.id ? null : ctxQ.q.id;
        state.ai.error = '';
        render();
      });
      document.getElementById('ai-clear-chat-btn')?.addEventListener('click', () => {
        const sub = curSubjectProgress();
        delete sub.aiChats[ctxQ.q.id];
        if (state.ai.draftNote?.questionId === ctxQ.q.id) state.ai.draftNote = null;
        persist();
        render();
      });
      document.querySelectorAll('[data-ai-quick]').forEach((btn) => {
        btn.addEventListener('click', () => handleAiSend(btn.getAttribute('data-ai-quick')));
      });
      document.getElementById('ai-chat-input')?.addEventListener('input', (e) => {
        state.ai.input = e.target.value;
      });
      document.getElementById('ai-chat-input')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleAiSend();
        }
      });
      document.getElementById('ai-send-btn')?.addEventListener('click', () => handleAiSend());
      document.getElementById('ai-cancel-btn')?.addEventListener('click', () => {
        if (state.ai.abortCtrl) state.ai.abortCtrl.abort();
      });
      document.getElementById('ai-extract-note-btn')?.addEventListener('click', handleAiExtractDraft);

      if (state.ai.draftNote && state.ai.draftNote.questionId === ctxQ.q.id) {
        document.getElementById('ai-draft-title')?.addEventListener('input', (e) => {
          state.ai.draftNote.title = e.target.value;
        });
        document.getElementById('ai-draft-takeaway')?.addEventListener('input', (e) => {
          state.ai.draftNote.takeaway = e.target.value;
        });
        document.getElementById('ai-draft-trap')?.addEventListener('input', (e) => {
          state.ai.draftNote.trap = e.target.value;
        });
        document.getElementById('ai-draft-cancel')?.addEventListener('click', () => {
          state.ai.draftNote = null;
          render();
        });
        document.getElementById('ai-draft-save')?.addEventListener('click', () => {
          const d = state.ai.draftNote;
          if (!d || !d.takeaway.trim()) return;
          const sub = curSubjectProgress();
          sub.aiNotes.unshift({
            id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            questionId: d.questionId,
            lecture: d.lecture,
            chapterId: d.chapterId,
            topic: d.topic,
            title: d.title.trim() || `Ghi chú #${d.questionId}`,
            takeaway: d.takeaway.trim(),
            trap: d.trap.trim(),
            createdAt: Date.now(),
          });
          state.ai.draftNote = null;
          persist();
          render();
        });
      }
    }

    if (state.ai.modalOpen) {
      document.getElementById('ai-modal-close')?.addEventListener('click', () => {
        state.ai.modalOpen = false;
        render();
      });
      document.getElementById('ai-modal-backdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'ai-modal-backdrop') {
          state.ai.modalOpen = false;
          render();
        }
      });
      document.getElementById('ai-key-input')?.addEventListener('input', (e) => {
        state.aiConfig.apiKey = e.target.value.trim();
        persist();
      });
      document.getElementById('ai-key-toggle')?.addEventListener('click', () => {
        state.ai.keyVisible = !state.ai.keyVisible;
        render();
      });
      document.getElementById('ai-model-select')?.addEventListener('change', (e) => {
        state.aiConfig.model = e.target.value;
        persist();
      });
      document.getElementById('ai-allow-exam-cb')?.addEventListener('change', (e) => {
        state.aiConfig.allowInActiveExam = !!e.target.checked;
        persist();
      });
      document.getElementById('ai-fetch-models-btn')?.addEventListener('click', async () => {
        state.ai.modalMsg = 'Đang kiểm tra Key và tải danh sách model...';
        render();
        try {
          const list = await window.StudyAI.listAvailableModels(state.aiConfig.apiKey);
          state.aiConfig.availableModels = list;
          if (!list.includes(state.aiConfig.model)) state.aiConfig.model = list[0];
          state.ai.modalMsg = `Kết nối thành công! Đã nạp ${list.length} model (đang chọn: ${state.aiConfig.model}).`;
          persist();
        } catch (err) {
          state.ai.modalMsg = err.message || String(err);
        }
        render();
      });
      document.getElementById('ai-export-md-btn')?.addEventListener('click', () => {
        const sub = curSubjectProgress();
        const subj = curSubjectMeta();
        const md = [
          `# Ghi chú học tập từ Gia sư AI — ${subj.name}`,
          '',
          ...sub.aiNotes.map((n) =>
            [
              `## ${n.title} (${n.lecture ? `Lecture ${n.lecture}` : 'Chung'} · #${n.questionId || 'N/A'})`,
              `- **Kiến thức cốt lõi:** ${n.takeaway}`,
              n.trap ? `- **Cảnh giác bẫy:** ${n.trap}` : '',
              '',
            ]
              .filter(Boolean)
              .join('\n')
          ),
        ].join('\n');
        triggerDownload(`ghi-chu-ai-${subj.id}.md`, md, 'text/markdown;charset=utf-8');
      });
      document.getElementById('ai-export-json-btn')?.addEventListener('click', () => {
        const sub = curSubjectProgress();
        const subj = curSubjectMeta();
        triggerDownload(
          `backup-ai-notes-${subj.id}.json`,
          JSON.stringify({ subjectId: subj.id, exportedAt: new Date().toISOString(), aiNotes: sub.aiNotes }, null, 2),
          'application/json;charset=utf-8'
        );
      });
      document.getElementById('ai-import-json-input')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const incoming = Array.isArray(parsed) ? parsed : parsed.aiNotes;
            if (!Array.isArray(incoming)) throw new Error('Định dạng tệp JSON không hợp lệ.');
            const sub = curSubjectProgress();
            const existingIds = new Set(sub.aiNotes.map((x) => x.id));
            let added = 0;
            incoming.forEach((n) => {
              if (n && n.takeaway && !existingIds.has(n.id)) {
                sub.aiNotes.push(n);
                existingIds.add(n.id);
                added++;
              }
            });
            persist();
            state.ai.modalMsg = `Đã nhập thành công ${added} ghi chú mới.`;
          } catch (err) {
            state.ai.modalMsg = `Lỗi nhập JSON: ${err.message}`;
          }
          render();
        };
        reader.readAsText(file);
      });
    }
  }

  if (window.__studyhubKeyHandler && typeof document.removeEventListener === 'function') {
    document.removeEventListener('keydown', window.__studyhubKeyHandler);
  }
  window.__studyhubKeyHandler = handleQuizKeydown;
  if (typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', handleQuizKeydown);
  }

  render();
})();
