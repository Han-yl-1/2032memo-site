/* 2032 Press · Unified Storefront Enhancements
 * 1. Upgrades all Gumroad product links (2032memo.gumroad.com/l/*) to true in-page Overlay Modal
 * 2. Wires reader email subscription forms ([data-press-subscribe]) to BookPay SQLite backend
 * 3. Wires author publishing application forms ([data-press-author-form]) to BookPay SQLite backend
 */
(function () {
  const API_BASE = 'https://press-2032-api.hanvart8.workers.dev';
  const GUMROAD_PRODUCT_RE = /^https:\/\/2032memo\.gumroad\.com\/l\/[a-zA-Z0-9_-]+/;
  let gumroadScriptRequested = false;

  function ensureGumroadOverlayScript() {
    if (gumroadScriptRequested) return;
    if (document.querySelector('script[src*="gumroad.com/js/gumroad.js"]')) {
      gumroadScriptRequested = true;
      return;
    }
    gumroadScriptRequested = true;
    const s = document.createElement('script');
    s.src = 'https://gumroad.com/js/gumroad.js';
    s.defer = true;
    document.head.appendChild(s);
  }

  function upgradeGumroadAnchor(a) {
    if (!a || a.dataset.pressGumroadUpgraded === '1') return;
    const href = a.getAttribute('href') || '';
    if (!GUMROAD_PRODUCT_RE.test(href)) return;

    // Preserve explicit opt-out if ever needed
    if (a.dataset.noOverlay === 'true') return;

    // IMPORTANT (verified against live 2026 gumroad-bundle.js):
    // Setting wanted=true or data-gumroad-overlay-checkout="true" bypasses the in-page modal
    // and navigates the top window away! Leaving clean /l/<slug> without target="_blank"
    // lets gumroad-bundle.js attach ?overlay=true and open the true in-page iframe modal.
    a.removeAttribute('target');
    a.removeAttribute('data-gumroad-overlay-checkout');
    a.dataset.pressGumroadUpgraded = '1';
    ensureGumroadOverlayScript();
  }

  function scanGumroadLinks(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const anchors = scope.querySelectorAll('a[href*="2032memo.gumroad.com/l/"]');
    anchors.forEach(upgradeGumroadAnchor);
  }

  function observeDynamicLinks() {
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    let scheduled = false;
    const observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      Promise.resolve().then(function () {
        scheduled = false;
        scanGumroadLinks(document);
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href']
    });
  }

  function showFeedback(el, msg, isError) {
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    el.dataset.state = isError ? 'error' : 'ok';
  }

  function getActiveLang(form) {
    if (window.PRESS_I18N && typeof window.PRESS_I18N.getLang === 'function') {
      return window.PRESS_I18N.getLang();
    }
    return (form && form.dataset && form.dataset.lang) || document.documentElement.lang || 'zh-CN';
  }

  function msg(key, fallbackZh, fallbackEn, lang, vars) {
    if (window.PRESS_I18N && typeof window.PRESS_I18N.t === 'function') {
      const val = window.PRESS_I18N.t(key, vars);
      if (val) return val;
    }
    let out = String(lang || '').toLowerCase().startsWith('zh') ? fallbackZh : fallbackEn;
    if (vars) {
      Object.keys(vars).forEach(function (k) { out = out.replace('{' + k + '}', String(vars[k])); });
    }
    return out;
  }

  function wireSubscribeForms() {
    document.querySelectorAll('form[data-press-subscribe]').forEach(function (form) {
      if (form.dataset.pressWired === '1') return;
      form.dataset.pressWired = '1';

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const lang = getActiveLang(form);
        const source = form.dataset.source || window.location.pathname || 'site';
        const emailInput = form.querySelector('input[type="email"]');
        const hpInput = form.querySelector('input[name="website_hp"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        const feedbackEl = form.querySelector('[data-press-feedback]');

        const email = emailInput ? emailInput.value.trim() : '';
        if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          showFeedback(feedbackEl, msg('fb.invalid_email', '请输入有效的电子邮箱地址。', 'Please enter a valid email address.', lang), true);
          return;
        }

        const prevLabel = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = msg('fb.submitting', '提交中…', 'Submitting...', lang);
        }

        try {
          const res = await fetch(API_BASE + '/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: email,
              lang: lang,
              source: source,
              website_hp: hpInput ? hpInput.value : ''
            })
          });
          const data = await res.json().catch(function () { return {}; });
          if (!res.ok || !data.ok) {
            throw new Error(data.message || 'error');
          }
          if (data.is_new === false) {
            showFeedback(
              feedbackEl,
              msg('fb.sub_exists', '该邮箱已在订阅名单中！新书上架、开放试读与总账更新都会第一时间发给您。', 'You are already subscribed! New releases and open Ledger updates will reach your inbox.', lang),
              false
            );
          } else {
            showFeedback(
              feedbackEl,
              msg('fb.sub_ok', '订阅成功！我们绝不发垃圾邮件，仅在新书上架、公开试读与预言追踪更新时通知您。', 'Subscribed! Zero spam—only new releases, free samples, and prediction milestones.', lang),
              false
            );
          }
          form.reset();
        } catch (err) {
          showFeedback(
            feedbackEl,
            msg('fb.sub_err', '暂时无法连接服务器，您也可以直接发邮件至 hello@2032memo.com 加入读者通知名单。', 'Could not reach the server right now. You can also write to hello@2032memo.com.', lang),
            true
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevLabel;
          }
        }
      });
    });
  }

  function wireAuthorForms() {
    document.querySelectorAll('form[data-press-author-form]').forEach(function (form) {
      if (form.dataset.pressWired === '1') return;
      form.dataset.pressWired = '1';

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const lang = getActiveLang(form);
        const source = form.dataset.source || 'publish';
        const submitBtn = form.querySelector('button[type="submit"]');
        const feedbackEl = form.querySelector('[data-press-feedback]');

        const val = function (name) {
          const el = form.querySelector('[name="' + name + '"]');
          return el ? el.value.trim() : '';
        };

        const payload = {
          pen_name: val('pen_name'),
          email: val('email'),
          contact_handle: val('contact_handle'),
          category: val('category'),
          book_title: val('book_title'),
          manuscript_status: val('manuscript_status'),
          payout_pref: val('payout_pref') || 'both',
          pitch: val('pitch'),
          lang: lang,
          source: source,
          website_hp: val('website_hp')
        };

        if (!payload.pen_name || !payload.email || payload.pitch.length < 5) {
          showFeedback(
            feedbackEl,
            msg('fb.author_missing', '请完整填写作者署名、有效邮箱以及至少一句话的作品构想。', 'Please fill in your pen name, valid email, and a short pitch (at least 5 characters).', lang),
            true
          );
          return;
        }

        const prevLabel = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = msg('fb.submitting', '提交中…', 'Submitting...', lang);
        }

        try {
          const res = await fetch(API_BASE + '/api/author-apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(function () { return {}; });
          if (!res.ok || !data.ok) {
            throw new Error(data.message || 'error');
          }
          const code = data.app_code || 'PUB-RECEIVED';
          showFeedback(
            feedbackEl,
            msg('fb.author_ok', '入驻申请已正式受理！您的申请编号：{code}。编辑部将在 48 小时内邮件联系您。', 'Application received! Reference ID: {code}. We will reply within 48 hours.', lang, { code: code }),
            false
          );
          form.reset();
        } catch (err) {
          showFeedback(
            feedbackEl,
            msg('fb.author_err', '暂时无法连接入驻服务器，请稍后重试或直接发邮件至 hello@2032memo.com。', 'Unable to reach the submission server right now. Please write to hello@2032memo.com.', lang),
            true
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevLabel;
          }
        }
      });
    });
  }

  function init() {
    scanGumroadLinks(document);
    observeDynamicLinks();
    wireSubscribeForms();
    wireAuthorForms();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
