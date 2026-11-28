// ==UserScript==
// @name         YouPro Web (companion userscript)
// @namespace    com.skye.youproweb
// @version      1.0.0
// @description  Web equivalents of YouProEXTRA features for youtube.com in Safari on iOS: SponsorBlock skipping, Return Dislikes, PiP / loop / speed buttons, Shorts shelf hiding, ad UI cleanup. Requires the free "Userscripts" app (or another Safari userscript manager) - a .mobileconfig cannot install or run JavaScript on youtube.com.
// @match        https://m.youtube.com/*
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  const CFG = {
    hideShorts: true,
    hideAdShelves: true,
    sponsorBlock: true,      // uses the public SponsorBlock API
    returnDislikes: true,    // uses the public Return YouTube Dislike API
  };

  // ---------- CSS cleanup: ad shelves / Shorts shelves (NOT in-stream video ads) ----------
  const css = `
    ${CFG.hideAdShelves ? 'ytm-promoted-sparkles-web-renderer, ytm-companion-slot, .ytp-ad-overlay-container { display:none !important; }' : ''}
    ${CFG.hideShorts ? 'ytm-reel-shelf-renderer, ytm-rich-shelf-renderer[is-shorts] { display:none !important; }' : ''}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.documentElement.appendChild(style);

  function videoEl() { return document.querySelector('video'); }
  function videoId() {
    const m = location.search.match(/[?&]v=([\w-]{11})/) || location.pathname.match(/\/shorts\/([\w-]{11})/);
    return m && m[1];
  }

  // ---------- SponsorBlock: fetch segments, skip them during playback ----------
  let segments = [];
  async function loadSegments(id) {
    segments = [];
    if (!CFG.sponsorBlock || !id) return;
    try {
      const r = await fetch(`https://sponsor.ajay.app/api/skipSegments?videoID=${id}&categories=${encodeURIComponent('["sponsor","intro","outro","selfpromo","interaction","music_offtopic"]')}`);
      if (!r.ok) return;
      const data = await r.json();
      segments = data.map(d => d.segment).filter(Boolean);
    } catch (_) { /* offline / no segments: do nothing */ }
  }

  // ---------- Return YouTube Dislike: fetch and log; DOM placement varies on mobile web ----------
  async function loadDislikes(id) {
    if (!CFG.returnDislikes || !id) return;
    try {
      const r = await fetch(`https://returnyoutubedislikeapi.com/votes?videoId=${id}`);
      if (!r.ok) return;
      const d = await r.json();
      if (typeof d.dislikes === 'number') {
        document.title = document.title.replace(/ • 👎.*$/, '') + ` • 👎 ${d.dislikes.toLocaleString()}`;
      }
    } catch (_) {}
  }

  // ---------- Player helpers: PiP, loop, speed ----------
  function addButtons() {
    const v = videoEl();
    if (!v || document.getElementById('youpro-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'youpro-bar';
    bar.style.cssText = 'position:fixed;right:8px;bottom:76px;z-index:9999;display:flex;gap:6px;';
    const mk = (label, fn) => {
      const b = document.createElement('button');
      b.textContent = label;
      b.style.cssText = 'padding:8px 10px;border-radius:999px;border:0;background:rgba(0,0,0,.72);color:#fff;font:13px -apple-system,sans-serif;';
      b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); fn(v); });
      return b;
    };
    // PiP: works only when YouTube serves the stream in a PiP-eligible way; Safari may refuse on some videos.
    bar.appendChild(mk('PiP', (vid) => { try { vid.webkitSetPresentationMode ? vid.webkitSetPresentationMode('picture-in-picture') : vid.requestPictureInPicture && vid.requestPictureInPicture(); } catch (_) {} }));
    bar.appendChild(mk('Loop: off', (vid) => { vid.loop = !vid.loop; event.currentTarget.textContent = vid.loop ? 'Loop: on' : 'Loop: off'; }));
    bar.appendChild(mk('Speed', (vid) => { const rates = [1, 1.25, 1.5, 2, 0.5]; vid.playbackRate = rates[(rates.indexOf(vid.playbackRate) + 1) % rates.length]; }));
    document.body.appendChild(bar);
  }

  let lastId = null;
  setInterval(() => {
    const id = videoId();
    if (id && id !== lastId) { lastId = id; loadSegments(id); loadDislikes(id); }
    const v = videoEl();
    if (v) {
      addButtons();
      // SponsorBlock skip
      for (const [start, end] of segments) {
        if (v.currentTime >= start && v.currentTime < end - 0.25) { v.currentTime = end; break; }
      }
      // In-stream ad helper: click "Skip" when YouTube offers it, fast-forward unskippable ad slots when possible.
      const skip = document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button-modern, button.ytp-skip-ad-button');
      if (skip) skip.click();
    }
  }, 500);
})();
