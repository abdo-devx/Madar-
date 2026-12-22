'use strict';
// Themed option sheet for every <select>, instead of the phone's native picker.
(() => {
  const css = document.createElement('style');
  css.textContent = `
  .pick{margin:auto;width:min(360px,calc(100vw - 24px));max-height:70vh;padding:10px;border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--text);box-shadow:0 20px 50px #0004;font-family:inherit;animation:pick-in .22s ease-out}
  .pick h2{padding:6px 12px 10px}
  .pick button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:48px;padding:8px 14px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}
  .pick button:hover{background:var(--soft)}
  .pick button[aria-selected=true]{background:var(--soft);color:var(--primary);font-weight:600}
  .pick button[aria-selected=true]::after{content:'✓';font-weight:700}
  @media(max-width:760px){.pick{margin:auto auto calc(12px + env(safe-area-inset-bottom,0px))}}
  @keyframes pick-in{from{opacity:0;transform:translateY(20px)}}
  @media(prefers-reduced-motion:reduce){.pick{animation:none}}`;
  document.head.append(css);

  function open(select) {
    if (select.disabled || document.querySelector('.pick')) return;
    const box = document.createElement('dialog'); // a modal dialog also stacks above an open form
    box.className = 'pick';
    const label = select.getAttribute('aria-label') || select.closest('label')?.firstChild?.textContent.trim() || '';
    if (label) box.append(Object.assign(document.createElement('h2'), { textContent: label }));
    [...select.options].forEach((o, i) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: o.text });
      b.setAttribute('aria-selected', i === select.selectedIndex);
      b.onclick = () => {
        const changed = select.selectedIndex !== i;
        close();
        select.selectedIndex = i;
        if (changed) select.dispatchEvent(new Event('change', { bubbles: true }));
      };
      box.append(b);
    });
    const close = () => { box.close(); box.remove(); };
    box.addEventListener('click', e => { if (e.target === box) close(); }); // tap outside
    box.addEventListener('close', () => box.remove());
    document.body.append(box);
    box.showModal();
    box.querySelector('[aria-selected=true]')?.focus();
  }

  let start;
  const target = e => e.target.closest?.('select');
  document.addEventListener('touchstart', e => { start = e.touches[0]; }, { passive: true });
  document.addEventListener('touchend', e => {
    const s = target(e), end = e.changedTouches[0];
    if (!s || !start || Math.hypot(end.clientX - start.clientX, end.clientY - start.clientY) > 10) return; // scrolling
    e.preventDefault(); open(s);
  }, { passive: false });
  document.addEventListener('mousedown', e => { const s = target(e); if (s) { e.preventDefault(); open(s); } });
  document.addEventListener('keydown', e => { const s = target(e); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(s); } });
})();
