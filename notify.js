'use strict';
// TaskFlow notifications: top-center cards, signature sound, user settings.
(() => {
  // kind: [color, icon path, Arabic title, English title, seconds, plays sound]
  const KINDS = {
    success: ['var(--green)', 'M5 13l4 4L19 7', 'أحسنت', 'Well done', 5, true],
    soon: ['var(--amber)', 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2', 'تذكير بمهمة', 'Task reminder', 10, true],
    late: ['var(--red)', 'M12 3l10 18H2zM12 10v4M12 17h.01', 'انتهى الموعد', 'Deadline passed', 14, true],
    focus: ['var(--primary)', 'M12 6a8 8 0 100 16 8 8 0 000-16zM12 10v4l3 2M9 2h6', 'جلسة التركيز', 'Focus session', 14, true],
    event: ['var(--primary)', 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', 'نشاط في التقويم', 'Calendar activity', 12, true],
    error: ['var(--red)', 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v5M12 16h.01', 'تنبيه', 'Check this', 5, true],
    note: ['var(--primary)', '', 'تذكير بملاحظة', 'Note reminder', 12, true],
    info: ['var(--primary)', 'M5 13l4 4L19 7', 'تم', 'Done', 3, false]
  };
  const BY_KEY = { done: 'success', nDone: 'success', nSoon: 'soon', nLate: 'late', focusDone: 'focus', timeUp: 'focus', soonEv: 'event', soonNote: 'note' };
  const queue = [];
  let ctx, lastSound = 0;
  const on = k => state[k] !== false;
  const lang = () => state.lang === 'ar' ? 0 : 1;

  const unlock = () => { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { /* sound is optional */ } };
  addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);

  // Signature sound: three rising wooden "taps", about half a second
  function play(force) {
    const volume = (state.nVolume ?? 60) / 100;
    if (!on('nSound') || !volume || !ctx || ctx.state !== 'running' || (!force && Date.now() - lastSound < 2500)) return;
    lastSound = Date.now();
    [[587, 0], [880, .09], [1319, .18]].forEach(([f, d]) => [[1, .22], [3.9, .04]].forEach(([mult, level]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + d, len = mult > 1 ? .08 : .34;
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(.0001, at);
      g.gain.exponentialRampToValueAtTime(level * volume, at + .008);
      g.gain.exponentialRampToValueAtTime(.0001, at + len);
      o.connect(g).connect(ctx.destination); o.start(at); o.stop(at + len);
    }));
  }

  function show() {
    const box = document.getElementById('toasts');
    while (queue.length && box.children.length < 3) {
      const { kind, text, id } = queue.shift(), [color, path, ar, en, secs, sound] = KINDS[kind];
      const el = document.createElement('div');
      el.className = 'tfn'; el.dataset.id = id; el.style.setProperty('--k', color);
      el.setAttribute('role', kind === 'late' || kind === 'error' ? 'alert' : 'status');
      el.innerHTML = `<div class="tfn-i"><img src="logo.png" alt=""></div><div class="tfn-t"><b></b><span></span></div><button type="button" aria-label="${t('dismiss')}">×</button><u style="animation-duration:${secs}s"></u>`;
      el.querySelector('b').textContent = [ar, en][lang()];
      el.querySelector('span').textContent = text;
      const close = () => { el.classList.add('out'); setTimeout(() => { el.remove(); show(); }, 260); };
      el.querySelector('button').onclick = close;
      el.querySelector('u').addEventListener('animationend', close);
      box.append(el);
      if (sound) play();
    }
    // Top layer, so messages stay visible above an open dialog
    try { box.popover = 'manual'; if (box.matches(':popover-open')) box.hidePopover(); if (box.children.length) box.showPopover(); } catch { /* older browser */ }
  }

  window.tfNotify = (key, type = '', n = '') => {
    const kind = type === 'error' ? 'error' : BY_KEY[key] || 'info';
    const text = t(key).replace('{n}', n), id = key + '|' + text;
    if (!on('nVisual') && kind !== 'error') { if (KINDS[kind][5]) play(); return; }
    if (queue.some(q => q.id === id) || [...document.querySelectorAll('.tfn')].some(el => el.dataset.id === id)) return;
    const item = { kind, text, id };
    if (kind === 'info' || kind === 'success') queue.push(item); else queue.unshift(item); // urgent ones jump the queue
    show();
  };

  // Settings panel
  document.addEventListener('DOMContentLoaded', () => {
    const base = VIEWS.settings, L = (ar, en) => [ar, en][lang()];
    const check = (k, label) => `<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" style="width:auto" data-n="${k}" ${on(k) ? 'checked' : ''}>${label}</label>`;
    VIEWS.settings = () => base() + `<section class="panel" style="max-width:420px"><h2>${L('صوت وشكل الإشعارات', 'Notification sound and display')}</h2>
      ${check('nVisual', L('إظهار الإشعارات داخل التطبيق', 'Show in-app notifications'))}${check('nSound', L('تشغيل صوت الإشعارات', 'Play notification sound'))}
      <label>${L('مستوى الصوت', 'Volume')}<input type="range" min="0" max="100" data-n="nVolume" value="${state.nVolume ?? 60}"></label>
      <button type="button" class="btn" data-n="test">${L('جرّب الإشعار', 'Test notification')}</button></section>`;
    render();
  });
  document.addEventListener('change', e => {
    const k = e.target.dataset.n;
    if (!k) return;
    state[k] = k === 'nVolume' ? Number(e.target.value) : e.target.checked;
    save();
    if (k !== 'nVisual') play(true);
  });
  document.addEventListener('click', e => {
    if (e.target.dataset.n !== 'test') return;
    unlock(); lastSound = 0;
    tfNotify('nDone', '', state.lang === 'ar' ? 'تجربة' : 'Test');
  });
})();
