/* 2032 Press · Multi-Chain Crypto Checkout & On-Chain Hash Receipt Widget
 * Connects via Cloudflare Edge proxy (https://press-2032-api.hanvart8.workers.dev)
 * Supports Base (USDC), BSC (USDT/USDC), Polygon (USDC/USDT), Arbitrum (USDC/USDT)
 */
(function () {
  const API_BASE = 'https://press-2032-api.hanvart8.workers.dev';
  const FALLBACK_RECIPIENT = '0x5A14eb8948D062D538F4BcE2a83CE91179e5f786';
  const IS_EN = /^\/en(\/|$)/.test(window.location.pathname);

  const FALLBACK_SKUS = {
    'zh-set':  { title_zh: '《2032》全三册完整合集 · 简体中文 ZIP', title_en: 'The Grok Memo Complete 3-Volume Set (ZH)', price_usd: 14.99 },
    'zh-vol1': { title_zh: '《2032》第一册 · 简体中文 EPUB', title_en: 'The Grok Memo Vol. 1 (ZH)', price_usd: 4.99 },
    'zh-vol2': { title_zh: '《2032》第二册 · 简体中文 EPUB', title_en: 'The Grok Memo Vol. 2 (ZH)', price_usd: 7.99 },
    'zh-vol3': { title_zh: '《2032》第三册（人类文明总账）· 简体中文 EPUB', title_en: 'The Grok Memo Vol. 3 (ZH)', price_usd: 7.99 },
    'en-set':  { title_zh: '英文全三册合集 · Complete Set ZIP', title_en: 'The Grok Memo Complete 3-Volume Set (EN ZIP)', price_usd: 14.99 },
    'en-vol1': { title_zh: '英文第一册 · Vol. 1 EPUB', title_en: 'The Grok Memo Vol. 1 (EN EPUB)', price_usd: 5.99 },
    'en-vol2': { title_zh: '英文第二册 · Vol. 2 EPUB', title_en: 'The Grok Memo Vol. 2 (EN EPUB)', price_usd: 7.99 },
    'en-vol3': { title_zh: '英文第三册 · Vol. 3 EPUB', title_en: 'The Grok Memo Vol. 3 · The Ledger (EN EPUB)', price_usd: 7.99 }
  };

  const CHAINS = [
    { id: 'base',     label: 'Base (USDC)',         tokens: 'USDC',        fee: '~$0.01', rec: true },
    { id: 'bsc',      label: 'BSC / BEP20 (USDT)',  tokens: 'USDT / USDC', fee: '~$0.05', rec: false },
    { id: 'polygon',  label: 'Polygon (USDC/USDT)', tokens: 'USDC / USDT', fee: '~$0.01', rec: false },
    { id: 'arbitrum', label: 'Arbitrum (USDC/USDT)',tokens: 'USDC / USDT', fee: '~$0.02', rec: false }
  ];

  const T = IS_EN ? {
    title: 'Pay with Crypto · Instant On-Chain Delivery',
    sub: 'Zero platform fees · Direct to author self-custody wallet · Verifiable SHA-256 hash-chained reader receipt.',
    step1: '1. Select Edition & Network',
    step2: '2. Send Exact Stablecoin Amount',
    step3: '3. Verify On-Chain & Download Instantly',
    skuLabel: 'Edition',
    netLabel: 'Network (EVM Compatible)',
    amountLabel: 'Amount to send',
    addrLabel: 'Author Self-Custody Address (0x...)',
    copyBtn: 'Copy Address',
    copied: 'Copied!',
    warn: 'Send official USDC or USDT on the selected network only. Works with MetaMask, OKX, Trust, Coinbase, or Binance withdrawal.',
    emailLabel: 'Your email (for receipt & backup delivery)',
    emailPh: 'you@example.com',
    txLabel: 'Transaction Hash (TxHash)',
    txPh: '0x... (66-character hash after transfer)',
    submitBtn: 'Verify On-Chain & Unlock Download',
    verifying: 'Checking public blockchain RPC...',
    close: 'Close',
    successTitle: 'Payment Verified On-Chain!',
    badgeLabel: 'Genesis Reader Badge',
    orderLabel: 'Order ID',
    hashLabel: 'SHA-256 Chain Receipt',
    dlBtn: 'Download Your Ebook Now (72h / 5 uses)',
    viewReceipt: 'Public Hash Proof',
    viewTx: 'Blockchain Explorer',
    errEmpty: 'Please enter a valid email and 0x... transaction hash.',
    errNet: 'Unable to reach verification server. Please retry in a moment or write to hello@2032memo.com.'
  } : {
    title: '加密货币扫码直购 · 自动查链即时发书',
    sub: '0% 平台抽成 · 直达作者自托管钱包 · 自动生成防篡改 SHA-256 链式读者凭证。',
    step1: '1. 选择版本与低费链',
    step2: '2. 扫码或复制地址转账稳定币',
    step3: '3. 提交邮箱与交易哈希，3 秒链上验真领书',
    skuLabel: '购买版本',
    netLabel: '选择网络（通用 EVM 地址，兼容 MetaMask / OKX / 币安提币 / Trust）',
    amountLabel: '应付金额',
    addrLabel: '作者自托管收款地址（支持随时核验）',
    copyBtn: '复制地址',
    copied: '已复制！',
    warn: '请务必在所选网络下转入官方 USDC 或 USDT（切勿走 BTC 主网或波场 TRC20）。到账后复制交易哈希粘贴到下方即可秒领正版电子书。',
    emailLabel: '接收邮箱（用于绑定凭证与邮件备份）',
    emailPh: 'your@email.com',
    txLabel: '交易哈希（TxHash）',
    txPh: '粘贴 0x 开头的 66 位交易哈希',
    submitBtn: '链上核验并立即下载电子书',
    verifying: '正在实时查询公链区块确认...',
    close: '关闭',
    successTitle: '链上付款已确认，电子书已解锁！',
    badgeLabel: '创世读者编号',
    orderLabel: '订单编号',
    hashLabel: '防篡改链式收据 SHA-256',
    dlBtn: '立即下载正版电子书（72 小时内可下 5 次）',
    viewReceipt: '查看公开脱敏验真凭证',
    viewTx: '区块浏览器查证',
    errEmpty: '请填写有效邮箱，并粘贴 0x 开头的 66 位交易哈希。',
    errNet: '暂时无法连接核验服务器，请稍后重试或发邮件至 hello@2032memo.com。'
  };

  let state = {
    recipient: FALLBACK_RECIPIENT,
    skus: FALLBACK_SKUS,
    selectedSku: IS_EN ? 'en-set' : 'zh-set',
    selectedChain: 'base',
    verifiedOrders: null
  };

  function injectStyles() {
    if (document.getElementById('cpay-style')) return;
    const st = document.createElement('style');
    st.id = 'cpay-style';
    st.textContent = `
      .cpay-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.58);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px}
      .cpay-backdrop.open{display:flex}
      .cpay-modal{background:#fff;color:#0f172a;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;border-radius:20px;box-shadow:0 24px 64px rgba(15,23,42,.28);border:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
      .cpay-head{padding:20px 24px 14px;border-bottom:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
      .cpay-head h3{margin:0;font-size:18px;font-weight:800;letter-spacing:-.01em;color:#0f172a}
      .cpay-head p{margin:5px 0 0;font-size:12.5px;color:#475569;line-height:1.45}
      .cpay-close{border:1px solid #e2e8f0;background:#f8fafc;color:#334155;border-radius:10px;padding:6px 11px;font-size:13px;font-weight:600;cursor:pointer}
      .cpay-close:hover{background:#e2e8f0}
      .cpay-body{padding:18px 24px 24px;display:flex;flex-direction:column;gap:16px}
      .cpay-sec-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#0b57d0;margin:0 0 8px}
      .cpay-select,.cpay-input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1.5px solid #cbd5e1;font-size:14px;color:#0f172a;background:#fff;outline:none}
      .cpay-select:focus,.cpay-input:focus{border-color:#0b57d0;box-shadow:0 0 0 3px rgba(11,87,208,.12)}
      .cpay-chains{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
      .cpay-chain-btn{text-align:left;padding:9px 11px;border-radius:11px;border:1.5px solid #e2e8f0;background:#f8fafc;cursor:pointer;transition:all .15s}
      .cpay-chain-btn.active{border-color:#0b57d0;background:#eef4ff}
      .cpay-chain-btn b{display:block;font-size:13px;color:#0f172a}
      .cpay-chain-btn span{font-size:11.5px;color:#64748b}
      .cpay-qr-box{display:flex;flex-wrap:wrap;gap:16px;align-items:center;padding:14px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0}
      .cpay-qr-canvas{width:148px;height:148px;background:#fff;padding:8px;border-radius:12px;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0}
      .cpay-qr-info{flex:1;min-width:210px}
      .cpay-price{font-size:24px;font-weight:800;color:#0b57d0;margin:2px 0 8px}
      .cpay-addr{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;word-break:break-all;background:#fff;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:8px;color:#0f172a}
      .cpay-copy{padding:6px 12px;border-radius:8px;border:none;background:#0f172a;color:#fff;font-size:12.5px;font-weight:600;cursor:pointer}
      .cpay-copy:hover{background:#1e293b}
      .cpay-warn{margin:8px 0 0;font-size:11.5px;color:#64748b;line-height:1.45}
      .cpay-field{display:flex;flex-direction:column;gap:5px;margin-bottom:10px}
      .cpay-field label{font-size:12.5px;font-weight:600;color:#334155}
      .cpay-submit{width:100%;padding:12px 16px;border:none;border-radius:12px;background:#0b57d0;color:#fff;font-size:15px;font-weight:700;cursor:pointer;transition:opacity .15s}
      .cpay-submit:disabled{opacity:.6;cursor:wait}
      .cpay-err{display:none;padding:10px 12px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;font-size:13px;line-height:1.45}
      .cpay-err.show{display:block}
      .cpay-ok{display:none;padding:16px;border-radius:14px;background:#f0fdf4;border:1.5px solid #86efac;color:#14532d}
      .cpay-ok.show{display:block}
      .cpay-ok h4{margin:0 0 10px;font-size:16px;color:#166534}
      .cpay-meta{font-size:12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;background:#fff;padding:10px;border-radius:9px;border:1px solid #bbf7d0;word-break:break-all;line-height:1.6;margin-bottom:12px;color:#0f172a}
      .cpay-dl-btn{display:block;text-align:center;padding:12px;border-radius:11px;background:#16a34a;color:#fff!important;text-decoration:none;font-weight:700;font-size:14.5px;margin-bottom:10px}
      .cpay-links{display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px}
      .cpay-links a{color:#15803d;font-weight:600}
      .cpay-ledger-foot{font-size:11.5px;color:#64748b;text-align:center;padding-top:4px;border-top:1px dashed #e2e8f0}
      @media(max-width:520px){.cpay-chains{grid-template-columns:1fr}.cpay-qr-box{justify-content:center}}
    `;
    document.head.appendChild(st);
  }

  function buildModal() {
    if (document.getElementById('cpayBackdrop')) return;
    injectStyles();
    const wrap = document.createElement('div');
    wrap.id = 'cpayBackdrop';
    wrap.className = 'cpay-backdrop';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = `
      <div class="cpay-modal" role="dialog" aria-modal="true" aria-label="${T.title}">
        <div class="cpay-head">
          <div>
            <h3>🪙 ${T.title}</h3>
            <p>${T.sub}</p>
          </div>
          <button type="button" class="cpay-close" id="cpayClose">${T.close}</button>
        </div>
        <div class="cpay-body">
          <div>
            <div class="cpay-sec-title">${T.step1}</div>
            <div class="cpay-field">
              <label for="cpaySku">${T.skuLabel}</label>
              <select id="cpaySku" class="cpay-select"></select>
            </div>
            <div class="cpay-field" style="margin-bottom:0">
              <label>${T.netLabel}</label>
              <div class="cpay-chains" id="cpayChains"></div>
            </div>
          </div>

          <div>
            <div class="cpay-sec-title">${T.step2}</div>
            <div class="cpay-qr-box">
              <div class="cpay-qr-canvas" id="cpayQr"></div>
              <div class="cpay-qr-info">
                <div style="font-size:12px;color:#64748b">${T.amountLabel}</div>
                <div class="cpay-price" id="cpayPrice">$14.99 <span style="font-size:13px;font-weight:600;color:#475569" id="cpayTokenTag">USDC</span></div>
                <div style="font-size:11.5px;color:#64748b;margin-bottom:4px">${T.addrLabel}</div>
                <div class="cpay-addr" id="cpayAddr"></div>
                <button type="button" class="cpay-copy" id="cpayCopy">${T.copyBtn}</button>
              </div>
            </div>
            <p class="cpay-warn">${T.warn}</p>
          </div>

          <form id="cpayForm">
            <div class="cpay-sec-title">${T.step3}</div>
            <div class="cpay-field">
              <label for="cpayEmail">${T.emailLabel}</label>
              <input id="cpayEmail" class="cpay-input" type="email" required placeholder="${T.emailPh}">
            </div>
            <div class="cpay-field">
              <label for="cpayTx">${T.txLabel}</label>
              <input id="cpayTx" class="cpay-input" type="text" required placeholder="${T.txPh}" autocomplete="off" spellcheck="false">
            </div>
            <div class="cpay-err" id="cpayErr"></div>
            <button type="submit" class="cpay-submit" id="cpaySubmit">${T.submitBtn}</button>
          </form>

          <div class="cpay-ok" id="cpayOk">
            <h4>✅ ${T.successTitle}</h4>
            <div class="cpay-meta" id="cpayMeta"></div>
            <a class="cpay-dl-btn" id="cpayDlBtn" href="#" target="_blank" rel="noopener">${T.dlBtn}</a>
            <div class="cpay-links">
              <a id="cpayReceiptLink" href="#" target="_blank" rel="noopener">${T.viewReceipt} ↗</a>
              <a id="cpayExplorerLink" href="#" target="_blank" rel="noopener">${T.viewTx} ↗</a>
            </div>
          </div>

          <div class="cpay-ledger-foot" id="cpayLedgerFoot"></div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    document.getElementById('cpayClose').addEventListener('click', closeModal);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    document.getElementById('cpaySku').addEventListener('change', function (e) {
      state.selectedSku = e.target.value;
      renderDynamic();
    });

    document.getElementById('cpayCopy').addEventListener('click', function () {
      const btn = this;
      navigator.clipboard.writeText(state.recipient).then(function () {
        btn.textContent = T.copied;
        setTimeout(function () { btn.textContent = T.copyBtn; }, 1600);
      });
    });

    document.getElementById('cpayForm').addEventListener('submit', handleVerifySubmit);
  }

  function renderQr(addr) {
    const box = document.getElementById('cpayQr');
    box.innerHTML = '';
    if (typeof window.QRCode === 'function') {
      new window.QRCode(box, {
        text: addr,
        width: 132,
        height: 132,
        colorDark: '#0f172a',
        colorLight: '#ffffff',
        correctLevel: window.QRCode.CorrectLevel ? window.QRCode.CorrectLevel.M : 0
      });
    } else {
      box.innerHTML = '<span style="font-size:11px;color:#64748b;text-align:center">QR Loading...</span>';
    }
  }

  function renderDynamic() {
    const skuSel = document.getElementById('cpaySku');
    const order = IS_EN
      ? ['en-set', 'en-vol1', 'en-vol2', 'en-vol3', 'zh-set', 'zh-vol1', 'zh-vol2', 'zh-vol3']
      : ['zh-set', 'zh-vol1', 'zh-vol2', 'zh-vol3', 'en-set', 'en-vol1', 'en-vol2', 'en-vol3'];
    skuSel.innerHTML = order.filter(k => state.skus[k]).map(k => {
      const s = state.skus[k];
      const title = IS_EN ? s.title_en : s.title_zh;
      return `<option value="${k}" ${k === state.selectedSku ? 'selected' : ''}>${title} — $${Number(s.price_usd).toFixed(2)}</option>`;
    }).join('');

    const chainWrap = document.getElementById('cpayChains');
    chainWrap.innerHTML = CHAINS.map(c => `
      <button type="button" class="cpay-chain-btn ${c.id === state.selectedChain ? 'active' : ''}" data-chain="${c.id}">
        <b>${c.label}${c.rec ? (IS_EN ? ' ★' : ' · 推荐') : ''}</b>
        <span>${c.tokens} · Gas ${c.fee}</span>
      </button>
    `).join('');
    chainWrap.querySelectorAll('[data-chain]').forEach(btn => {
      btn.addEventListener('click', function () {
        state.selectedChain = this.dataset.chain;
        renderDynamic();
      });
    });

    const curSku = state.skus[state.selectedSku] || Object.values(state.skus)[0];
    const curChain = CHAINS.find(c => c.id === state.selectedChain) || CHAINS[0];
    document.getElementById('cpayPrice').innerHTML = `$${Number(curSku.price_usd).toFixed(2)} <span style="font-size:13px;font-weight:600;color:#475569">${curChain.tokens}</span>`;
    document.getElementById('cpayAddr').textContent = state.recipient;
    renderQr(state.recipient);

    const foot = document.getElementById('cpayLedgerFoot');
    if (state.verifiedOrders !== null) {
      foot.textContent = IS_EN
        ? `On-Chain Hash Ledger Active · Verified Orders: ${state.verifiedOrders}`
        : `SHA-256 防篡改链式账本在线 · 已链上核验订单：${state.verifiedOrders} 笔`;
    }
  }

  async function syncRemoteConfig() {
    try {
      const res = await fetch(API_BASE + '/api/config');
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok) {
        if (data.recipient_address) state.recipient = data.recipient_address;
        if (data.skus) state.skus = data.skus;
        if (data.ledger && typeof data.ledger.verified_orders === 'number') {
          state.verifiedOrders = data.ledger.verified_orders;
        }
        renderDynamic();
      }
    } catch (_) {
      // keep fallback config silently
    }
  }

  async function handleVerifySubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('cpayErr');
    const okEl = document.getElementById('cpayOk');
    const btn = document.getElementById('cpaySubmit');
    errEl.classList.remove('show');
    okEl.classList.remove('show');

    const email = document.getElementById('cpayEmail').value.trim();
    const txHash = document.getElementById('cpayTx').value.trim();
    if (!email || !/^0x[0-9a-fA-F]{64}$/.test(txHash)) {
      errEl.textContent = T.errEmpty;
      errEl.classList.add('show');
      return;
    }

    btn.disabled = true;
    btn.textContent = T.verifying;
    try {
      const res = await fetch(API_BASE + '/api/verify-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sku: state.selectedSku,
          chain: state.selectedChain,
          tx_hash: txHash,
          email: email
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        errEl.textContent = (data && data.message) ? data.message : T.errNet;
        errEl.classList.add('show');
        return;
      }
      const r = data.receipt;
      document.getElementById('cpayMeta').innerHTML =
        `<b>${T.badgeLabel}:</b> ${r.reader_badge}<br>` +
        `<b>${T.orderLabel}:</b> ${r.order_id}<br>` +
        `<b>Paid:</b> ${r.amount_usd} ${r.token} (${r.chain.toUpperCase()})<br>` +
        `<b>${T.hashLabel}:</b> ${r.receipt_hash}`;
      document.getElementById('cpayDlBtn').href = data.download_url;
      document.getElementById('cpayReceiptLink').href = data.receipt_url;
      document.getElementById('cpayExplorerLink').href = data.explorer_url;
      okEl.classList.add('show');
      okEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (_) {
      errEl.textContent = T.errNet;
      errEl.classList.add('show');
    } finally {
      btn.disabled = false;
      btn.textContent = T.submitBtn;
    }
  }

  function openModal(sku) {
    buildModal();
    if (sku && state.skus[sku]) state.selectedSku = sku;
    document.getElementById('cpayErr').classList.remove('show');
    document.getElementById('cpayOk').classList.remove('show');
    renderDynamic();
    const wrap = document.getElementById('cpayBackdrop');
    wrap.classList.add('open');
    wrap.setAttribute('aria-hidden', 'false');
    syncRemoteConfig();
  }

  function closeModal() {
    const wrap = document.getElementById('cpayBackdrop');
    if (!wrap) return;
    wrap.classList.remove('open');
    wrap.setAttribute('aria-hidden', 'true');
  }

  window.openCryptoCheckout = openModal;

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-crypto-sku]');
    if (!btn) return;
    e.preventDefault();
    openModal(btn.getAttribute('data-crypto-sku'));
  });
})();
