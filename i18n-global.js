/* 2032 Press · Global Multi-Language Engine
 * Layer 1: Native 12-language high-craft dictionary (auto-detect on 1st visit + ?lang=xx + localStorage + RTL)
 * Layer 2: On-demand lazy Google Translate fallback covering 130+ world languages (0 bytes until clicked)
 */
(function () {
  const STORAGE_KEY = 'press_lang_v1';
  const LANGS = window.PRESS_I18N_LANGS || [];
  const DICT = window.PRESS_I18N_DICT || {};
  const VALID_CODES = new Set(LANGS.map(function (l) { return l.code; }));

  let currentLang = null;
  let gtLoaded = false;

  function normalizeToSupported(raw) {
    if (!raw) return null;
    const s = String(raw).trim().replace('_', '-');
    if (VALID_CODES.has(s)) return s;
    const low = s.toLowerCase();
    if (low === 'zh-tw' || low === 'zh-hk' || low === 'zh-mo' || low.indexOf('hant') !== -1) return 'zh-TW';
    if (low.startsWith('zh')) return 'zh-CN';
    const base = low.split('-')[0];
    if (VALID_CODES.has(base)) return base;
    return null;
  }

  function pageDefaultLang() {
    return /^\/en(\/|$)/.test(window.location.pathname) ? 'en' : 'zh-CN';
  }

  function detectInitialLang() {
    // 1. Explicit URL parameter (?lang=ja / ?lang=ar / ?lang=zh-TW)
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      const fromUrl = normalizeToSupported(p);
      if (fromUrl) return { code: fromUrl, source: 'url' };
    } catch (_) {}

    // 2. User manual choice saved in localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const fromSaved = normalizeToSupported(saved);
      if (fromSaved) return { code: fromSaved, source: 'saved' };
    } catch (_) {}

    // 3. First-visit automatic detection from visitor browser language
    const navList = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || ''];
    for (let i = 0; i < navList.length; i++) {
      const matched = normalizeToSupported(navList[i]);
      if (matched) return { code: matched, source: 'browser' };
    }

    // 4. Visitor browser is outside our 12 native languages -> clean English baseline + 130+ menu ready
    if (navList.length && navList[0] && !String(navList[0]).toLowerCase().startsWith('zh')) {
      return { code: 'en', source: 'browser-fallback' };
    }
    return { code: pageDefaultLang(), source: 'default' };
  }

  function t(key, vars) {
    const langPack = DICT[currentLang] || DICT.en || DICT['zh-CN'] || {};
    let str = langPack[key];
    if (str == null) str = (DICT.en && DICT.en[key]) || (DICT['zh-CN'] && DICT['zh-CN'][key]) || '';
    if (vars && str) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace('{' + k + '}', String(vars[k]));
      });
    }
    return str;
  }

  function clearGoogleTranslateCookie() {
    try {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + window.location.hostname + ';';
    } catch (_) {}
  }

  function applyTranslations(lang) {
    const info = LANGS.find(function (x) { return x.code === lang; }) || LANGS[0];
    currentLang = info ? info.code : 'zh-CN';

    document.documentElement.lang = currentLang;
    document.documentElement.dir = (info && info.dir) ? info.dir : 'ltr';

    const pack = DICT[currentLang] || {};
    if (window.location.pathname.indexOf('publish.html') !== -1 && pack['pub.title']) {
      document.title = pack['pub.title'] + ' — 2032 Press';
    } else if (window.location.pathname.indexOf('affiliates.html') !== -1 && pack['aff.title']) {
      document.title = pack['aff.title'] + ' — 2032 Press';
    }
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (pack[key] != null) {
        el.textContent = pack[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (pack[key] != null) {
        el.setAttribute('placeholder', pack[key]);
      }
    });

    // Update form data-lang attributes so BookPay records visitor's real language
    document.querySelectorAll('form[data-press-subscribe], form[data-press-author-form]').forEach(function (f) {
      f.dataset.lang = currentLang;
    });

    // Update language switcher button label & active tick
    const btnLabel = document.getElementById('pressLangBtnLabel');
    if (btnLabel && info) btnLabel.textContent = info.short;
    document.querySelectorAll('.press-lang-opt').forEach(function (opt) {
      const active = opt.dataset.langCode === currentLang;
      opt.setAttribute('aria-checked', String(active));
      opt.classList.toggle('is-active', active);
    });
  }

  function injectStyles() {
    if (document.getElementById('press-i18n-styles')) return;
    const style = document.createElement('style');
    style.id = 'press-i18n-styles';
    style.textContent = `
      .press-lang-wrap{position:relative;display:inline-flex;align-items:center}
      .press-lang-btn{
        display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;
        border-radius:999px;border:1px solid var(--line,#d8dce3);
        background:var(--bg,#ffffff);color:var(--ink,#111318);
        font:500 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;
        cursor:pointer;white-space:nowrap;transition:border-color .15s,background .15s;
      }
      .press-lang-btn:hover{border-color:var(--accent,#0B57D0)}
      .press-lang-pop{
        position:absolute;top:calc(100% + 8px);right:0;z-index:200;
        width:296px;max-width:calc(100vw - 24px);
        background:var(--card,var(--bg,#ffffff));color:var(--ink,#111318);
        border:1px solid var(--line,#e2e5ec);border-radius:14px;padding:12px;
        box-shadow:0 14px 36px rgba(15,23,42,.14);display:none;
        font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;
      }
      html[dir="rtl"] .press-lang-pop{right:auto;left:0}
      .press-lang-pop.open{display:block}
      .press-lang-head{font-size:12px;font-weight:600;color:var(--muted,var(--ink-3,#6e7685));padding:2px 6px 8px;letter-spacing:.02em}
      .press-lang-grid{display:grid;grid-template-columns:1fr 1fr;gap:4px}
      .press-lang-opt{
        display:flex;align-items:center;justify-content:space-between;gap:6px;
        padding:7px 10px;border-radius:8px;border:1px solid transparent;
        background:transparent;color:var(--ink,#111318);font-size:13.5px;
        cursor:pointer;text-align:left;width:100%;font-family:inherit;
      }
      .press-lang-opt:hover{background:var(--bg-soft,rgba(127,127,127,.08))}
      .press-lang-opt.is-active{
        background:var(--accent-soft,rgba(11,87,208,.09));
        border-color:color-mix(in srgb,var(--accent,#0B57D0) 28%,transparent);
        color:var(--accent,#0B57D0);font-weight:600;
      }
      .press-lang-opt .tick{opacity:0;font-size:12px}
      .press-lang-opt.is-active .tick{opacity:1}
      .press-lang-divider{height:1px;background:var(--line,#e5e7eb);margin:10px 0}
      .press-more-btn{
        width:100%;padding:8px 10px;border-radius:8px;
        border:1px dashed var(--line-strong,var(--line,#cbd5e1));
        background:transparent;color:var(--ink,#111318);font-size:13px;font-weight:500;
        cursor:pointer;text-align:left;font-family:inherit;
      }
      .press-more-btn:hover{border-color:var(--accent,#0B57D0);color:var(--accent,#0B57D0)}
      .press-gt-box{margin-top:8px;display:none}
      .press-gt-box.open{display:block}
      .press-gt-box .goog-te-gadget{font-size:12px!important;color:var(--muted,#6e7685)!important}
      .press-gt-box select.goog-te-combo{
        width:100%;height:36px;padding:0 10px;border-radius:8px;
        border:1px solid var(--line,#cbd5e1);background:var(--bg,#fff);color:var(--ink,#111);font-size:13px;
      }
      /* Keep Google Translate top banner from pushing down sticky header */
      .goog-te-banner-frame.skiptranslate,iframe.VIpgJd-ZVi9od-ORHb-OEVmcd{display:none!important}
      body{top:0!important}
      html[dir="rtl"] .genesis-list li,html[dir="rtl"] .header-inner{direction:rtl}
    `;
    document.head.appendChild(style);
  }

  function loadGoogleTranslate(box) {
    box.classList.add('open');
    if (gtLoaded) return;
    gtLoaded = true;
    window.googleTranslateElementInit = function () {
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: pageDefaultLang() === 'en' ? 'en' : 'zh-CN',
          autoDisplay: false
        }, 'pressGoogleTranslateMount');
      } catch (_) {}
    };
    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
  }

  function mountSwitcher() {
    if (document.getElementById('pressLangWrap')) return;
    injectStyles();

    const wrap = document.createElement('div');
    wrap.id = 'pressLangWrap';
    wrap.className = 'press-lang-wrap notranslate';
    wrap.setAttribute('translate', 'no');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'press-lang-btn';
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Switch language');
    btn.innerHTML = '<span aria-hidden="true">🌐</span><span id="pressLangBtnLabel">简中</span><span aria-hidden="true" style="font-size:10px;opacity:.65">▾</span>';

    const pop = document.createElement('div');
    pop.className = 'press-lang-pop';
    pop.setAttribute('role', 'menu');

    const head = document.createElement('div');
    head.className = 'press-lang-head';
    head.setAttribute('data-i18n', 'ui.lang_title');
    head.textContent = t('ui.lang_title') || 'Language';
    pop.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'press-lang-grid';
    LANGS.forEach(function (l) {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'press-lang-opt';
      opt.dataset.langCode = l.code;
      opt.setAttribute('role', 'menuitemradio');
      opt.innerHTML = '<span>' + l.label + '</span><span class="tick">✓</span>';
      opt.addEventListener('click', function () {
        clearGoogleTranslateCookie();
        try { localStorage.setItem(STORAGE_KEY, l.code); } catch (_) {}
        // Update ?lang= cleanly without reloading page
        try {
          const u = new URL(window.location.href);
          u.searchParams.set('lang', l.code);
          window.history.replaceState(null, '', u.toString());
        } catch (_) {}
        applyTranslations(l.code);
        pop.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
      grid.appendChild(opt);
    });
    pop.appendChild(grid);

    const div = document.createElement('div');
    div.className = 'press-lang-divider';
    pop.appendChild(div);

    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'press-more-btn';
    moreBtn.setAttribute('data-i18n', 'ui.more_langs');
    moreBtn.textContent = t('ui.more_langs') || '🌍 More World Languages (130+)';
    pop.appendChild(moreBtn);

    const gtBox = document.createElement('div');
    gtBox.className = 'press-gt-box';
    gtBox.innerHTML = '<div id="pressGoogleTranslateMount"></div>';
    pop.appendChild(gtBox);

    moreBtn.addEventListener('click', function () {
      loadGoogleTranslate(gtBox);
    });

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = pop.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        pop.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        pop.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(pop);

    // Mount cleanly into v2 header (.header-actions) or style.css header (.topnav .lang-pill)
    const actions = document.querySelector('.site-header .header-actions');
    const oldLangPill = document.querySelector('.topnav .lang-pill');
    if (actions) {
      actions.insertBefore(wrap, actions.firstChild);
      // Hide redundant plain EN link in v2 nav so switcher is the clean single language control
      document.querySelectorAll('.site-header .nav-links a').forEach(function (a) {
        const txt = (a.textContent || '').trim();
        if (txt === 'EN' || txt === '中文') a.style.display = 'none';
      });
    } else if (oldLangPill && oldLangPill.parentNode) {
      oldLangPill.parentNode.replaceChild(wrap, oldLangPill);
    } else {
      document.body.insertBefore(wrap, document.body.firstChild);
    }
  }

  window.PRESS_I18N = {
    getLang: function () { return currentLang || pageDefaultLang(); },
    t: t,
    setLang: function (code) {
      const norm = normalizeToSupported(code);
      if (!norm) return;
      try { localStorage.setItem(STORAGE_KEY, norm); } catch (_) {}
      applyTranslations(norm);
    }
  };

  function init() {
    const detected = detectInitialLang();
    currentLang = detected.code;
    mountSwitcher();
    // Always sync button label & RTL; apply dictionary whenever target differs from page native default OR explicit url/saved
    if (detected.code !== pageDefaultLang() || detected.source === 'url' || detected.source === 'saved') {
      applyTranslations(detected.code);
    } else {
      const info = LANGS.find(function (x) { return x.code === currentLang; });
      const btnLabel = document.getElementById('pressLangBtnLabel');
      if (btnLabel && info) btnLabel.textContent = info.short;
      document.querySelectorAll('.press-lang-opt').forEach(function (opt) {
        const active = opt.dataset.langCode === currentLang;
        opt.setAttribute('aria-checked', String(active));
        opt.classList.toggle('is-active', active);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
