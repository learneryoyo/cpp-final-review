/* 高程刷题 —— 单页应用 */
(function () {
  'use strict';

  const PAPERS = window.PAPERS || [];
  const BY_ID = {};
  PAPERS.forEach(p => BY_ID[p.id] = p);
  const STORE_KEY = 'gaocheng.v1';

  /* ---------------- 存储 ---------------- */
  const DEFAULT_DB = () => ({ progress: {}, wrong: {}, fav: {}, settings: { mode: 'practice' }, history: {}, read: {} });
  let storageOK = true;
  try { localStorage.setItem('__probe', '1'); localStorage.removeItem('__probe'); } catch (e) { storageOK = false; }
  let DB = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return DEFAULT_DB();
      const d = JSON.parse(raw);
      return Object.assign(DEFAULT_DB(), d);
    } catch (e) { return DEFAULT_DB(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch (e) {}
  }
  function prog(id) {
    if (!DB.progress[id]) DB.progress[id] = { answers: {}, flags: {}, self: {}, submitted: false, score: 0, total: 0, elapsed: 0, startedAt: 0, submittedAt: 0 };
    const p = DB.progress[id];
    p.answers = p.answers || {}; p.flags = p.flags || {}; p.self = p.self || {};
    return p;
  }

  /* ---------------- 工具 ---------------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const letters = n => 'ABCDEFGH'.slice(0, n);

  function md(s) {
    let t = esc(s);
    t = t.replace(/`([^`]+)`/g, (m, c) => '<code>' + c + '</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\n/g, '<br>');
    return t;
  }
  function ansBlock(a) {
    if (!a) return '<span class="muted">暂无参考答案</span>';
    if (a.indexOf('\n') >= 0) return '<pre>' + esc(a) + '</pre>';
    return md(a);
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    const pad = n => String(n).padStart(2, '0');
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : pad(m) + ':' + pad(s);
  }
  function normFill(s) {
    return String(s || '').replace(/\s+/g, '').replace(/[；;]/g, ';').replace(/[，,]/g, ',')
      .replace(/[（(]/g, '(').replace(/[）)]/g, ')').replace(/[“”"']/g, '').toLowerCase();
  }
  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove('on'), 1800);
  }

  function copyText(text, btn) {
    const done = () => {
      if (btn) { const old = btn.textContent; btn.textContent = '已复制'; setTimeout(() => { btn.textContent = old; }, 1400); }
      toast('已复制到剪贴板');
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，请手动选中'); }
    ta.remove();
  }

  /* ---------------- 题目扁平化 & 判分 ---------------- */
  function qType(it) {
    const q = it.q, sec = it.sec;
    if (q.type) return q.type;
    if (sec.type === 'single' && q.answer && /^[A-H]{2,}$/.test(q.answer)) return 'multi';
    return sec.type;
  }

  function flat(paper) {
    const out = [];
    paper.sections.forEach((sec, si) => {
      sec.questions.forEach((q, qi) => {
        out.push({ q, sec, si, qi, i: out.length, score: sec.score || 0 });
      });
    });
    return out;
  }

  function verdictOf(item, ans, selfMark) {
    const q = item.q, type = qType(item);
    if (type === 'code' || type === 'short') return selfMark || 'pending';
    if (!ans || (Array.isArray(ans) && !ans.length)) return 'skip';
    if (type === 'judge' || type === 'single' || type === 'multi') {
      if (!q.answer) return 'pending';
      const a = Array.isArray(ans) ? ans.slice().sort().join('') : String(ans);
      const b = String(q.answer).replace(/\s/g, '').split('').sort().join('');
      return a === b ? 'ok' : 'bad';
    }
    if (type === 'fill') {
      if (!q.answer) return 'pending';
      if (selfMark) return selfMark;
      if (normFill(ans) === normFill(q.answer)) return 'ok';
      return 'bad';
    }
    return 'pending';
  }

  function grade(paper) {
    const p = prog(paper.id);
    const items = flat(paper).map(it => {
      const ans = p.answers[it.q.id];
      const v = verdictOf(it, ans, p.self[it.q.id]);
      return Object.assign({}, it, { ans, verdict: v, earned: v === 'ok' ? it.score : 0 });
    });
    const total = items.reduce((s, x) => s + x.score, 0);
    const score = items.reduce((s, x) => s + x.earned, 0);
    return {
      items, total, score,
      ok: items.filter(x => x.verdict === 'ok').length,
      bad: items.filter(x => x.verdict === 'bad').length,
      skip: items.filter(x => x.verdict === 'skip').length,
      pending: items.filter(x => x.verdict === 'pending').length,
    };
  }

  function answeredCount(paper) {
    const p = prog(paper.id);
    return flat(paper).filter(it => {
      const a = p.answers[it.q.id];
      if (Array.isArray(a)) return a.length > 0;
      return a !== undefined && a !== '';
    }).length;
  }

  /* ---------------- 路由 ---------------- */
  let route = { name: 'papers', id: null };
  let view = { idx: 0, mode: null, showAnswer: {}, filterWrong: false, q: '' };
  let timer = null;

  function parseHash() {
    const h = (location.hash || '#/papers').slice(2);
    const [name, id] = h.split('/');
    route = { name: name || 'papers', id: id || null };
  }
  function go(hash) { location.hash = hash; }

  window.addEventListener('hashchange', () => {
    parseHash();
    if (route.name !== 'paper') stopTimer();
    view.showAnswer = {};
    view.filterWrong = false;
    render();
    window.scrollTo(0, 0);
  });

  /* ---------------- 计时 ---------------- */
  function startTimer(paper) {
    stopTimer();
    const p = prog(paper.id);
    if (!p.startedAt) { p.startedAt = Date.now(); save(); }
    timer = setInterval(tickTimer, 1000);
    tickTimer();
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tickTimer() {
    const el = $('#timer');
    if (!el || !route.id) return;
    const paper = BY_ID[route.id];
    if (!paper) return;
    const p = prog(paper.id);
    const used = Math.floor((Date.now() - (p.startedAt || Date.now())) / 1000);
    const total = (paper.duration || 90) * 60;
    if (view.mode === 'exam') {
      const left = total - used;
      el.querySelector('.txt').textContent = fmtTime(left);
      el.classList.toggle('low', left < 300);
      if (left <= 0) { stopTimer(); toast('时间到，已自动交卷'); submitPaper(paper); }
    } else {
      el.querySelector('.txt').textContent = fmtTime(used);
    }
  }

  /* ---------------- 视图：题库 ---------------- */
  function ringHTML(pct, done) {
    const r = 19, c = 2 * Math.PI * r;
    const off = c * (1 - pct);
    const color = done ? '#17794a' : '#2f5bd7';
    return `<div class="ring"><svg width="46" height="46">
      <circle cx="23" cy="23" r="${r}" fill="none" stroke="#efeee9" stroke-width="4"/>
      <circle cx="23" cy="23" r="${r}" fill="none" stroke="${color}" stroke-width="4"
        stroke-dasharray="${c}" stroke-dashoffset="${off}" stroke-linecap="round"/>
    </svg><span>${Math.round(pct * 100)}%</span></div>`;
  }

  function paperCard(p) {
    const pr = DB.progress[p.id];
    const done = answeredCount(p);
    const pct = p.count ? done / p.count : 0;
    const submitted = pr && pr.submitted;
    const st = submitted ? 'done' : (done > 0 ? 'doing' : '');
    const stText = submitted ? '已完成' + (pr.score != null ? ' · ' + pr.score + ' 分' : '') : (done > 0 ? '进行中' : '未开始');
    return `<article class="paper-card" data-act="open-paper" data-id="${p.id}">
      <div class="top">
        <div>
          <h3>${esc(p.title)}</h3>
          <div class="meta">${p.kind === '练习题' ? '章节练习' : esc(p.year) + ' · ' + esc(p.term)} · ${p.count} 题 · 满分 ${p.totalScore} 分 · ${p.duration} 分钟</div>
        </div>
        ${ringHTML(pct, submitted)}
      </div>
      <div class="tags">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="note">${esc(p.note || '')}</div>
      <div class="foot">
        <span class="status-dot ${st}"></span>
        <span class="small muted">${stText}</span>
        <span class="bar ${submitted ? 'done' : ''}"><i style="width:${pct * 100}%"></i></span>
        <span class="small muted">${done}/${p.count}</span>
      </div>
    </article>`;
  }

  function viewPapers() {
    const q = view.q.trim().toLowerCase();
    let list = PAPERS;
    if (view.filter && view.filter !== 'all') list = list.filter(p => p.kind.indexOf(view.filter) >= 0 || p.year === view.filter);
    if (q) list = list.filter(p => (p.title + p.tags.join('') + p.note).toLowerCase().indexOf(q) >= 0);

    const hits = q ? searchQuestions(q) : [];
    const years = [...new Set(PAPERS.map(p => p.year))].filter(y => y !== '练习');
    const kinds = ['all', '练习题', '期中真题', '期末真题', '模拟卷'];

    return `<div class="wrap">
      <div class="page-head">
        <div>
          <h1>题库</h1>
          <p>共 ${PAPERS.length} 套卷子 · ${PAPERS.reduce((s, p) => s + p.count, 0)} 道题，从 40 份真题 PDF 里逐题精校收录。整套练，不拆卷。</p>
        </div>
      </div>
      <div class="filters">
        ${kinds.map(k => `<button class="chip ${(view.filter || 'all') === k ? 'on' : ''}" data-act="filter" data-f="${k}">${k === 'all' ? '全部' : k}</button>`).join('')}
        ${years.slice(0, 3).map(y => `<button class="chip ${view.filter === y ? 'on' : ''}" data-act="filter" data-f="${y}">${y}</button>`).join('')}
        <div class="search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input id="qsearch" placeholder="搜卷名、标签或题干" value="${esc(view.q)}">
        </div>
      </div>
      <div class="paper-grid">${list.map(paperCard).join('') || (q ? '' : `<div class="empty"><div class="big">∅</div><h3>没有匹配的卷子</h3><p class="small">换个关键词试试</p></div>`)}</div>
      ${q ? `<div class="section-title"><h3>题目命中 ${hits.length} 条</h3><div class="line"></div></div>
        <div class="card-plain">${hits.slice(0, 40).map(h => `<div class="hit" data-act="open-q" data-id="${h.paper.id}" data-qid="${h.item.q.id}">
          <div class="src">${esc(h.paper.title)} · ${esc(h.item.sec.title)} 第 ${h.item.qi + 1} 题</div>
          <div class="tx">${hl(h.item.q.stem.slice(0, 160), view.q)}</div></div>`).join('') || '<p class="muted small">没有命中题干</p>'}</div>` : ''}
    </div>`;
  }

  function hl(text, q) {
    let t = esc(text);
    if (!q) return t;
    const safe = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try { t = t.replace(new RegExp('(' + safe + ')', 'gi'), '<mark>$1</mark>'); } catch (e) {}
    return t;
  }

  function searchQuestions(q) {
    const out = [];
    PAPERS.forEach(p => flat(p).forEach(it => {
      if (it.q.stem.toLowerCase().indexOf(q) >= 0) out.push({ paper: p, item: it });
    }));
    return out;
  }

  /* ---------------- 视图：答题 ---------------- */
  function viewExam(paper) {
    const items = flat(paper);
    if (view.idx >= items.length) view.idx = 0;
    const it = items[view.idx];
    const p = prog(paper.id);
    if (!view.mode) view.mode = DB.settings.mode || 'practice';
    const mode = view.mode;
    const submitted = p.submitted;
    const ans = p.answers[it.q.id];
    const g = grade(paper);
    const curVerdict = g.items[view.idx].verdict;
    const revealed = submitted || mode === 'practice' && view.showAnswer[it.q.id];
    const type = qType(it);

    // 题号导航
    let nav = '';
    paper.sections.forEach((sec, si) => {
      nav += `<h4>${esc(sec.title)}</h4><div class="qnav-grid">`;
      sec.questions.forEach((q, qi) => {
        const idx = items.findIndex(x => x.q.id === q.id);
        const a = p.answers[q.id];
        const has = Array.isArray(a) ? a.length > 0 : (a !== undefined && a !== '');
        const v = g.items[idx].verdict;
        let cls = '';
        if (submitted || (mode === 'practice' && view.showAnswer[q.id])) {
          if (v === 'ok') cls = 'correct';
          else if (v === 'bad') cls = 'wrong';
          else if (v === 'pending' && has) cls = 'answered';
        } else if (has) cls = 'answered';
        if (p.flags[q.id]) cls += ' flag';
        if (idx === view.idx) cls += ' cur';
        nav += `<button class="qnav-btn ${cls}" data-act="goto" data-i="${idx}">${qi + 1}</button>`;
      });
      nav += '</div>';
    });

    const optHTML = it.q.options && it.q.options.length ? `<div class="opts">` + it.q.options.map((t, k) => {
      const key = letters(it.q.options.length)[k];
      const picked = type === 'multi' ? (Array.isArray(ans) && ans.indexOf(key) >= 0) : ans === key;
      let cls = picked ? 'sel' : '';
      if (revealed && it.q.answer) {
        const right = it.q.answer.indexOf(key) >= 0;
        if (right) cls = 'right';
        else if (picked) cls = 'wrongpick';
      }
      return `<button class="opt ${type === 'multi' ? 'multi' : ''} ${cls}" data-act="answer" data-k="${key}">
        <span class="k">${key}</span><span class="t">${esc(t)}</span></button>`;
    }).join('') + `</div>` : '';

    const judgeHTML = type === 'judge' ? `<div class="opts">
      ${[['T', '正确'], ['F', '错误']].map(([k, label]) => {
        const picked = ans === k;
        let cls = picked ? 'sel' : '';
        if (revealed && it.q.answer) {
          if (it.q.answer === k) cls = 'right';
          else if (picked) cls = 'wrongpick';
        }
        return `<button class="opt ${cls}" data-act="answer" data-k="${k}"><span class="k">${k}</span><span class="t">${label}</span></button>`;
      }).join('')}
    </div>` : '';

    const fillHTML = (type === 'fill') ? `<div class="fillbox"><textarea data-fill="${it.q.id}" placeholder="写下你的答案…">${esc(typeof ans === 'string' ? ans : '')}</textarea></div>` : '';

    const codeHTML = (type === 'code' || type === 'short') ? `<div class="fillbox"><textarea data-fill="${it.q.id}" placeholder="可以先在草稿里写思路/关键代码，交卷后对照参考答案自评">${esc(typeof ans === 'string' ? ans : '')}</textarea></div>` : '';

    let explain = '';
    if (revealed) {
      const v = curVerdict;
      const vText = { ok: '答对', bad: '答错', skip: '未作答', pending: '待自评' }[v];
      const vCls = { ok: 'ok', bad: 'bad', skip: 'mid', pending: 'mid' }[v];
      const showAns = type === 'judge' ? (it.q.answer === 'T' ? '正确' : it.q.answer === 'F' ? '错误' : '')
        : (type === 'single' || type === 'multi') ? (it.q.answer || '') : '';
      explain = `<div class="explain">
        <div class="hd">参考答案 <span class="verdict ${vCls}">${vText}</span>
          ${p.flags[it.q.id] ? '<span class="tag" style="margin-left:auto">已标记</span>' : ''}</div>
        ${showAns ? `<div class="ansline">正确答案：<b>${esc(showAns)}</b></div>` : ''}
        ${(type === 'fill' && it.q.answer && it.q.answer.indexOf('\n') < 0 && it.q.answer.length < 60)
        ? `<div class="ansline">参考答案：<b>${esc(it.q.answer)}</b></div>`
        : type === 'code' ? `<div class="ansline">参考程序：</div>${ansBlock(it.q.answer)}`
          : type === 'short' ? `<div class="ansline">参考要点：</div>${ansBlock(it.q.answer)}`
            : type === 'fill' ? `<div class="ansline">参考答案：</div>${ansBlock(it.q.answer)}` : ''}
        ${it.q.analysis ? `<div style="margin-top:10px;color:var(--ink-2)">${md(it.q.analysis)}</div>` : ''}
        ${(type === 'code' || type === 'short' || type === 'fill') ? `<div class="selfgrade" style="margin-top:12px">
          自评：<button class="btn sm ${p.self[it.q.id] === 'ok' ? 'primary' : ''}" data-act="self" data-v="ok">算我对</button>
          <button class="btn sm ${p.self[it.q.id] === 'bad' ? 'danger' : ''}" data-act="self" data-v="bad">算我错</button>
        </div>` : ''}
      </div>`;
    }

    return `<div class="exam">
      <div class="exam-head">
        <button class="btn ghost sm" data-act="back">← 题库</button>
        <div>
          <div class="title">${esc(paper.title)}</div>
          <div class="sub">${paper.kind === '练习题' ? '章节练习' : esc(paper.year)} · ${paper.count} 题 · 满分 ${paper.totalScore} 分</div>
        </div>
        <div style="flex:1"></div>
        <div class="mode-switch">
          <button class="${mode === 'practice' ? 'on' : ''}" data-act="mode" data-m="practice">练习</button>
          <button class="${mode === 'exam' ? 'on' : ''}" data-act="mode" data-m="exam">考试</button>
        </div>
        <div class="timer" id="timer"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span class="txt">--:--</span></div>
        <button class="btn primary sm" data-act="submit">${submitted ? '查看成绩' : '交卷'}</button>
      </div>
      <div class="exam-body">
        <aside class="qnav">${nav}
          <div class="legend">
            <span><i style="background:#eef2fe;border:1px solid #c9d6fa"></i>已答</span>
            <span><i style="background:#e9f6ee;border:1px solid #bfe3cd"></i>对</span>
            <span><i style="background:#fdeeee;border:1px solid #f0cccc"></i>错</span>
            <span><i style="background:#b1720a"></i>标记</span>
          </div>
        </aside>
        <div class="qstage">
          <div class="qwrap">
            <div class="qhead">
              <span class="no">第 ${it.i + 1} 题</span>
              <span class="sec">${esc(it.sec.title)}${it.sec.title.indexOf(typeLabel(type)) >= 0 ? '' : ' · ' + typeLabel(type)}</span>
              <span class="score">${it.score} 分</span>
            </div>
            <div class="qstem">${md(it.q.stem)}</div>
            ${it.q.code ? `<pre class="qcode">${esc(it.q.code)}</pre>` : ''}
            ${type === 'judge' ? judgeHTML : (type === 'fill' ? fillHTML : (type === 'code' || type === 'short' ? codeHTML : optHTML))}
            ${type === 'multi' ? '<p class="small muted" style="margin-top:10px">多选题：可多选，选全才对</p>' : ''}
            <div class="qa-actions">
              ${(!revealed && (mode === 'practice') && (type === 'judge' || type === 'single' || type === 'multi' || type === 'fill')) ? `<button class="btn sm" data-act="check">提交本题</button>` : ''}
              ${(mode === 'practice' && !revealed) ? `<button class="btn ghost sm" data-act="reveal">看答案</button>` : ''}
              <button class="btn ghost sm" data-act="flag">${p.flags[it.q.id] ? '取消标记' : '标记本题'}</button>
              <button class="btn ghost sm" data-act="fav">${isFav(it.q.id) ? '★ 已收藏' : '☆ 收藏'}</button>
            </div>
            ${explain}
          </div>
        </div>
      </div>
      <div class="exam-foot">
        <button class="btn sm" data-act="prev" ${view.idx === 0 ? 'disabled' : ''}>← 上一题</button>
        <button class="btn sm" data-act="next" ${view.idx === items.length - 1 ? 'disabled' : ''}>下一题 →</button>
        <button class="btn sm only-mobile" data-act="toggle-nav">题卡</button>
        <span class="spacer"></span>
        <span class="kbdhint"><kbd>A</kbd>–<kbd>D</kbd> 选择 · <kbd>←</kbd><kbd>→</kbd> 翻题 · <kbd>F</kbd> 标记</span>
        <span class="small muted">已答 ${answeredCount(paper)}/${paper.count}</span>
      </div>
    </div>`;
  }

  function typeLabel(t) {
    return { judge: '判断题', single: '单选题', multi: '多选题', fill: '填空题', code: '编程题', short: '简答题' }[t] || '题目';
  }

  /* ---------------- 视图：成绩 ---------------- */
  function viewResult(paper) {
    const p = prog(paper.id);
    const g = grade(paper);
    const pct = g.total ? g.score / g.total : 0;
    const list = view.filterWrong ? g.items.filter(x => x.verdict === 'bad' || x.verdict === 'skip' || x.verdict === 'pending') : g.items;
    return `<div class="wrap">
      <div class="page-head">
        <div><h1>${esc(paper.title)}</h1><p>${p.submittedAt ? '交卷于 ' + new Date(p.submittedAt).toLocaleString('zh-CN') : '尚未交卷'}</p></div>
        <div style="display:flex;gap:8px">
          <button class="btn sm" data-act="back">返回题库</button>
          <button class="btn sm" data-act="retry">重做本卷</button>
        </div>
      </div>
      <div class="result-hero">
        <div class="bigscore"><b>${g.score}</b><span>/ ${g.total} 分</span></div>
        <div class="rstats">
          <div class="rstat"><div class="v">${g.ok}</div><div class="l">答对</div></div>
          <div class="rstat"><div class="v" style="color:var(--bad)">${g.bad}</div><div class="l">答错</div></div>
          <div class="rstat"><div class="v">${g.skip}</div><div class="l">未答</div></div>
          ${g.pending ? `<div class="rstat"><div class="v" style="color:var(--warn)">${g.pending}</div><div class="l">待自评</div></div>` : ''}
          <div class="rstat"><div class="v">${Math.round(pct * 100)}%</div><div class="l">得分率</div></div>
          <div class="rstat"><div class="v">${fmtTime(p.elapsed || 0)}</div><div class="l">用时</div></div>
        </div>
      </div>
      <div class="section-title">
        <h3>逐题回顾</h3>
        <label class="small muted" style="display:flex;gap:6px;align-items:center;cursor:pointer">
          <input type="checkbox" data-act="filter-wrong" ${view.filterWrong ? 'checked' : ''}> 只看错题与未答
        </label>
        <div class="line"></div>
        <span class="small muted">${list.length} 题</span>
      </div>
      <div class="review-list">
        ${list.map(x => reviewItem(paper, x)).join('')}
      </div>
    </div>`;
  }

  function reviewItem(paper, x) {
    const q = x.q, type = qType(x);
    const v = x.verdict;
    const badge = { ok: ['ok', '正确'], bad: ['bad', '错误'], skip: ['skip', '未答'], pending: ['mid', '待自评'] }[v];
    const myAns = type === 'judge' ? (x.ans === 'T' ? '正确' : x.ans === 'F' ? '错误' : '')
      : (type === 'fill' || type === 'code' || type === 'short') ? '' : (Array.isArray(x.ans) ? x.ans.join('') : (x.ans || ''));
    return `<div class="review-item">
      <div class="rh">
        <span class="no" style="font-family:var(--mono);font-size:12px;color:var(--accent)">${x.i + 1}</span>
        <span class="badge ${badge[0]}">${badge[1]}</span>
        <span class="small muted">${esc(x.sec.title)} · ${typeLabel(type)}</span>
        <span style="margin-left:auto" class="small muted">${x.earned}/${x.score} 分</span>
      </div>
      <div class="qstem" style="font-size:14.5px">${md(q.stem.length > 400 ? q.stem.slice(0, 400) + '…' : q.stem)}</div>
      ${q.code && q.code.length < 600 ? `<pre class="qcode" style="font-size:12px">${esc(q.code)}</pre>` : ''}
      ${q.options && q.options.length ? `<div class="small" style="margin-top:8px;color:var(--ink-2)">${q.options.map((t, k) => `<div>${letters(q.options.length)[k]}. ${esc(t)}</div>`).join('')}</div>` : ''}
      <div class="explain" style="margin-top:12px">
        ${myAns ? `<div class="ansline">你的答案：<b style="color:${v === 'ok' ? 'var(--ok)' : 'var(--bad)'}">${esc(myAns)}</b></div>` : ''}
        ${(type === 'judge' || type === 'single' || type === 'multi') && q.answer ? `<div class="ansline">正确答案：<b>${esc(type === 'judge' ? (q.answer === 'T' ? '正确' : '错误') : q.answer)}</b></div>` : ''}
        ${(type === 'fill' || type === 'code' || type === 'short') ? `<div class="ansline">参考答案：</div>${ansBlock(q.answer)}` : ''}
        ${q.analysis ? `<div style="margin-top:8px;color:var(--ink-2);font-size:13.5px">${md(q.analysis)}</div>` : ''}
        <div style="margin-top:10px"><button class="btn ghost sm" data-act="open-q" data-id="${paper.id}" data-qid="${q.id}">回到本卷这道题 →</button></div>
      </div>
    </div>`;
  }

  /* ---------------- 错题本 / 收藏 ---------------- */
  function isFav(qid) { return !!DB.fav[qid]; }

  function viewWrong() {
    const groups = {};
    Object.keys(DB.wrong).forEach(qid => {
      const w = DB.wrong[qid];
      (groups[w.paperId] = groups[w.paperId] || []).push(qid);
    });
    const ids = Object.keys(groups).sort((a, b) => (DB.wrong[groups[b][0]].ts || 0) - (DB.wrong[groups[a][0]].ts || 0));
    if (!ids.length) return emptyView('错题本', '还没有错题。练习模式下答错的题会自动收进来，也可以在任何题目上手动标记。');
    return `<div class="wrap">
      <div class="page-head"><div><h1>错题本</h1><p>${Object.keys(DB.wrong).length} 道题 · 按卷子分组，点进去回到原卷</p></div></div>
      ${ids.map(pid => {
        const paper = BY_ID[pid]; if (!paper) return '';
        return `<div class="wrong-group">
          <h4>${esc(paper.title)} <span class="small muted">${groups[pid].length} 题</span>
            <button class="btn ghost sm" style="margin-left:auto" data-act="open-paper" data-id="${pid}">整卷重练 →</button></h4>
          ${groups[pid].map(qid => wrongCard(paper, qid)).join('')}
        </div>`;
      }).join('')}
    </div>`;
  }

  function findQ(paper, qid) {
    for (const it of flat(paper)) if (it.q.id === qid) return it;
    return null;
  }

  function wrongCard(paper, qid) {
    const it = findQ(paper, qid); if (!it) return '';
    const w = DB.wrong[qid];
    const q = it.q, type = qType(it);
    const my = w.ans === 'T' ? '正确' : w.ans === 'F' ? '错误' : (Array.isArray(w.ans) ? w.ans.join('') : (w.ans || '未答'));
    return `<div class="wq">
      <div class="wh"><span>${esc(it.sec.title)} · 第 ${it.qi + 1} 题</span>
        <span style="margin-left:auto"></span>
        <button class="btn ghost sm" data-act="open-q" data-id="${paper.id}" data-qid="${qid}">去作答</button>
        <button class="btn ghost sm danger" data-act="wrong-remove" data-qid="${qid}">移除</button>
      </div>
      <div class="ws">${md(q.stem.length > 240 ? q.stem.slice(0, 240) + '…' : q.stem)}</div>
      <div class="wa">你的答案：<del>${esc(my)}</del> 　正确答案：<b>${esc(type === 'judge' ? (q.answer === 'T' ? '正确' : '错误') : (q.answer || '见解析'))}</b></div>
    </div>`;
  }

  function viewFav() {
    const ids = Object.keys(DB.fav);
    if (!ids.length) return emptyView('收藏', '还没有收藏。做题时点「☆ 收藏」把想反复看的题存下来。');
    const byPaper = {};
    ids.forEach(qid => {
      const pid = qid.split('.')[0];
      (byPaper[pid] = byPaper[pid] || []).push(qid);
    });
    return `<div class="wrap">
      <div class="page-head"><div><h1>收藏</h1><p>${ids.length} 道题</p></div></div>
      ${Object.keys(byPaper).map(pid => {
        const paper = BY_ID[pid]; if (!paper) return '';
        return `<div class="wrong-group"><h4>${esc(paper.title)}</h4>
          ${byPaper[pid].map(qid => wrongCard(paper, qid)).join('')}</div>`;
      }).join('')}
    </div>`;
  }

  /* ---------------- 统计 ---------------- */
  function viewStats() {
    const totalQ = PAPERS.reduce((s, p) => s + p.count, 0);
    let doneQ = 0, okAll = 0, badAll = 0, submittedN = 0, scoreSum = 0, totalSum = 0;
    PAPERS.forEach(p => {
      doneQ += answeredCount(p);
      const pr = DB.progress[p.id];
      if (pr && pr.submitted) {
        submittedN++; scoreSum += pr.score || 0; totalSum += pr.total || 0;
        const g = grade(p); okAll += g.ok; badAll += g.bad;
      }
    });
    const acc = okAll + badAll ? Math.round(okAll / (okAll + badAll) * 100) : 0;

    // 近 7 天
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days.push({ key, label: (d.getMonth() + 1) + '/' + d.getDate(), n: DB.history[key] || 0 });
    }
    const maxN = Math.max(1, ...days.map(d => d.n));

    const typeStat = {};
    PAPERS.forEach(p => flat(p).forEach(it => {
      const t = qType(it);
      typeStat[t] = typeStat[t] || { n: 0, ok: 0, bad: 0 };
      typeStat[t].n++;
      const v = verdictOf(it, prog(p.id).answers[it.q.id], prog(p.id).self[it.q.id]);
      if (v === 'ok') typeStat[t].ok++; else if (v === 'bad') typeStat[t].bad++;
    }));

    return `<div class="wrap">
      <div class="page-head"><div><h1>学习统计</h1><p>数据只存在本机浏览器里，换设备请用左下角的导出/导入。</p></div></div>
      <div class="stat-grid">
        <div class="stat-card"><div class="v">${doneQ}</div><div class="l">已作答题目</div><div class="s">共 ${totalQ} 题 · ${Math.round(doneQ / totalQ * 100)}%</div></div>
        <div class="stat-card"><div class="v">${submittedN}</div><div class="l">已完成套卷</div><div class="s">共 ${PAPERS.length} 套</div></div>
        <div class="stat-card"><div class="v">${acc}%</div><div class="l">客观题正确率</div><div class="s">对 ${okAll} · 错 ${badAll}</div></div>
        <div class="stat-card"><div class="v">${totalSum ? Math.round(scoreSum) : 0}</div><div class="l">累计得分</div><div class="s">满分 ${totalSum} 分</div></div>
      </div>

      <div class="section-title"><h3>近 7 天</h3><div class="line"></div><span class="small muted">按作答次数</span></div>
      <div class="stat-card"><div class="bars">
        ${days.map(d => `<div class="bar-col"><span class="n">${d.n || ''}</span><div class="b ${d.n ? 'has' : ''}" style="height:${d.n / maxN * 100}%"></div><span class="d">${d.label}</span></div>`).join('')}
      </div></div>

      <div class="section-title"><h3>各卷进度</h3><div class="line"></div></div>
      <div class="stat-card"><div class="plist">
        ${PAPERS.map(p => {
          const d = answeredCount(p), pct = Math.round(d / p.count * 100);
          const pr = DB.progress[p.id];
          return `<div class="prow"><span class="nm">${esc(p.title)}<i>${pr && pr.submitted ? pr.score + ' 分' : ''}</i></span>
            <span class="prog"><i style="width:${pct}%"></i></span>
            <span class="val">${d}/${p.count}</span></div>`;
        }).join('')}
      </div></div>

      <div class="section-title"><h3>题型掌握</h3><div class="line"></div></div>
      <div class="stat-card"><div class="plist">
        ${Object.keys(typeStat).map(t => {
          const s = typeStat[t], tot = s.ok + s.bad;
          const rate = tot ? Math.round(s.ok / tot * 100) : 0;
          return `<div class="prow"><span class="nm">${typeLabel(t)}<i>${s.n} 题</i></span>
            <span class="prog"><i style="width:${rate}%"></i></span>
            <span class="val">${tot ? rate + '%' : '—'}</span></div>`;
        }).join('')}
      </div></div>
    </div>`;
  }

  function emptyView(title, msg) {
    return `<div class="wrap"><div class="page-head"><div><h1>${title}</h1></div></div>
      <div class="empty"><div class="big">◎</div><h3>${title}还是空的</h3><p class="small">${msg}</p>
      <p style="margin-top:16px"><button class="btn" data-act="back">去题库</button></p></div></div>`;
  }

  /* ---------------- 内容块渲染（知识框架 / 大作业共用） ---------------- */
  function blockHTML(b) {
    if (b.p) return `<p class="kbp">${md(b.p)}</p>`;
    if (b.code) {
      return `<figure class="codefig">
        <figcaption><span>${esc(b.cap || '实例')}</span><button class="copy" data-act="copy">复制</button></figcaption>
        <pre>${esc(b.code)}</pre></figure>`;
    }
    if (b.ul) return `<ul class="klist">${b.ul.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
    if (b.tb) {
      const cols = b.tb.h.length;
      return `<div class="ktable cols-${cols}"><table>
        <thead><tr>${b.tb.h.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead>
        <tbody>${b.tb.r.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }
    if (b.tip) return `<div class="callout tip"><span class="ci">坑</span><div>${md(b.tip)}</div></div>`;
    if (b.key) return `<div class="callout key"><span class="ci">记</span><div>${md(b.key)}</div></div>`;
    if (b.tpl) {
      return `<div class="tpl">
        <div class="tpl-hd">
          <div><b>${esc(b.tpl.name)}</b><span>${esc(b.tpl.desc || '')}</span></div>
          <button class="copy" data-act="copy">复制模板</button>
        </div>
        <pre>${esc(b.tpl.body)}</pre>
      </div>`;
    }
    return '';
  }

  function blocksHTML(blocks) { return (blocks || []).map(blockHTML).join(''); }

  /* ---------------- 视图：知识框架 ---------------- */
  function knowRead() { return DB.read || (DB.read = {}); }
  function readCount() { return Object.keys(knowRead()).length; }

  function viewKnowOverview() {
    const K = window.KNOW;
    const total = K.chapters.length, read = readCount();
    return `<div class="wrap">
      <div class="page-head">
        <div>
          <h1>知识框架</h1>
          <p>第一次学，可以从「语言基础」开始。复习时，选一个你想弄懂的问题直接进入。</p>
        </div>
        <div class="kstat"><b>${read}</b><span>/ ${total} 章已读</span></div>
      </div>
            <div class="kgrid">
        ${K.groups.map(g => {
          const cs = K.chapters.filter(c => c.group === g.id);
          return `<section class="kcard">
            <div class="kcard-hd">
              <span class="knum">${g.icon}</span>
              <div><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p></div>
              <span class="small muted">${cs.length} 章</span>
            </div>
            <div class="klinks">
              ${cs.map(c => `<button class="klink" data-act="open-know" data-id="${c.id}">
                <span class="dot ${knowRead()[c.id] ? 'on' : ''}"></span>
                <span class="tt">${esc(c.title)}<small class="lesson-question">${esc(c.question)}</small></span>
                <span class="lvl ${c.level === '必考' ? 'hot' : ''}">${esc(c.level)}</span>
              </button>`).join('')}
            </div>
          </section>`;
        }).join('')}
      </div>
    </div>`;
  }

  function viewKnow(id) {
    const K = window.KNOW;
    const cur = K.chapters.find(c => c.id === id);
    if (!cur) return viewKnowOverview();
    const idx = K.chapters.indexOf(cur);
    const prev = K.chapters[idx - 1], next = K.chapters[idx + 1];
    const grp = K.groups.find(g => g.id === cur.group);

    const tree = K.groups.map(g => {
      const cs = K.chapters.filter(c => c.group === g.id);
      return `<div class="tree-grp">
        <div class="tree-gt">${esc(g.title)}</div>
        ${cs.map(c => `<button class="tree-link ${c.id === cur.id ? 'on' : ''}" data-act="open-know" data-id="${c.id}">
          <span class="dot ${knowRead()[c.id] ? 'on' : ''}"></span>${esc(c.title)}</button>`).join('')}
      </div>`;
    }).join('');

    return `<div class="know">
      <aside class="know-tree">
        <button class="tree-toggle" data-act="toggle-tree">目录 · ${esc(cur.title)} ▾</button>
        <div class="tree-body">
          <button class="tree-back" data-act="nav" data-route="know">← 框架总览</button>
          ${tree}
        </div>
      </aside>
      <article class="know-body">
        <div class="kb-crumb">知识框架 / ${esc(grp ? grp.title : '')}</div>
        <div class="kb-head">
          <h1>${esc(cur.title)}</h1>
          <div class="kb-meta">
            <span class="lvl ${cur.level === '必考' ? 'hot' : ''}">${esc(cur.level)}</span>
            ${(cur.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}
          </div>
        </div>
        <h2 class="lesson-lead">${esc(cur.question)}</h2>
        <p class="kb-sum">${md(cur.summary || '')}</p>
        ${blockHTML({ code: cur.example.code, cap: '读代码，猜一猜输出' })}
        <details class="lesson-answer"><summary>查看输出和原因</summary><pre>${esc(cur.example.output)}</pre><p>${esc(cur.example.why)}</p></details>
        <nav class="lesson-nav" aria-label="本章小节"><strong>本章小节</strong>${cur.sections.map((sec,i) => `<button class="toc-link" data-act="jump" data-to="lesson-${i}">${esc(sec.t)}</button>`).join('')}</nav>
        ${cur.sections.map((sec,i) => `<section class="kb-sec" id="sec-lesson-${i}">
          <h2>${esc(sec.t)}</h2>
          ${blocksHTML(sec.b)}
        </section>`).join('')}
        <div class="kb-foot">
          ${prev ? `<button class="btn sm" data-act="open-know" data-id="${prev.id}">← ${esc(prev.title)}</button>` : '<span></span>'}
          <button class="btn sm ${knowRead()[cur.id] ? 'primary' : ''}" data-act="know-read" data-id="${cur.id}">
            ${knowRead()[cur.id] ? '✓ 已读' : '标记为已读'}
          </button>
          ${next ? `<button class="btn sm" data-act="open-know" data-id="${next.id}">${esc(next.title)} →</button>` : '<span></span>'}
        </div>
      </article>
    </div>`;
  }

  /* ---------------- 视图：大作业 ---------------- */
  function viewProject() {
    const P = window.PROJ;
    return `<div class="proj">
      <aside class="proj-toc">
        <div class="toc-label">目录</div>
        ${P.sections.map(s => `<a class="toc-link" data-act="jump" data-to="${s.id}"><span>${esc(s.no)}</span>${esc(s.title)}</a>`).join('')}
      </aside>
      <div class="proj-body">
        <header class="proj-hero">
          <div class="ph-kicker">课程设计</div>
          <h1>${esc(P.intro.title)}</h1>
          <p>${md(P.intro.desc)}</p>
          <div class="ph-note">${md(P.intro.note)}</div>
        </header>
        ${P.sections.map(s => `<section class="psec" id="sec-${s.id}">
          <div class="psec-hd">
            <span class="psec-no">${esc(s.no)}</span>
            <div>
              <h2>${esc(s.title)}</h2>
              <div class="psec-kicker">${esc(s.kicker || '')}</div>
            </div>
          </div>
          ${blocksHTML(s.b)}
        </section>`).join('')}
        <div class="proj-end">到这里，从选题到答辩的链路就齐了。剩下的是动手。</div>
      </div>
    </div>`;
  }

  /* ---------------- 交互 ---------------- */
  function submitPaper(paper) {
    const p = prog(paper.id);
    const g = grade(paper);
    p.submitted = true;
    p.submittedAt = Date.now();
    p.elapsed = Math.floor((Date.now() - (p.startedAt || Date.now())) / 1000);
    p.score = g.score; p.total = g.total;
    // 错题收集
    g.items.forEach(x => {
      if (x.verdict === 'bad') DB.wrong[x.q.id] = { paperId: paper.id, ans: x.ans, ts: Date.now() };
      else if (x.verdict === 'ok' && DB.wrong[x.q.id]) delete DB.wrong[x.q.id];
    });
    const today = new Date().toISOString().slice(0, 10);
    DB.history[today] = (DB.history[today] || 0) + g.ok + g.bad;
    save();
    stopTimer();
    go('#/result/' + paper.id);
  }

  function confirmSubmit(paper) {
    const g = grade(paper);
    const left = g.items.length - g.ok - g.bad - g.pending;
    const mask = document.createElement('div');
    mask.className = 'modal-mask';
    mask.innerHTML = `<div class="modal">
      <h3>交卷？</h3>
      <p>${left > 0 ? `还有 <b>${left}</b> 道题没作答，` : ''}编程/简答题需要在交卷后自评得分。交卷后仍可回看解析。</p>
      <div class="row"><button class="btn" data-cancel>再想想</button><button class="btn primary" data-ok>确认交卷</button></div>
    </div>`;
    document.body.appendChild(mask);
    mask.addEventListener('click', e => {
      if (e.target === mask || e.target.hasAttribute('data-cancel')) mask.remove();
      else if (e.target.hasAttribute('data-ok')) { mask.remove(); submitPaper(paper); }
    });
  }

  function setAnswer(paper, qid, val) {
    const p = prog(paper.id);
    const before = p.answers[qid];
    const isNew = before === undefined || before === '' || (Array.isArray(before) && !before.length);
    p.answers[qid] = val;
    if (isNew) {
      const today = new Date().toISOString().slice(0, 10);
      DB.history[today] = (DB.history[today] || 0) + 1;
    }
    save();
  }

  function onAnswer(paper, key) {
    const items = flat(paper);
    const it = items[view.idx];
    const type = qType(it);
    const p = prog(paper.id);
    if (p.submitted) return;
    if (type === 'multi') {
      let cur = p.answers[it.q.id];
      cur = Array.isArray(cur) ? cur.slice() : (cur ? [cur] : []);
      const k = cur.indexOf(key);
      if (k >= 0) cur.splice(k, 1); else cur.push(key);
      cur.sort();
      setAnswer(paper, it.q.id, cur);
    } else {
      setAnswer(paper, it.q.id, key);
      if (view.mode === 'practice') {
        view.showAnswer[it.q.id] = true;
        const v = verdictOf(it, key, p.self[it.q.id]);
        if (v === 'bad') DB.wrong[it.q.id] = { paperId: paper.id, ans: key, ts: Date.now() };
        else if (v === 'ok') delete DB.wrong[it.q.id];
        save();
      }
    }
    render();
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    const app = $('#app');
    const paper = route.id ? BY_ID[route.id] : null;

    let html = '';
    if (route.name === 'paper' && paper) {
      if (!view.mode) view.mode = DB.settings.mode || 'practice';
      html = viewExam(paper);
    } else if (route.name === 'result' && paper) {
      html = viewResult(paper);
    } else if (route.name === 'know') {
      html = route.id ? viewKnow(route.id) : viewKnowOverview();
    } else if (route.name === 'project') {
      html = viewProject();
    } else if (route.name === 'wrong') {
      html = viewWrong();
    } else if (route.name === 'fav') {
      html = viewFav();
    } else if (route.name === 'stats') {
      html = viewStats();
    } else {
      html = viewPapers();
    }
    app.innerHTML = html;
    renderSidebar();

    if (route.name === 'project') setupTocSpy();

    if (route.name === 'paper' && paper) {
      startTimer(paper);
      const ta = document.querySelector('[data-fill]');
      if (ta) { ta.focus({ preventScroll: true }); }
    }
  }

  /* 大作业目录：滚动时高亮当前小节 */
  let tocSpy = null;
  function setupTocSpy() {
    if (tocSpy) { tocSpy.disconnect(); tocSpy = null; }
    const secs = [...document.querySelectorAll('.psec')];
    if (!secs.length || !window.IntersectionObserver) return;
    tocSpy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        document.querySelectorAll('.toc-link').forEach(a => {
          a.classList.toggle('on', a.getAttribute('data-to') === en.target.id.replace('sec-', ''));
        });
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    secs.forEach(s => tocSpy.observe(s));
  }

  function renderSidebar() {
    document.querySelectorAll('.nav-item[data-route]').forEach(el => {
      const r = el.getAttribute('data-route');
      const on = r === route.name || (r === 'papers' && (route.name === 'paper' || route.name === 'result'));
      el.classList.toggle('active', on);
      const c = el.querySelector('.count');
      if (c) {
        if (r === 'wrong') { c.textContent = Object.keys(DB.wrong).length || ''; }
        if (r === 'fav') { c.textContent = Object.keys(DB.fav).length || ''; }
      }
    });
  }

  /* ---------------- 事件 ---------------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');
    const paper = route.id ? BY_ID[route.id] : null;

    if (act === 'nav') { stopTimer(); go('#/' + el.getAttribute('data-route')); return; }
    if (act === 'back') { stopTimer(); go('#/papers'); return; }
    if (act === 'open-paper') { view.idx = 0; view.mode = null; go('#/paper/' + el.getAttribute('data-id')); return; }
    if (act === 'open-q') {
      const pid = el.getAttribute('data-id'), qid = el.getAttribute('data-qid');
      const pp = BY_ID[pid];
      const idx = flat(pp).findIndex(x => x.q.id === qid);
      view.idx = idx < 0 ? 0 : idx;
      view.mode = 'practice';
      go('#/paper/' + pid);
      return;
    }
    if (act === 'filter') { view.filter = el.getAttribute('data-f'); render(); return; }
    if (act === 'open-know') {
      const kid = el.getAttribute('data-id');
      if (location.hash === '#/know/' + kid) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      go('#/know/' + kid); return;
    }
    if (act === 'know-read') {
      const kid = el.getAttribute('data-id');
      if (knowRead()[kid]) delete DB.read[kid]; else DB.read[kid] = true;
      save(); render(); toast(DB.read[kid] ? '已标记为已读' : '已取消标记'); return;
    }
    if (act === 'jump') {
      const t = document.getElementById('sec-' + el.getAttribute('data-to'));
      if (t) {
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.querySelectorAll('.toc-link').forEach(a => a.classList.toggle('on', a === el));
      }
      return;
    }
    if (act === 'toggle-tree') {
      const k = document.querySelector('.know');
      if (k) k.classList.toggle('tree-open');
      return;
    }
    if (act === 'copy') {
      const box = el.closest('.tpl, .codefig');
      const pre = box && box.querySelector('pre');
      if (pre) copyText(pre.textContent, el);
      return;
    }
    if (act === 'mode') {
      view.mode = el.getAttribute('data-m');
      DB.settings.mode = view.mode; save();
      render(); return;
    }
    if (!paper) return;

    if (act === 'answer') { onAnswer(paper, el.getAttribute('data-k')); return; }
    if (act === 'goto') { view.idx = +el.getAttribute('data-i'); render(); return; }
    if (act === 'toggle-nav') { document.querySelector('.exam').classList.toggle('nav-open'); return; }
    if (act === 'prev') { view.idx = Math.max(0, view.idx - 1); render(); return; }
    if (act === 'next') { view.idx = Math.min(flat(paper).length - 1, view.idx + 1); render(); return; }
    if (act === 'check') {
      const it = flat(paper)[view.idx];
      const p = prog(paper.id);
      const a = p.answers[it.q.id];
      if (!a || (Array.isArray(a) && !a.length)) { toast('先选一个答案'); return; }
      view.showAnswer[it.q.id] = true;
      const v = verdictOf(it, a, p.self[it.q.id]);
      if (v === 'bad') DB.wrong[it.q.id] = { paperId: paper.id, ans: a, ts: Date.now() };
      else if (v === 'ok') delete DB.wrong[it.q.id];
      save(); render(); return;
    }
    if (act === 'reveal') {
      const it = flat(paper)[view.idx];
      view.showAnswer[it.q.id] = true; render(); return;
    }
    if (act === 'flag') {
      const p = prog(paper.id), it = flat(paper)[view.idx];
      if (p.flags[it.q.id]) delete p.flags[it.q.id]; else p.flags[it.q.id] = true;
      save(); render(); return;
    }
    if (act === 'fav') {
      const it = flat(paper)[view.idx];
      if (DB.fav[it.q.id]) delete DB.fav[it.q.id]; else DB.fav[it.q.id] = true;
      save(); toast(DB.fav[it.q.id] ? '已收藏' : '已取消收藏'); render(); return;
    }
    if (act === 'self') {
      const it = flat(paper)[view.idx];
      const p = prog(paper.id);
      p.self[it.q.id] = el.getAttribute('data-v');
      if (p.self[it.q.id] === 'ok') delete DB.wrong[it.q.id];
      else DB.wrong[it.q.id] = { paperId: paper.id, ans: p.answers[it.q.id] || '', ts: Date.now() };
      if (p.submitted) {
        const g = grade(paper);
        p.score = g.score; p.total = g.total;
      }
      save(); render(); return;
    }
    if (act === 'submit') {
      const p = prog(paper.id);
      if (p.submitted) go('#/result/' + paper.id); else confirmSubmit(paper);
      return;
    }
    if (act === 'retry') {
      const p = prog(paper.id);
      p.answers = {}; p.flags = {}; p.self = {}; p.submitted = false; p.startedAt = 0; p.elapsed = 0;
      Object.keys(DB.wrong).forEach(qid => { if (qid.indexOf(paper.id + '.') === 0) delete DB.wrong[qid]; });
      save(); view.idx = 0; go('#/paper/' + paper.id); return;
    }
    if (act === 'wrong-remove') { delete DB.wrong[el.getAttribute('data-qid')]; save(); render(); return; }
  });

  document.addEventListener('input', e => {
    const ta = e.target.closest('[data-fill]');
    if (ta) {
      const paper = BY_ID[route.id];
      if (!paper) return;
      setAnswer(paper, ta.getAttribute('data-fill'), ta.value);
      // 只更新底部计数，避免输入时重建 DOM 丢焦点
      const foot = document.querySelector('.exam-foot .small.muted');
      if (foot) foot.textContent = `已答 ${answeredCount(paper)}/${paper.count}`;
    }
    if (e.target.id === 'qsearch') {
      view.q = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const box = document.querySelector('#qsearch');
      if (box) { box.focus(); box.setSelectionRange(pos, pos); }
    }
  });

  document.addEventListener('change', e => {
    if (e.target.matches('[data-act="filter-wrong"]')) {
      view.filterWrong = e.target.checked; render();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    const paper = BY_ID[route.id];
    if (!paper || route.name !== 'paper') return;
    const items = flat(paper), it = items[view.idx];
    const type = qType(it);
    const k = e.key.toUpperCase();
    if (['A', 'B', 'C', 'D'].includes(k) && (type === 'single' || type === 'multi')) {
      const n = (it.q.options || []).length;
      if (letters(n).indexOf(k) >= 0) { onAnswer(paper, k); e.preventDefault(); }
    }
    if (k === 'T' || k === 'F') {
      if (type === 'judge') { onAnswer(paper, k); e.preventDefault(); }
    }
    if (e.key === 'ArrowRight') { view.idx = Math.min(items.length - 1, view.idx + 1); render(); }
    if (e.key === 'ArrowLeft') { view.idx = Math.max(0, view.idx - 1); render(); }
    if (k === 'F' && type !== 'judge') {
      const p = prog(paper.id);
      if (p.flags[it.q.id]) delete p.flags[it.q.id]; else p.flags[it.q.id] = true;
      save(); render();
    }
  });

  /* 导出 / 导入 */
  window.exportData = function () {
    const blob = new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gaocheng-progress-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    toast('已导出进度文件');
  };
  window.importData = function (input) {
    const f = input.files && input.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        DB = Object.assign(DEFAULT_DB(), d);
        save(); render(); toast('导入成功');
      } catch (e) { toast('文件格式不对'); }
    };
    r.readAsText(f);
    input.value = '';
  };
  window.resetData = function () {
    if (!confirm('清空所有作答记录、错题和收藏？此操作不可撤销。')) return;
    DB = DEFAULT_DB(); save(); go('#/papers'); render(); toast('已清空');
  };

  /* 启动 */
  parseHash();
  render();
  if (!storageOK) {
    const bar = document.createElement('div');
    bar.className = 'warnbar';
    bar.innerHTML = '当前是直接打开本地文件，浏览器禁止了本地存储，<b>作答进度不会保存</b>。请双击站点目录里的 <code>start.bat</code> 用本地服务打开。';
    document.body.appendChild(bar);
  }
  window.addEventListener('resize', () => {});
})();
