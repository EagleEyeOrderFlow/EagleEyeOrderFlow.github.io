/**
 * ============================================================================
 * EAGLEFLOW DESK — INTERACTIVE 3-PRODUCT SUITE, 10-CHART HD GALLERY,
 * NON-CUSTODIAL CRYPTO CHECKOUT & ON-PAGE LICENSE TICKET DELIVERY PORTAL
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  // Master 10-Chart Catalog — Cleanly tagged by software so zero products are mixed
  const GALLERY_SHOTS = [
    // SOFTWARE 01: GEX DARK POOL EAGLE-EYE PRO v9.4 (+ LONDON FIX + LIVE TRADE)
    {
      id: "eagle-gc-live-trade",
      product: "eagle",
      alsoShows: ["sniper"],
      productBadge: "01 • EAGLE-EYE PRO (LIVE 5-CONTRACT GOLD)",
      badgeClass: "green",
      thumbLabel: "LIVE GC 5-Lot",
      src: "assets/images/eagle-gc-1m-live-trade.jpg",
      title: "LIVE Gold (GC 1m) — 5-Contract Put Wall + Dark Pool + 63-Lot Iceberg Sweep",
      shortTitle: "EAGLE-EYE PRO • LIVE GC 1-MIN (▲ BUY A+ 4.2R • 5 CONTRACTS)",
      desc: "Real 5-contract long entry at 3784.9 directly off PUT WALL #1 FLOOR (3783.60) & Dark Pool Block #2 (3784.50) inside Positive Gamma. Confirmed live by BUY A+ 4.2R, SWEEP ▲ 21, and 63-lot aggressive buyer/iceberg absorption — smashing straight past target (3804.1) for multi-thousand-dollar profit.",
      tags: ["LIVE 5 CONTRACTS", "▲ BUY A+ 4.2R", "SWEEP ▲ 21", "63-LOT BUYER"]
    },
    {
      id: "eagle-es-live-trade",
      product: "eagle",
      alsoShows: ["sniper"],
      productBadge: "01 • EAGLE-EYE PRO (LIVE 5-CONTRACT ES)",
      badgeClass: "green",
      thumbLabel: "LIVE ES 5-Lot",
      src: "assets/images/eagle-es-1m-live-trade.jpg",
      title: "LIVE S&P 500 (ES 1m) — 480-Lot & 227-Lot Icebergs + Short-GEX Exit",
      shortTitle: "EAGLE-EYE PRO • LIVE ES 1-MIN (5 CONTRACTS • +10.25 PTS)",
      desc: "Real 5-contract ES long entered off the institutional buy floor (7260.00) riding massive hidden Iceberg buyers (ICE ▲ 480 & ICE ▲ 227). When price repeatedly failed to break SHORT-GEX RESIST #1 (7268.25) and ICE ▼ 226 stepped in, exited cleanly with strong profit.",
      tags: ["LIVE 5 CONTRACTS", "ICE ▲ 480", "ICE ▲ 227", "SHORT-GEX EXIT"]
    },
    {
      id: "eagle-es-fix",
      product: "eagle",
      alsoShows: ["sniper"],
      productBadge: "01 • EAGLE-EYE PRO + LONDON FIX",
      badgeClass: "green",
      thumbLabel: "ES 15m Fix",
      src: "assets/images/eagle-es-15m-londonfix.jpg",
      title: "ES 15m — Gamma Flip Rejection & London Fix Support Breakdown",
      shortTitle: "EAGLE-EYE PRO • ES 15-MIN (LONDON FIX BREAKOUT)",
      desc: "SNIPER SELL 78% fires above SPY 5D RTH POC & Gamma Flip (7393.75). Once price slices through Dark Pool Block #1 and breaks the shaded LDN FIX S floor, ES accelerates into a 300-point institutional flush straight to the SPY Major Put Wall (7170.00).",
      tags: ["ES 15-MIN", "LDN FIX S BREAK", "GAMMA FLIP", "SNIPER SELL 78%"]
    },
    {
      id: "eagle-gc-fix-sell",
      product: "eagle",
      alsoShows: ["sniper"],
      productBadge: "01 • EAGLE-EYE PRO + LONDON FIX",
      badgeClass: "green",
      thumbLabel: "GC 15m Fix",
      src: "assets/images/eagle-gc-15m-londonfix-sell.jpg",
      title: "GC Gold 15m — 2.7R Confirmed Sell & London Fix Floor Collapse",
      shortTitle: "EAGLE-EYE PRO • GC 15-MIN (STRONG SELL + LDN FIX DROP)",
      desc: "COMMAND: STRONG SELL (CONFIRMED) @ 3803.50 (2.7R) rejects Call Wall #1 with SNIPER SELL 76% & golden Trapped Wick ring. Breaking Gamma Flip (3746.40) and slicing below LDN FIX S (3700.40) unleashes a steep ~100-point Gold waterfall selloff.",
      tags: ["GC 15-MIN", "STRONG SELL 2.7R", "LDN FIX S 3700.40", "GAMMA FLIP"]
    },
    {
      id: "eagle-es-ice",
      product: "eagle",
      alsoShows: ["sniper"],
      productBadge: "01 • EAGLE-EYE PRO (0DTE GEX + ICE)",
      badgeClass: "green",
      thumbLabel: "ES 5m ICE",
      src: "assets/images/es-5m-eagle-eye.png",
      title: "ES 5m — 0DTE Put Wall Floor (-$263.8M) + ICE ▲ 100 + Whale Sweep",
      shortTitle: "EAGLE-EYE PRO • ES 5-MIN (PUT WALL FLOOR + ICEBERG)",
      desc: "Negative Gamma regime test of PUT WALL #1 FLOOR (0DTE) at 7221.75 (-$263.8M GEX / SPX 7210) fires SNIPER BUY 80%, immediately backed by live ICE ▲ 100 hidden buyer absorption and SWEEP ▼ 65 tracking toward TP1/TP2 LVN targets.",
      tags: ["ES 5-MIN", "0DTE PUT WALL", "ICE ▲ 100", "SNIPER BUY 80%"]
    },
    {
      id: "eagle-gc-walls",
      product: "eagle",
      alsoShows: ["sniper"],
      productBadge: "01 • EAGLE-EYE PRO (GEX + DARK POOL)",
      badgeClass: "green",
      thumbLabel: "GC 15m Walls",
      src: "assets/images/eagle-gc-15m-walls.png",
      title: "GC Gold 15m — Positive Gamma Pinning + Dark Pool Block #1 Floor",
      shortTitle: "EAGLE-EYE PRO • GC 15-MIN (POSITIVE GAMMA + BUY A+)",
      desc: "Positive Gamma regime (>3750.20) maps exact Call Wall #1 (3811.30), Dark Pool Block #1 + GLD 5D RTH POC (3785.00), and Put Wall Floor (3778.30), generating BUY A+ 1.5R at the floor and SNIPER BUY 74% with LDN FIX R/S precision.",
      tags: ["GC 15-MIN", "POSITIVE GAMMA", "DARK POOL #1", "BUY A+ 1.5R"]
    },
    {
      id: "eagle-6e-5r",
      product: "eagle",
      alsoShows: [],
      productBadge: "01 • EAGLE-EYE PRO (6E DARK POOL)",
      badgeClass: "green",
      thumbLabel: "6E 60m 5.0R",
      src: "assets/images/6e-60m-eagle-eye.png",
      title: "6E Euro FX 60m — Confirmed 5.0R Dark Pool Reversal + London Fix",
      shortTitle: "EAGLE-EYE PRO • 6E 60-MIN (STRONG BUY 5.0R)",
      desc: "COMMAND: STRONG BUY (CONFIRMED) @ 1.09435 with 5.0R structured Entry/SL/TP1/TP2 on Dark Pool Block #2 + 1.4x Volume Rejection + Bullish Micro-BOS, paired with multi-day SNIPER BUY 78%–92% and automated London Fix R/S zones.",
      tags: ["6E 60-MIN", "R:R 5.0R", "DARK POOL #2", "LONDON FIX AUTO"]
    },

    // SOFTWARE 02: INSTITUTIONAL ORDERFLOW LAB (100% PURE STANDALONE CAPTURES)
    {
      id: "lab-builder",
      product: "lab",
      alsoShows: [],
      productBadge: "02 • INSTITUTIONAL ORDERFLOW LAB",
      badgeClass: "cyan",
      thumbLabel: "Builder UI",
      src: "assets/images/of-lab-builder-gc60r.jpg",
      title: "GC 60 Range — Live No-Code 3-Bar Strategy Builder & Zero-Repaint Buy",
      shortTitle: "ORDERFLOW LAB • VISUAL 28-PATTERN STRATEGY BUILDER + GC LIVE",
      desc: "Real C# Strategy Builder inside NT8 showing POC/VA, Delta/Absorption, Imbalances/Prints & Volume/Traps across Bar 1/2/3, Min Match consensus (e.g. 10+ simultaneous signals), Load/Save JSON, Prop Firm tab, and Zero-Repaint ▲ OF BUY catching a +140-pt Gold rally.",
      tags: ["GC 60 RANGE", "28 BID/ASK PATTERNS", "JSON + PROP TAB", "▲ OF BUY"]
    },
    {
      id: "lab-sell-top",
      product: "lab",
      alsoShows: [],
      productBadge: "02 • INSTITUTIONAL ORDERFLOW LAB",
      badgeClass: "cyan",
      thumbLabel: "GC Top Sell",
      src: "assets/images/of-lab-sell-gc20r.png",
      title: "GC 20 Range — Zero-Repaint Live Mode ▼ OF SELL at Exact Peak",
      shortTitle: "ORDERFLOW LAB • GC 20 RANGE (BAR-CLOSE ▼ OF SELL)",
      desc: "Pure Institutional OrderFlow Lab Live Active (Zero Repaint) triggering a single bar-close confirmed ▼ OF SELL right at the Gold high (~4253) ahead of a clean -55-point directional decline.",
      tags: ["GC 20 RANGE", "ZERO REPAINT", "▼ OF SELL", "EXACT PEAK"]
    },
    {
      id: "lab-buy-bottom",
      product: "lab",
      alsoShows: [],
      productBadge: "02 • INSTITUTIONAL ORDERFLOW LAB",
      badgeClass: "cyan",
      thumbLabel: "GC Low Buy",
      src: "assets/images/of-lab-buy-gc20r.png",
      title: "GC 20 Range — Zero-Repaint Live Mode ▲ OF BUY Catching +110-Pt Rally",
      shortTitle: "ORDERFLOW LAB • GC 20 RANGE (BAR-CLOSE ▲ OF BUY)",
      desc: "Auto-discovered Bid/Ask strategy running live on Gold 20 Range fires ▲ OF BUY at the exact institutional turn (~3595), riding a smooth +110-point rally up to 3705 with zero indicator clutter.",
      tags: ["GC 20 RANGE", "ZERO REPAINT", "▲ OF BUY", "+110 PT RALLY"]
    },
    {
      id: "lab-double-buy",
      product: "lab",
      alsoShows: [],
      productBadge: "02 • INSTITUTIONAL ORDERFLOW LAB",
      badgeClass: "cyan",
      thumbLabel: "GC Dual Buy",
      src: "assets/images/of-lab-double-buy-gc20r.png",
      title: "GC 20 Range — Consecutive Institutional Swing Bottom Captures",
      shortTitle: "ORDERFLOW LAB • GC 20 RANGE (MULTI-SWING PRECISION)",
      desc: "Two consecutive zero-repaint ▲ OF BUY live triggers identifying institutional bid absorption at back-to-back Gold lows (~3535 & ~3540) prior to a major breakout expansion to 3660.",
      tags: ["GC 20 RANGE", "DUAL ▲ OF BUY", "REAL TICK FLOW", "CLEAN UI"]
    }
  ];

  // Dedicated 4-Shot Showcase for Software 03 (CME Intermarket Sniper V5)
  const SNIPER_SHOWCASE_SHOTS = [
    {
      thumbLabel: "Live Metals V5",
      src: "assets/images/eagle-gc-1m-live-trade.jpg",
      title: "CME METALS V5 [SI+ ZN+] — Synced Peer Flow Confirmation During Live 5-Lot GC Trade",
      desc: "Look at the top-center console during the live Gold breakout: ZN Bond Yield-Shock (r=+0.34, Z:1.6), PEER FLOW: SYNCED (NO DIV), and Balanced HTF Bias confirming clean long continuation all the way through target."
    },
    {
      thumbLabel: "Silver SMT GC",
      src: "assets/images/eagle-gc-15m-walls.png",
      title: "CME METALS V5 [SI+ ZN+] — Live Silver SMT & Bond Console on Gold",
      desc: "Auto-switches to CME METALS V5 [SI+ ZN+] on Gold, tracking ZN Bond decoupling (r=-0.05), Silver Peer Flow (RS -0.60% | BEAR SMT (SI)), Macro Bull HTF Bias, and 1-click TP/SL, LVN, POOR, nPOC & 1X/2X targets."
    },
    {
      thumbLabel: "Triad SMT ES",
      src: "assets/images/eagle-es-15m-londonfix.jpg",
      title: "CME SNIPER V5 [NQ+ RTY+ ZN+] — Bear Triad SMT Warning Before 300-Pt Drop",
      desc: "Top-center floating console auto-switches to Equity Index mode [NQ+ RTY+ ZN+], flagging PEER FLOW: RS -0.81% | BEAR TRIAD SMT and HTF BIAS: MACRO BEAR [CAPIT ONLY] directly ahead of the massive ES flush."
    },
    {
      thumbLabel: "Flight-Safe ZN",
      src: "assets/images/es-5m-eagle-eye.png",
      title: "CME SNIPER — ZN Bond Flight-Safe (r=-0.78, Z:1.9) + LVN TP1/TP2 Targets",
      desc: "Tracks live Treasury Bond Flight-to-Safety correlation (r=-0.78, Z:1.9), synced peer flow (NO DIV), and projects crisp purple TP1 [LVN] 7297.00 & TP2 [LVN] 7330.00 institutional auction targets directly on price."
    }
  ];

  // State
  let currentBilling = "lifetime";
  let activeProductKey = "suite";
  let activeWalletIndex = 0;
  let activeOrderRef = "";
  let latestTicketText = "";

  // On-Page Portal State
  let portalWalletIndex = 0;
  let portalLatestTicketText = "";
  let portalLatestRef = "";

  // Lightbox State
  let lightboxItems = [];
  let lightboxIndex = 0;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function trackEvent(path, title) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path, title, event: true });
      }
    } catch {}
  }

  function showToast(msg) {
    const t = $("#toastEl");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  async function copyTextWithFeedback(text, btnEl, successMsg) {
    if (!text) return false;
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        copied = document.execCommand("copy");
        ta.remove();
      } catch {
        copied = false;
      }
    }
    if (btnEl) {
      if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent;
      btnEl.textContent = copied ? "Copied ✓" : "Select & Copy";
      if (copied) btnEl.classList.add("copied");
      clearTimeout(btnEl._copyTimer);
      btnEl._copyTimer = setTimeout(() => {
        btnEl.textContent = btnEl.dataset.origLabel;
        btnEl.classList.remove("copied");
      }, 2000);
    }
    showToast(copied ? successMsg : "Select and copy the text manually.");
    return copied;
  }

  function formatUSD(amount) {
    return "$" + Number(amount).toLocaleString("en-US");
  }

  function generateOrderRef() {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `EO-${cfg.brand.copyrightYear}-${rand}`;
  }

  function buildExplorerUrl(wallet, txid) {
    if (!wallet || !wallet.explorerTxPrefix || !txid) return "#";
    return wallet.explorerTxPrefix + encodeURIComponent(txid.trim());
  }

  function renderQRInto(containerEl, wallet) {
    if (!containerEl || !wallet) return;
    containerEl.innerHTML = "";
    if (wallet.qrImage) {
      const img = document.createElement("img");
      img.alt = `${wallet.symbol} (${wallet.network}) Wallet QR Code`;
      img.src = wallet.qrImage;
      img.style.borderRadius = "6px";
      containerEl.appendChild(img);
      return;
    }
    const address = wallet.address;
    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(containerEl, {
          text: address,
          width: 128,
          height: 128,
          colorDark: "#04060a",
          colorLight: "#ffffff",
          correctLevel: window.QRCode.CorrectLevel.M
        });
        return;
      } catch (err) {
        // Fallback below
      }
    }
    const img = document.createElement("img");
    img.alt = "Crypto Wallet QR Code";
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(address)}`;
    containerEl.appendChild(img);
  }

  // Referral / Partner Affiliate Tracking (?ref=PartnerName)
  function captureAffiliateRef() {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get("ref") || params.get("utm_source");
      if (ref && ref.trim()) {
        localStorage.setItem("eo_affiliate_ref", ref.trim().slice(0, 64));
      }
    } catch {}
  }

  function getAffiliateRef() {
    try {
      return localStorage.getItem("eo_affiliate_ref") || "Direct";
    } catch {
      return "Direct";
    }
  }

  // Dispatch ticket automatically to Telegram Bot Worker and/or Web3Forms Email if configured
  async function dispatchTicketBackground(payload) {
    const td = cfg.ticketDelivery || {};
    const sentChannels = [];

    // 1. Optional Cloudflare Worker -> Telegram Bot Push
    if (td.telegramBotWebhookUrl) {
      try {
        const res = await fetch(td.telegramBotWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) sentChannels.push("Telegram Bot");
      } catch (e) {
        console.warn("Telegram webhook error:", e);
      }
    }

    // 2. Optional Free Auto-Email via Web3Forms (99.99% uptime, zero backend)
    if (td.web3formsAccessKey && td.web3formsAccessKey.trim() !== "") {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: td.web3formsAccessKey.trim(),
            subject: `[LICENSE TICKET ${payload.orderRef}] ${payload.product} ($${payload.amountUsd})`,
            from_name: `${cfg.brand.name} ${cfg.brand.suffix} License Desk`,
            Order_Reference: payload.orderRef,
            Product: payload.product,
            Billing: payload.billing,
            Amount: `$${payload.amountUsd} (${payload.network})`,
            Buyer_Name: payload.name || "-",
            Delivery_Email: payload.email,
            Telegram_or_Discord: payload.contact,
            NT8_Machine_ID: payload.machineId,
            TxID: payload.txid,
            Blockchain_Explorer: payload.explorerUrl,
            Referred_By: payload.affiliateRef || "Direct",
            Notes: payload.notes || "-"
          })
        });
        if (res.ok) sentChannels.push("Email Inbox");
      } catch (e) {
        console.warn("Web3Forms dispatch error:", e);
      }
    }

    return sentChannels;
  }

  // 1. Hydrate Brand & Social Links
  function hydrateBrand() {
    $$("[data-brand-name]").forEach((el) => (el.textContent = cfg.brand.name));
    $$("[data-brand-suffix]").forEach((el) => (el.textContent = cfg.brand.suffix));
    const yearEl = $("#yearNow");
    if (yearEl) yearEl.textContent = cfg.brand.copyrightYear;

    const linkMap = {
      discord: cfg.brand.discordUrl,
      youtube: cfg.brand.youtubeUrl,
      twitter: cfg.brand.twitterUrl,
      telegramChannel: cfg.brand.telegramChannelUrl,
      telegramDirect: `https://t.me/${cfg.brand.telegramUsername}`,
      emailDirect: `mailto:${cfg.brand.supportEmail}`,
      github: cfg.brand.githubUrl
    };

    $$("[data-link]").forEach((el) => {
      const key = el.getAttribute("data-link");
      const val = linkMap[key];
      if (val && val.trim() !== "") {
        el.setAttribute("href", val);
        el.style.display = "";
      } else {
        el.style.display = "none";
      }
    });
  }

  // 2. Mobile Nav
  function initMobileNav() {
    const btn = $("#mobileMenuBtn");
    const links = $("#navLinks");
    if (!btn || !links) return;
    btn.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  // 3. Hero Terminal 4-Shot Switcher
  function initHeroChartSwitcher() {
    const heroData = {
      gc_live: {
        src: "assets/images/eagle-gc-1m-live-trade.jpg",
        alt: "Live 5-Contract Gold Futures trade off Put Wall Floor, Dark Pool, SWEEP 21 and 63-Lot Aggressive Buyer",
        label: "LIVE GC 1m (5 Contracts) — Put Wall + Dark Pool + 63-Lot Sweep",
        badges: [
          { cls: "green", txt: "▲ BUY A+ 4.2R" },
          { cls: "gold", txt: "SWEEP ▲ 21" },
          { cls: "cyan", txt: "63-LOT BUYER / ICE" }
        ]
      },
      es_live: {
        src: "assets/images/eagle-es-1m-live-trade.jpg",
        alt: "Live 5-Contract S&P 500 ES trade riding ICE 480 and ICE 227 Icebergs and exiting at Short-GEX Resistance",
        label: "LIVE ES 1m (5 Contracts) — 480-Lot Icebergs + Short-GEX Resistance Exit",
        badges: [
          { cls: "green", txt: "+10.25 PTS (5 LOTS)" },
          { cls: "cyan", txt: "ICE ▲ 480 & 227" },
          { cls: "red", txt: "SHORT-GEX 7268.25" }
        ]
      },
      es_fix: {
        src: "assets/images/eagle-es-15m-londonfix.jpg",
        alt: "Eagle-Eye Pro ES 15m Gamma Flip and London Fix S Breakdown",
        label: "01 EAGLE-EYE PRO • ES 15m — Gamma Flip + London Fix Breakdown",
        badges: [
          { cls: "red", txt: "SNIPER SELL 78%" },
          { cls: "gold", txt: "LDN FIX S BREAK" },
          { cls: "cyan", txt: "DARK POOL BLOCK #1" }
        ]
      },
      lab_builder: {
        src: "assets/images/of-lab-builder-gc60r.jpg",
        alt: "Institutional OrderFlow Lab 28-Pattern Strategy Builder on GC 60 Range",
        label: "02 ORDERFLOW LAB • GC 60 Range — 28-Pattern Builder + Live Buy",
        badges: [
          { cls: "cyan", txt: "10-OF-28 CONSENSUS" },
          { cls: "green", txt: "▲ OF BUY ZERO REPAINT" },
          { cls: "gold", txt: "PROP FIRM TAB" }
        ]
      },
      gc_fix: {
        src: "assets/images/eagle-gc-15m-londonfix-sell.jpg",
        alt: "Eagle-Eye Pro GC 15m Strong Sell 2.7R and London Fix Collapse",
        label: "01 EAGLE-EYE PRO • GC 15m — 2.7R Sell + London Fix Collapse",
        badges: [
          { cls: "red", txt: "STRONG SELL 2.7R" },
          { cls: "gold", txt: "LDN FIX S 3700.40 BREAK" },
          { cls: "cyan", txt: "CME METALS V5" }
        ]
      }
    };

    const img = $("#heroChartImg");
    const cap = $("#heroChartCaption");
    const viewport = $("#heroChartViewport");
    let currentHeroKey = "gc_live";

    $$("[data-hero-chart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-hero-chart");
        const item = heroData[key];
        if (!item) return;
        currentHeroKey = key;

        $$("[data-hero-chart]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        img.src = item.src;
        img.alt = item.alt;
        cap.innerHTML = `
          <span style="color:#e2e8f0;">${item.label}</span>
          <div class="caption-badges">
            ${item.badges.map((b) => `<span class="mini-badge ${b.cls}">${b.txt}</span>`).join("")}
          </div>
        `;
      });
    });

    if (viewport) {
      viewport.addEventListener("click", () => {
        const keys = Object.keys(heroData);
        const list = keys.map((k) => ({ src: heroData[k].src, caption: heroData[k].label }));
        openLightboxList(list, keys.indexOf(currentHeroKey));
      });
    }
  }

  // 4. Suite Product Tabs + Per-Product Multi-Shot Viewers
  function initProductViewer(key, items) {
    const imgEl = $(`#viewer-img-${key}`);
    const titleEl = $(`#viewer-title-${key}`);
    const descEl = $(`#viewer-desc-${key}`);
    const thumbStrip = $(`[data-viewer-thumbs="${key}"]`);
    const zoomWrap = $(`[data-viewer-zoom="${key}"]`);
    if (!imgEl || !thumbStrip || !items.length) return;

    let currentIdx = 0;

    function selectShot(idx) {
      currentIdx = idx;
      const s = items[idx];
      imgEl.src = s.src;
      imgEl.alt = s.title;
      titleEl.textContent = s.shortTitle || s.title;
      descEl.textContent = s.desc;
      thumbStrip.querySelectorAll(".p-thumb").forEach((t, i) => {
        t.classList.toggle("active", i === idx);
      });
    }

    thumbStrip.innerHTML = items
      .map(
        (s, idx) => `
      <button type="button" class="p-thumb ${idx === 0 ? "active" : ""}" data-idx="${idx}">
        <img src="${s.src}" alt="${s.thumbLabel}" loading="lazy" />
        <span>${s.thumbLabel}</span>
      </button>`
      )
      .join("");

    thumbStrip.querySelectorAll(".p-thumb").forEach((btn) => {
      btn.addEventListener("click", () => selectShot(Number(btn.getAttribute("data-idx"))));
    });

    if (zoomWrap) {
      zoomWrap.addEventListener("click", () => {
        const list = items.map((s) => ({ src: s.src, caption: `${s.shortTitle || s.title} — ${s.desc}` }));
        openLightboxList(list, currentIdx);
      });
    }

    selectShot(0);
  }

  function initSuiteTabs() {
    $$("[data-suite-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-suite-tab");
        $$("[data-suite-tab]").forEach((b) => b.classList.remove("active"));
        $$(".suite-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        const panel = $(`#panel-${target}`);
        if (panel) panel.classList.add("active");
      });
    });

    initProductViewer(
      "eagle",
      GALLERY_SHOTS.filter((s) => s.product === "eagle")
    );
    initProductViewer(
      "lab",
      GALLERY_SHOTS.filter((s) => s.product === "lab")
    );
    initProductViewer("sniper", SNIPER_SHOWCASE_SHOTS);
  }

  // 5. Full Filterable 10-Chart HD Gallery
  function initFullGallery() {
    const grid = $("#fullGalleryGrid");
    if (!grid) return;

    function renderGallery(filter) {
      let visibleShots;
      if (filter === "all") {
        visibleShots = GALLERY_SHOTS;
      } else if (filter === "sniper") {
        visibleShots = SNIPER_SHOWCASE_SHOTS.map((s, i) => ({
          id: `sniper-shot-${i}`,
          product: "sniper",
          productBadge: "03 • CME INTERMARKET SNIPER V5",
          badgeClass: "gold",
          src: s.src,
          title: s.title,
          desc: s.desc,
          tags: ["CME SNIPER V5", "ZN BOND", "SMT DIVERGENCE"]
        }));
      } else {
        visibleShots = GALLERY_SHOTS.filter((s) => s.product === filter);
      }

      grid.innerHTML = visibleShots
        .map(
          (s, idx) => `
        <article class="shot-card product-${s.product}">
          <div class="shot-img-wrap" data-gal-idx="${idx}">
            <img src="${s.src}" alt="${s.title}" loading="lazy" />
            <span class="zoom-hint">Zoom Full HD</span>
          </div>
          <div class="shot-body" style="padding:18px 20px;">
            <div class="shot-product-label ${
              s.product === "eagle"
                ? "text-emerald"
                : s.product === "lab"
                ? "text-cyan"
                : "text-gold"
            }">${s.productBadge}</div>
            <h3 style="font-size:16.5px; line-height:1.3;">${s.title}</h3>
            <p style="font-size:13px; color:var(--text-secondary); line-height:1.58;">${s.desc}</p>
            <div class="caption-badges" style="margin-top:auto; padding-top:6px;">
              ${s.tags
                .map((t) => `<span class="mini-badge ${s.badgeClass}">${t}</span>`)
                .join("")}
            </div>
          </div>
        </article>`
        )
        .join("");

      grid.querySelectorAll("[data-gal-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.getAttribute("data-gal-idx"));
          const list = visibleShots.map((s) => ({
            src: s.src,
            caption: `[${s.productBadge}] ${s.title}`
          }));
          openLightboxList(list, idx);
        });
      });
    }

    $$(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderGallery(pill.getAttribute("data-filter"));
      });
    });

    renderGallery("all");
  }

  // 6. Upgraded Lightbox with Prev/Next & Keyboard Navigation
  function renderLightboxCurrent() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    $("#lightboxImg").src = item.src;
    $("#lightboxCaption").textContent = `${lightboxIndex + 1} / ${lightboxItems.length} — ${item.caption}`;
    const showNav = lightboxItems.length > 1 ? "grid" : "none";
    $("#lightboxPrevBtn").style.display = showNav;
    $("#lightboxNextBtn").style.display = showNav;
  }

  function openLightboxList(items, startIndex) {
    lightboxItems = items;
    lightboxIndex = Math.max(0, startIndex || 0);
    renderLightboxCurrent();
    const overlay = $("#lightboxOverlay");
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const overlay = $("#lightboxOverlay");
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  }

  function initLightbox() {
    const overlay = $("#lightboxOverlay");
    const closeBtn = $("#lightboxCloseBtn");
    const prevBtn = $("#lightboxPrevBtn");
    const nextBtn = $("#lightboxNextBtn");
    if (!overlay) return;

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeLightbox();
    });
    closeBtn?.addEventListener("click", closeLightbox);
    prevBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightboxCurrent();
    });
    nextBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      renderLightboxCurrent();
    });
  }

  // 7. Video Walkthrough Cards
  function initVideos() {
    const grid = $("#videoGrid");
    const modal = $("#videoModal");
    const modalTitle = $("#videoModalTitle");
    const modalBody = $("#videoModalBody");
    const closeBtn = $("#closeVideoModal");
    if (!grid || !cfg.videos) return;

    grid.innerHTML = cfg.videos
      .map(
        (v, idx) => `
      <article class="video-card">
        <div class="video-thumb" data-video-idx="${idx}">
          <img src="${v.thumbnail}" alt="${v.title}" loading="lazy" />
          <span class="play-circle" aria-label="Play Video">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </span>
          <span class="video-duration">${v.duration}</span>
        </div>
        <div class="video-info">
          <div class="video-inst">${v.instrument}</div>
          <h4>${v.title}</h4>
          <p>${v.summary}</p>
        </div>
      </article>`
      )
      .join("");

    function openVideoModal(vid) {
      if (!vid) return;
      modalTitle.textContent = vid.title;
      if (vid.youtubeId) {
        modalBody.innerHTML = `
          <div class="video-embed-wrap">
            <iframe src="https://www.youtube.com/embed/${vid.youtubeId}?autoplay=1&rel=0"
              title="${vid.title}"
              allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
          </div>`;
      } else {
        modalBody.innerHTML = `
          <div style="padding:40px 28px; text-align:center; background:#070b12;">
            <div class="mono text-emerald" style="font-size:12px; margin-bottom:10px;">HD LIVE RECORDING CHANNEL</div>
            <h4 style="font-size:20px; margin-bottom:10px;">${vid.title}</h4>
            <p style="color:var(--text-secondary); max-width:520px; margin:0 auto 22px; font-size:14px;">
              ${vid.summary}
            </p>
            <a href="${cfg.brand.youtubeUrl || `https://t.me/${cfg.brand.telegramUsername}`}" target="_blank" rel="noopener" class="btn btn-primary">
              ${cfg.brand.youtubeUrl ? "Watch Uncut Walkthroughs on YouTube" : "Request Video & Details on Telegram"}
            </a>
          </div>`;
      }
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeVideoModal() {
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      modalBody.innerHTML = "";
    }

    grid.querySelectorAll("[data-video-idx]").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        openVideoModal(cfg.videos[Number(thumb.getAttribute("data-video-idx"))]);
      });
    });

    $("#heroWatchLiveBtn")?.addEventListener("click", () => {
      openVideoModal(cfg.videos[0]);
    });

    closeBtn?.addEventListener("click", closeVideoModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeVideoModal();
    });
  }

  // 8. Pricing Toggle
  function renderPrices() {
    const isLife = currentBilling === "lifetime";
    Object.keys(cfg.products).forEach((key) => {
      const p = cfg.products[key];
      const formatted = formatUSD(isLife ? p.lifetimePrice : p.quarterlyPrice);
      $$(`[data-price-el="${key}"]`).forEach((el) => {
        el.textContent = formatted;
      });
    });

    $$("[data-cycle-el]").forEach((el) => {
      el.textContent = isLife
        ? "One-time payment • Lifetime updates"
        : "Billed every 3 months • Cancel anytime";
    });

    const singleSum = isLife
      ? cfg.products.suite.originalLifetime
      : cfg.products.sniper.quarterlyPrice +
        cfg.products.eagle.quarterlyPrice +
        cfg.products.lab.quarterlyPrice;
    const suitePrice = isLife
      ? cfg.products.suite.lifetimePrice
      : cfg.products.suite.quarterlyPrice;
    const savings = Math.max(0, singleSum - suitePrice);

    const strike = $("#suiteStrike");
    if (strike) {
      strike.style.display = "inline";
      strike.textContent = formatUSD(singleSum);
    }

    const ribbon = $("#suiteRibbon");
    if (ribbon) {
      ribbon.textContent = `ALL 3 TOOLS — SAVE ${formatUSD(savings)}`;
    }
  }

  function initPricingToggle() {
    renderPrices();
    $$("[data-billing]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBilling = btn.getAttribute("data-billing");
        $$("[data-billing]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPrices();
        const portalBill = $("#portalBillingSelect");
        if (portalBill) {
          portalBill.value = currentBilling;
          updatePortalWalletView();
        }
      });
    });
  }

  // 9. FAQ Accordion
  function initFaq() {
    $$(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      const a = item.querySelector(".faq-a");
      const initiallyOpen = item.classList.contains("open");
      q.setAttribute("aria-expanded", initiallyOpen ? "true" : "false");
      if (initiallyOpen) {
        a.style.maxHeight = a.scrollHeight + "px";
      }
      q.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        $$(".faq-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
          other.querySelector(".faq-a").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          q.setAttribute("aria-expanded", "true");
          a.style.maxHeight = a.scrollHeight + "px";
        }
      });
    });
  }

  // 10. Dedicated On-Page USDT Payment & License Delivery Ticket Portal (#claim-license)
  function updatePortalWalletView() {
    const prodKey = $("#portalProductSelect")?.value || "suite";
    const billing = $("#portalBillingSelect")?.value || "lifetime";
    const prod = cfg.products[prodKey] || cfg.products.suite;
    const wallet = cfg.cryptoWallets[portalWalletIndex] || cfg.cryptoWallets[0];
    const price = billing === "lifetime" ? prod.lifetimePrice : prod.quarterlyPrice;

    $("#portalMachinesInfo").textContent = prod.machines;
    $("#portalAmountDisplay").textContent = wallet.rateMultiplier
      ? `${price.toLocaleString("en-US")} ${wallet.symbol}`
      : `$${price.toLocaleString("en-US")} in ${wallet.symbol}`;
    $("#portalNetTitle").textContent = `${wallet.symbol} • ${wallet.network}`;
    $("#portalNetBadge").textContent = wallet.badge;
    $("#portalWalletAddress").textContent = wallet.address;
    $("#portalFeeNote").textContent = wallet.feeNote;

    renderQRInto($("#portalQrContainer"), wallet);

    $$("#portalNetworkSelector .net-btn").forEach((b, i) => {
      b.classList.toggle("active", i === portalWalletIndex);
    });
  }

  function initOnPageTicketPortal() {
    const netContainer = $("#portalNetworkSelector");
    const prodSelect = $("#portalProductSelect");
    const billSelect = $("#portalBillingSelect");
    const copyBtn = $("#portalCopyWalletBtn");
    const form = $("#portalTicketForm");
    if (!netContainer || !form) return;

    netContainer.innerHTML = cfg.cryptoWallets
      .map(
        (w, idx) => `
      <button type="button" class="net-btn ${idx === 0 ? "active" : ""}" data-pnet-idx="${idx}">
        <strong>${w.symbol}</strong>
        <span>${w.network}</span>
      </button>`
      )
      .join("");

    netContainer.querySelectorAll(".net-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        portalWalletIndex = Number(btn.getAttribute("data-pnet-idx"));
        updatePortalWalletView();
      });
    });

    prodSelect?.addEventListener("change", updatePortalWalletView);
    billSelect?.addEventListener("change", updatePortalWalletView);

    copyBtn?.addEventListener("click", async () => {
      const addr = cfg.cryptoWallets[portalWalletIndex].address;
      const ok = await copyTextWithFeedback(addr, copyBtn, "USDT (TRC-20) wallet address copied!");
      if (ok) trackEvent("click/copy-usdt-wallet", "Copied USDT TRC-20 Address");
    });

    updatePortalWalletView();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = $("#portalSubmitBtn");
      const prodKey = prodSelect.value;
      const billing = billSelect.value;
      const prod = cfg.products[prodKey] || cfg.products.suite;
      const wallet = cfg.cryptoWallets[portalWalletIndex];
      const price = billing === "lifetime" ? prod.lifetimePrice : prod.quarterlyPrice;

      const name = $("#ptName").value.trim();
      const email = $("#ptEmail").value.trim();
      const contact = $("#ptContact").value.trim();
      const machineId = $("#ptMachineId").value.trim();
      const txid = $("#ptTxid").value.trim();
      const notes = $("#ptNotes").value.trim();

      portalLatestRef = generateOrderRef();
      const explorerUrl = buildExplorerUrl(wallet, txid);

      const affiliateRef = getAffiliateRef();
      portalLatestTicketText = [
        `=== ${cfg.brand.name} ${cfg.brand.suffix} LICENSE TICKET ===`,
        `Ticket Ref: ${portalLatestRef}`,
        `Software: ${prod.name}`,
        `License Plan: ${billing === "lifetime" ? "Lifetime License" : "Quarterly Access (3 Months)"}`,
        `Amount Paid: $${price} (${wallet.symbol} • ${wallet.network})`,
        `Trader Name: ${name}`,
        `Delivery Email: ${email}`,
        `Telegram/Discord: ${contact}`,
        `NT8 Machine ID: ${machineId}`,
        `TxID: ${txid}`,
        `Verify On-Chain: ${explorerUrl}`,
        affiliateRef !== "Direct" ? `Referred By: ${affiliateRef}` : null,
        notes ? `Notes: ${notes}` : null
      ]
        .filter(Boolean)
        .join("\n");

      submitBtn.disabled = true;
      submitBtn.textContent = "Generating License Ticket...";

      const autoSent = await dispatchTicketBackground({
        orderRef: portalLatestRef,
        product: prod.name,
        billing,
        amountUsd: price,
        network: `${wallet.symbol} (${wallet.network})`,
        name,
        email,
        contact,
        machineId,
        txid,
        explorerUrl,
        affiliateRef,
        notes
      });

      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Payment Ticket & Request License Delivery";

      $("#ptRefDisplay").textContent = `TICKET #${portalLatestRef}`;
      $("#ptReceiptPreview").textContent = portalLatestTicketText;
      $("#ptTelegramBtn").href = `https://t.me/${cfg.brand.telegramUsername}?text=${encodeURIComponent(
        portalLatestTicketText
      )}`;
      $("#ptEmailBtn").href = `mailto:${cfg.brand.supportEmail}?subject=${encodeURIComponent(
        `License Ticket ${portalLatestRef} - ${prod.shortName}`
      )}&body=${encodeURIComponent(portalLatestTicketText)}`;
      $("#ptExplorerBtn").href = explorerUrl;

      if (autoSent.length > 0) {
        $("#ptDeliveryStatusMsg").innerHTML =
          `Your ticket was automatically dispatched to <strong>${autoSent.join(" & ")}</strong>! You can also click below to ping our Telegram licensing desk immediately for fastest delivery:`;
      } else {
        $("#ptDeliveryStatusMsg").innerHTML =
          `Click <strong>Send Ticket on Telegram</strong> below (1 click, pre-filled) so our licensing desk verifies your TxID on-chain and sends your NinjaTrader 8 files right away:`;
      }

      const card = $("#portalReceiptCard");
      card.classList.add("show");
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      trackEvent("event/submit-license-ticket", `Ticket Submitted (${prod.shortName})`);
      showToast(`Ticket ${portalLatestRef} generated!`);
    });

    const ptCopyBtn = $("#ptCopyBtn");
    ptCopyBtn?.addEventListener("click", () => {
      copyTextWithFeedback(portalLatestTicketText, ptCopyBtn, "License ticket copied!");
    });

    $("#ptDownloadBtn")?.addEventListener("click", () => {
      if (!portalLatestTicketText) return;
      const blob = new Blob([portalLatestTicketText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `License-Ticket-${portalLatestRef}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Receipt downloaded!");
    });
  }

  // 11. Modal Non-Custodial Crypto Checkout (Synced with Pricing Cards)
  function renderWalletView() {
    const wallet = cfg.cryptoWallets[activeWalletIndex];
    const prod = cfg.products[activeProductKey];
    const price = currentBilling === "lifetime" ? prod.lifetimePrice : prod.quarterlyPrice;

    $("#selectedNetTitle").textContent = `${wallet.symbol} • ${wallet.network}`;
    $("#selectedNetBadge").textContent = wallet.badge;
    $("#walletAddressText").textContent = wallet.address;
    $("#walletFeeNote").textContent = wallet.feeNote;

    $("#coAmountDisplay").textContent = wallet.rateMultiplier
      ? `${price.toLocaleString("en-US")} ${wallet.symbol}`
      : `$${price.toLocaleString("en-US")} in ${wallet.symbol}`;

    renderQRInto($("#qrContainer"), wallet);

    $$("#networkSelector .net-btn").forEach((b, i) => {
      b.classList.toggle("active", i === activeWalletIndex);
    });
  }

  function openCheckout(productKey) {
    activeProductKey = cfg.products[productKey] ? productKey : "suite";
    const prod = cfg.products[activeProductKey];
    activeOrderRef = generateOrderRef();

    $("#coProductName").textContent = prod.name;
    $("#coCycleLabel").textContent =
      currentBilling === "lifetime" ? "Lifetime License (One-Time)" : "Quarterly Access (3 Months)";
    $("#coMachinesLabel").textContent = prod.machines;
    $("#coOrderRef").textContent = `REF: ${activeOrderRef}`;

    $("#orderConfirmedBox").classList.remove("show");
    $("#orderVerifyForm").reset();

    const netContainer = $("#networkSelector");
    netContainer.innerHTML = cfg.cryptoWallets
      .map(
        (w, idx) => `
      <button type="button" class="net-btn ${idx === activeWalletIndex ? "active" : ""}" data-net-idx="${idx}">
        <strong>${w.symbol}</strong>
        <span>${w.network}</span>
      </button>`
      )
      .join("");

    netContainer.querySelectorAll(".net-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWalletIndex = Number(btn.getAttribute("data-net-idx"));
        renderWalletView();
      });
    });

    renderWalletView();

    const modal = $("#checkoutModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    trackEvent(`click/open-checkout-${activeProductKey}`, `Opened Checkout (${prod.shortName})`);
  }

  function initCheckout() {
    const modal = $("#checkoutModal");
    const closeBtn = $("#closeCheckoutBtn");
    const copyAddrBtn = $("#copyAddressBtn");
    const form = $("#orderVerifyForm");
    const copyTicketBtn = $("#copyTicketBtn");

    $$("[data-open-checkout]").forEach((btn) => {
      btn.addEventListener("click", () => openCheckout(btn.getAttribute("data-open-checkout")));
    });

    closeBtn?.addEventListener("click", () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }
    });

    copyAddrBtn?.addEventListener("click", async () => {
      const addr = cfg.cryptoWallets[activeWalletIndex].address;
      const ok = await copyTextWithFeedback(addr, copyAddrBtn, "USDT (TRC-20) wallet address copied!");
      if (ok) trackEvent("click/copy-usdt-wallet", "Copied USDT TRC-20 Address (Modal)");
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const prod = cfg.products[activeProductKey];
      const wallet = cfg.cryptoWallets[activeWalletIndex];
      const price = currentBilling === "lifetime" ? prod.lifetimePrice : prod.quarterlyPrice;

      const email = $("#buyerEmail").value.trim();
      const contact = $("#buyerContact").value.trim();
      const machineId = $("#buyerMachineId").value.trim();
      const txid = $("#buyerTxid").value.trim();
      const explorerUrl = buildExplorerUrl(wallet, txid);

      const affiliateRef = getAffiliateRef();
      latestTicketText = [
        `=== ${cfg.brand.name} ${cfg.brand.suffix} LICENSE ORDER ===`,
        `Order Ref: ${activeOrderRef}`,
        `Product: ${prod.name}`,
        `Plan: ${currentBilling === "lifetime" ? "Lifetime License" : "Quarterly Access"}`,
        `Amount: $${price} (${wallet.symbol} - ${wallet.network})`,
        `Email: ${email}`,
        `Telegram/Discord: ${contact}`,
        `NT8 Machine ID: ${machineId}`,
        `TxID: ${txid}`,
        `Verify On-Chain: ${explorerUrl}`,
        affiliateRef !== "Direct" ? `Referred By: ${affiliateRef}` : null
      ]
        .filter(Boolean)
        .join("\n");

      await dispatchTicketBackground({
        orderRef: activeOrderRef,
        product: prod.name,
        billing: currentBilling,
        amountUsd: price,
        network: `${wallet.symbol} (${wallet.network})`,
        email,
        contact,
        machineId,
        txid,
        explorerUrl,
        affiliateRef
      });

      $("#sendTelegramTicketBtn").href = `https://t.me/${cfg.brand.telegramUsername}?text=${encodeURIComponent(latestTicketText)}`;
      $("#sendEmailTicketBtn").href = `mailto:${cfg.brand.supportEmail}?subject=${encodeURIComponent(
        `License Order ${activeOrderRef} - ${prod.shortName}`
      )}&body=${encodeURIComponent(latestTicketText)}`;
      $("#orderConfirmedBox").classList.add("show");
      $("#orderConfirmedBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast("Verification ticket ready!");
    });

    copyTicketBtn?.addEventListener("click", () => {
      copyTextWithFeedback(latestTicketText, copyTicketBtn, "Order ticket copied!");
    });
  }

  // Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    const lbOpen = $("#lightboxOverlay")?.classList.contains("open");
    if (e.key === "Escape") {
      const coModal = $("#checkoutModal");
      if (coModal?.classList.contains("open")) {
        coModal.classList.remove("open");
        coModal.setAttribute("aria-hidden", "true");
      }
      closeLightbox();
      const vModal = $("#videoModal");
      if (vModal?.classList.contains("open")) {
        vModal.classList.remove("open");
        vModal.setAttribute("aria-hidden", "true");
        const vBody = $("#videoModalBody");
        if (vBody) vBody.innerHTML = "";
      }
    } else if (lbOpen && e.key === "ArrowLeft" && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightboxCurrent();
    } else if (lbOpen && e.key === "ArrowRight" && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      renderLightboxCurrent();
    }
  });

  // Interactive 12-Month Recurring Tool Stack Calculator (works on index.html & compare.html)
  function initStackCalculator() {
    const list = $("#stackCalcList");
    const totalEl = $("#calcAnnualTotal");
    const saveEl = $("#calcSavingsNote");
    if (!list || !totalEl) return;

    function recalc() {
      let monthly = 0;
      list.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        const item = cb.closest(".calc-item");
        if (item) item.classList.toggle("checked", cb.checked);
        if (cb.checked) monthly += Number(cb.getAttribute("data-monthly") || 0);
      });
      const annual = monthly * 12;
      const suiteCost = (cfg.products.suite && cfg.products.suite.lifetimePrice) || 1190;
      const diff = annual - suiteCost;

      totalEl.textContent = `$${annual.toLocaleString("en-US")}/yr`;
      if (saveEl) {
        if (diff > 0) {
          saveEl.textContent = `Estimated Year-1 Difference: Save ~$${diff.toLocaleString("en-US")}`;
          saveEl.className = "mono text-emerald";
        } else if (annual === 0) {
          saveEl.textContent = "Select any monthly tools above to compare 12-month cost.";
          saveEl.className = "mono text-muted";
        } else {
          saveEl.textContent = `Break-even within ~${Math.ceil(suiteCost / Math.max(monthly, 1))} months vs. recurring fees.`;
          saveEl.className = "mono text-cyan";
        }
      }
    }

    list.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", recalc);
    });
    recalc();
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    captureAffiliateRef();
    hydrateBrand();
    initMobileNav();
    initStackCalculator();
    initHeroChartSwitcher();
    initSuiteTabs();
    initFullGallery();
    initLightbox();
    initVideos();
    initPricingToggle();
    initOnPageTicketPortal();
    initFaq();
    initCheckout();
  });
})();
