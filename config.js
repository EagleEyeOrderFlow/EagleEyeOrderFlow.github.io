/**
 * ============================================================================
 * EAGLEEYE ORDERFLOW — CENTRAL SITE & PAYMENT CONFIGURATION
 * Edit this file to update your USDT TRC-20 wallet, prices, or social links.
 * ============================================================================
 */
window.SITE_CONFIG = {
  brand: {
    name: "EAGLEEYE",
    suffix: "ORDERFLOW",
    tagline: "Institutional GEX, Dark Pool, OrderFlow Lab & CME Intermarket Suite for NinjaTrader 8",
    copyrightYear: "2026",
    supportEmail: "reza.3236@gmail.com",
    telegramUsername: "Rezahla",
    // Leave any social URL empty "" to keep it hidden cleanly until ready
    telegramChannelUrl: "https://t.me/Rezahla",
    discordUrl: "",
    youtubeUrl: "https://www.youtube.com/watch?v=47dXd5nz7nc",
    twitterUrl: "",
    githubUrl: ""
  },

  /**
   * Automatic License Ticket Delivery (100% Free on GitHub Pages)
   * - Direct 1-click Telegram Ticket -> https://t.me/Rezahla (Always active)
   * - Automatic Background Email -> Paste free key from https://web3forms.com below
   * - Optional Cloudflare Worker Webhook -> telegram-ticket-worker.js
   */
  ticketDelivery: {
    web3formsAccessKey: "95887687-f06d-4a51-bfda-d022dd00c31b",
    telegramBotWebhookUrl: ""
  },

  /**
   * ACTIVE NON-CUSTODIAL CRYPTO WALLET (USDT TRC-20)
   */
  cryptoWallets: [
    {
      id: "usdt_trc20",
      symbol: "USDT",
      network: "TRC-20 (TRON)",
      badge: "Official Payment Rail",
      address: "TGR5viwnm9MYiQg7xH6tLDLeXreBHW9kmR",
      qrImage: "assets/images/usdt-trc20-qr.jpg",
      explorerTxPrefix: "https://tronscan.org/#/transaction/",
      feeNote: "Send exact USDT amount via TRON (TRC-20) network only • Fast confirmation (~1 min).",
      rateMultiplier: 1.0
    }
  ],

  /**
   * PRODUCTS & PRICING (USD / USDT)
   */
  products: {
    sniper: {
      id: "sniper",
      name: "CME Intermarket Sniper V5",
      shortName: "CME Sniper V5",
      tag: "ZN Bond Correlation + Triad/Silver SMT + LVN/nPOC Console",
      lifetimePrice: 290,
      quarterlyPrice: 99,
      machines: "1 NinjaTrader 8 Machine ID",
      badge: "Macro Intermarket Edge"
    },
    eagle: {
      id: "eagle",
      name: "GEX Dark Pool Eagle-Eye Pro (v9.4)",
      shortName: "Eagle-Eye Pro v9.4",
      tag: "Live GEX + Dark Pool + London Fix + 8-Point OrderFlow HUD",
      lifetimePrice: 590,
      quarterlyPrice: 179,
      machines: "1 NinjaTrader 8 Machine ID",
      badge: "Most Popular Single Tool"
    },
    lab: {
      id: "lab",
      name: "Institutional OrderFlow Lab",
      shortName: "OrderFlow Lab",
      tag: "28-Pattern Builder + Auto-Discovery + Prop Simulator",
      lifetimePrice: 790,
      quarterlyPrice: 229,
      machines: "1 NinjaTrader 8 Machine ID",
      badge: "Quant Flagship"
    },
    suite: {
      id: "suite",
      name: "Full Institutional Suite (All 3 Tools)",
      shortName: "Full Institutional Suite",
      tag: "Eagle-Eye Pro v9.4 + OrderFlow Lab + CME Sniper V5",
      lifetimePrice: 1190,
      quarterlyPrice: 349,
      originalLifetime: 1670,
      machines: "2 NinjaTrader 8 Machine IDs + Priority Support",
      badge: "BEST VALUE — SAVE $480"
    }
  },

  /**
   * YOUTUBE WALKTHROUGH VIDEOS
   * Paste your 11-character YouTube video ID inside youtubeId once uploaded.
   */
  videos: [
    {
      id: "vid1",
      title: "LIVE Gold (GC) 5-Contract Trade: Put Wall + Dark Pool + 63-Lot Iceberg Sweep",
      duration: "LIVE VIDEO",
      instrument: "01. EAGLE-EYE PRO • LIVE GC 1-Min",
      youtubeId: "47dXd5nz7nc",
      thumbnail: "assets/images/eagle-gc-1m-live-trade.jpg",
      summary: "Live execution off Put Wall #1 Floor (3783.60) & Dark Pool Block #2, confirmed by BUY A+ 4.2R, SWEEP ▲ 21, and 63-lot aggressive buyers smashing through target."
    },
    {
      id: "vid2",
      title: "LIVE S&P 500 (ES) 5-Contract Trade: 480-Lot Icebergs & Short-GEX Exit",
      duration: "LIVE VIDEO",
      instrument: "01. EAGLE-EYE PRO • LIVE ES 1-Min",
      youtubeId: "fRhh_769YHk",
      thumbnail: "assets/images/eagle-es-1m-live-trade.jpg",
      summary: "Live 5-contract long off the institutional buy floor riding ICE ▲ 480 & ICE ▲ 227 hidden buyers, then taking clean profit right as ICE ▼ 226 defended Short-GEX Resistance (7268.25)."
    },
    {
      id: "vid3",
      title: "OrderFlow Lab: 28-Signal Consensus Builder, Auto-Discovery & Prop Simulator",
      duration: "WALKTHROUGH",
      instrument: "02. ORDERFLOW LAB • GC 60/20 Range",
      youtubeId: "",
      thumbnail: "assets/images/of-lab-builder-gc60r.jpg",
      summary: "Full walkthrough of selecting 10+ simultaneous Bid/Ask Order Flow signals on one candle, Purged Walk-Forward, and Prop Firm Trailing DD validation."
    }
  ]
};
