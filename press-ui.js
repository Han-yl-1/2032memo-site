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

  function wireSubscribeForms() {
    document.querySelectorAll('form[data-press-subscribe]').forEach(function (form) {
      if (form.dataset.pressWired === '1') return;
      form.dataset.pressWired = '1';

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const lang = (form.dataset.lang || (document.documentElement.lang || 'zh')).toLowerCase().startsWith('en') ? 'en' : 'zh';
        const isEn = lang === 'en';
        const source = form.dataset.source || window.location.pathname || 'site';
        const emailInput = form.querySelector('input[type="email"]');
        const hpInput = form.querySelector('input[name="website_hp"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        const feedbackEl = form.querySelector('[data-press-feedback]');

        const email = emailInput ? emailInput.value.trim() : '';
        if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          showFeedback(feedbackEl, isEn ? 'Please enter a valid email address.' : '请输入有效的电子邮箱地址。', true);
          return;
        }

        const prevLabel = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = isEn ? 'Subscribing...' : '提交中…';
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
            throw new Error(data.message || (isEn ? 'Subscription failed. Please retry.' : '提交失败，请稍后重试。'));
          }
          if (data.is_new === false) {
            showFeedback(
              feedbackEl,
              isEn
                ? 'You are already subscribed! New releases and open Ledger updates will reach your inbox.'
                : '该邮箱已在订阅名单中！新书上架、开放试读与总账更新都会第一时间发给您。',
              false
            );
          } else {
            showFeedback(
              feedbackEl,
              isEn
                ? 'Subscribed! We will only email you for new books, open Ledger releases, and prediction milestones.'
                : '订阅成功！我们绝不发垃圾邮件，仅在新书上架、公开试读与预言追踪更新时通知您。',
              false
            );
          }
          form.reset();
        } catch (err) {
          showFeedback(
            feedbackEl,
            isEn
              ? 'Could not reach the server right now. You can also write to hello@2032memo.com to join the reader list.'
              : '网络暂时连接不上服务器，您也可以直接发邮件至 hello@2032memo.com 加入读者通知名单。',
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
        const lang = (form.dataset.lang || (document.documentElement.lang || 'zh')).toLowerCase().startsWith('en') ? 'en' : 'zh';
        const isEn = lang === 'en';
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
            isEn
              ? 'Please fill in your pen name, valid email, and a short pitch (at least 5 characters).'
              : '请完整填写作者署名、有效邮箱以及至少一句话的作品构想。',
            true
          );
          return;
        }

        const prevLabel = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = isEn ? 'Submitting...' : '正在提交…';
        }

        try {
          const res = await fetch(API_BASE + '/api/author-apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(function () { return {}; });
          if (!res.ok || !data.ok) {
            throw new Error(data.message || (isEn ? 'Submission failed. Please retry.' : '提交失败，请检查表单后重试。'));
          }
          const code = data.app_code || 'PUB-RECEIVED';
          showFeedback(
            feedbackEl,
            isEn
              ? 'Application received! Reference ID: ' + code + '. We will review your pitch and reply within 48 hours to set up layout & direct sales.'
              : '入驻申请已正式受理！您的申请编号：' + code + '。编辑部将在 48 小时内邮件联系您沟通排版、上架与分账事宜。',
            false
          );
          form.reset();
        } catch (err) {
          showFeedback(
            feedbackEl,
            isEn
              ? 'Unable to reach the submission server right now. Please send your pitch directly to hello@2032memo.com.'
              : '暂时无法连接入驻服务器，请稍后重试或直接将书稿构想发送至 hello@2032memo.com。',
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
