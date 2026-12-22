'use strict';
// Calendar planner + notes board. Extends script.js without changing it.
Object.assign(WORDS, {
  goToday:['اليوم','Today'], activity:['نشاط','Activity'], from:['وقت البداية','Start'], to:['وقت النهاية','End'], color:['اللون','Color'],
  remind:['التذكير','Reminder'], atStart:['عند البداية','At start'], before:['قبلها بـ {n} دقيقة','{n} min before'], dayBefore:['قبلها بيوم','1 day before'],
  linked:['ربط بمهمة','Linked task'], badTime:['وقت النهاية يجب أن يكون بعد البداية','End must be after start'], soonEv:['تذكير: {n}','Reminder: {n}'],
  pin:['تثبيت','Pin'], unpin:['إلغاء التثبيت','Unpin'], pinned:['المثبتة','Pinned'], others:['باقي الملاحظات','Others'], items:['قائمة التحقق (عنصر في كل سطر)','Checklist (one item per line)'],
  toTask:['تحويل لمهمة','To task'], unarchive:['إلغاء الأرشفة','Unarchive'], edited:['آخر تعديل','Edited'], notesTab:['الملاحظات','Notes']
});
state.noteTrash ||= [];
const COLORS = [['#4f46e5','بنفسجي','Indigo'],['#0ea5e9','أزرق','Blue'],['#22a06b','أخضر','Green'],['#e0a100','أصفر','Yellow'],['#e5709b','وردي','Pink'],['#64748b','رمادي','Gray']];
const colorOpts = () => COLORS.map(c => [c[0], c[state.lang === 'ar' ? 1 : 2]]);
const mins = s => { const [h, m] = (s || '09:00').split(':').map(Number); return h * 60 + m; };
const hhmm = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
const endOf = e => e.end ? mins(e.end) : Math.min(mins(e.time) + 60, 1439);
const taskOf = e => state.tasks.find(x => x.id === e.taskId);
const titleOf = e => taskOf(e)?.title || e.title;
const wd = d => new Date(d + 'T00:00').getDay();
const eventsOn = date => state.events.filter(e => (!e.taskId || taskOf(e)) && (e.date === date || (e.date < date && (e.repeat === 'daily' || (e.repeat === 'weekly' && wd(e.date) === wd(date)) || (e.repeat === 'monthly' && e.date.slice(8) === date.slice(8))))));

const baseItems = itemsOn;
itemsOn = (date, planning) => {
  const all = state.events; state.events = [];
  const rest = baseItems(date, planning); state.events = all;
  return eventsOn(date).sort((a, b) => mins(a.time) - mins(b.time)).map(e => `<a href="#" data-act="eventForm" data-id="${e.id}" style="border-inline-start:3px solid ${e.color || COLORS[0][0]}">${taskOf(e)?.done ? '✓ ' : ''}${e.time} ${esc(titleOf(e))}</a>`).join('') + rest;
};

// Side-by-side columns for overlapping activities
function layout(list) {
  const out = list.map(e => ({ e, s: mins(e.time), z: Math.max(endOf(e), mins(e.time) + 20) })).sort((a, b) => a.s - b.s);
  let group = [], ends = [], max = 0;
  const close = () => { group.forEach(x => x.of = ends.length); group = []; ends = []; };
  out.forEach(x => {
    if (x.s >= max) close();
    let i = ends.findIndex(z => z <= x.s); if (i < 0) i = ends.length;
    ends[i] = x.z; x.i = i; group.push(x); max = Math.max(max, x.z);
  });
  close();
  return out;
}
const nowTop = () => (new Date().getHours() * 60 + new Date().getMinutes()) * 0.8;
function timeGrid(days) {
  const block = ({ e, s, z, i, of }) => {
    const x = taskOf(e);
    return `<div class="ev" data-ev="${e.id}" style="--c:${e.color || COLORS[0][0]};top:${s * 0.8}px;height:${(z - s) * 0.8}px;inset-inline-start:${i / of * 100}%;width:${100 / of}%"><i class="grip a"></i>
      ${x ? `<button type="button" data-act="toggle" data-id="${x.id}" aria-label="${t('complete')}">${x.done ? '☑' : '☐'}</button> ` : ''}<b>${x?.done ? `<s>${esc(titleOf(e))}</s>` : esc(titleOf(e))}</b><br><span dir="ltr">${e.time} - ${hhmm(endOf(e))}</span><br>${esc(e.desc)}<i class="grip z"></i></div>`;
  };
  return `<div class="tg"><div class="tg-in" style="--n:${days.length}"><div class="tg-h"></div>${days.map(d => {
    const all = state.events; state.events = []; const other = itemsOn(d, false); state.events = all;
    return `<div class="tg-h">${btn('openDay', fmt(new Date(d + 'T00:00'), { weekday: 'short', day: 'numeric' }), d === todayIso() ? 'primary' : '', d)}${other}</div>`;
  }).join('')}<div class="hours">${[...Array(24)].map((_, h) => `<div>${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}</div>`).join('')}</div>
  ${days.map(d => `<div class="col" data-date="${d}">${layout(eventsOn(d)).map(block).join('')}${d === todayIso() ? `<div class="now" style="top:${nowTop()}px"></div>` : ''}</div>`).join('')}</div></div>`;
}
VIEWS.calendar = () => heading(fmt(new Date(anchor + 'T00:00'), mode.calendar === 'day' ? { weekday: 'long', day: 'numeric', month: 'long' } : { month: 'long', year: 'numeric' }),
  tabs('calendar', ['day', 'week', 'month']) + btn('goToday', t('goToday')) + nav() + btn('eventForm', icon('plus') + t('activity'), 'primary')) +
  (mode.calendar === 'month' ? grid('calendar') : timeGrid(mode.calendar === 'day' ? [anchor] : range(weekStart(anchor), 7)));

function activityForm(id, date = anchor, start = 540) {
  const old = state.events.find(e => e.id === id);
  const e = old || { title: '', desc: '', date, time: hhmm(start), end: hhmm(Math.min(start + 60, 1439)), color: COLORS[0][0], remind: '', repeat: '', taskId: '' };
  const input = (k, label, type) => field(label, `<input type="${type}" name="${k}" value="${esc(e[k])}">`);
  const select = (k, label, list) => field(label, `<select name="${k}">${options(list, String(e[k] ?? ''))}</select>`);
  openModal(`<h2>${t('activity')}</h2>${input('title', 'title', 'text')}${select('taskId', 'linked', [['', t('none')], ...state.tasks.map(x => [x.id, x.title])])}${input('desc', 'desc', 'text')}${input('date', 'date', 'date')}
    ${input('time', 'from', 'time')}<label>${t('to')}<input type="time" name="end" value="${hhmm(endOf(e))}"></label>${select('color', 'color', colorOpts())}
    ${select('remind', 'remind', [['', t('none')], ['0', t('atStart')], ...['5', '15', '30', '60'].map(n => [n, msg('before', n)]), ['1440', t('dayBefore')]])}${select('repeat', 'repeat', repeats())}
    ${old ? btn('remove', t('del'), 'danger', 'events:' + id) : ''}${actions(t('save'), 'primary')}`, data => {
    data.title = data.title.trim() || state.tasks.find(x => x.id === data.taskId)?.title || '';
    if (!data.title || !data.date) { toast('required', 'error'); return false; }
    if (!data.time || mins(data.end) <= mins(data.time)) { toast('badTime', 'error'); return false; }
    if (old) Object.assign(old, data); else state.events.push({ id: uid(), ...data });
    save('saved');
  });
}
ACTIONS.eventForm = id => activityForm(id);
ACTIONS.goToday = () => { anchor = todayIso(); render(); };
ACTIONS.openDay = d => { anchor = d; mode.calendar = 'day'; if (location.hash === '#calendar') render(); else location.hash = 'calendar'; };

// Drag to move, drag an edge to resize (15-minute steps)
let drag, skipClick = false;
document.addEventListener('pointerdown', ev => {
  const el = ev.target.closest('.ev');
  if (!el || ev.button || ev.target.closest('button')) return;
  const e = state.events.find(x => x.id === el.dataset.ev);
  drag = { el, e, y: ev.clientY, x: ev.clientX, s: mins(e.time), z: endOf(e), edge: ev.target.matches('.grip') ? ev.target.classList[1] : '', moved: false };
});
document.addEventListener('pointermove', ev => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 5) return;
  drag.moved = true;
  const step = Math.round((ev.clientY - drag.y) / 12) * 15, len = drag.z - drag.s;
  let s = drag.s, z = drag.z;
  if (drag.edge === 'a') s = Math.max(0, Math.min(s + step, z - 15));
  else if (drag.edge === 'z') z = Math.min(1439, Math.max(z + step, s + 15));
  else { s = Math.max(0, Math.min(s + step, 1439 - len)); z = s + len; }
  drag.next = { time: hhmm(s), end: hhmm(z) };
  const col = [...document.querySelectorAll('.col')].find(c => { const r = c.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right; });
  if (col && !drag.edge) { col.append(drag.el); if (!drag.e.repeat) drag.next.date = col.dataset.date; }
  Object.assign(drag.el.style, { top: s * 0.8 + 'px', height: (z - s) * 0.8 + 'px' });
});
const endDrag = ev => {
  if (!drag) return;
  const { e, moved, next } = drag; drag = null;
  if (ev.type === 'pointercancel') return render();
  skipClick = true; setTimeout(() => skipClick = false, 50);
  if (moved) { Object.assign(e, next); save('saved'); render(); }
  else if (!ev.target.closest('button')) activityForm(e.id);
};
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', endDrag);
document.addEventListener('click', ev => {
  const col = ev.target.closest('.col');
  if (col && !skipClick && !ev.target.closest('.ev')) activityForm('', col.dataset.date, Math.min(1380, Math.floor((ev.clientY - col.getBoundingClientRect().top) / 24) * 30));
});

// Reminders: once per occurrence, while the app is open
function eventReminders() {
  [0, 1].forEach(n => { const date = addDays(todayIso(), n); eventsOn(date).forEach(e => {
    if (e.remind === undefined || e.remind === '' || taskOf(e)?.done) return;
    const start = new Date(`${date}T${e.time}`).getTime(), now = Date.now(), key = `ev:${e.id}:${date}:${e.time}:${e.remind}`;
    if (state.notified[key] || now < start - e.remind * 60000 || now > start + 60000) return;
    state.notified[key] = todayIso(); save();
    if (canNotify() && document.hidden) try { new Notification('Madar', { body: msg('soonEv', titleOf(e)) }); return; } catch { /* in-app */ }
    toast('soonEv', '', `${titleOf(e)} (${e.time})`, 9000);
  }); });
}
setInterval(() => { eventReminders(); const line = $('.now'); if (line) line.style.top = nowTop() + 'px'; }, 30000);

// ---------- Notes board ----------
let tab = 'notes';
const findNote = id => state.notes.find(n => n.id === id) || state.noteTrash.find(n => n.id === id);
const touch = () => { save('saved'); render(); };
Object.assign(ACTIONS, {
  notePin: id => { const n = findNote(id); n.pinned = !n.pinned; touch(); },
  noteArchive: id => { const n = findNote(id); n.archived = !n.archived; touch(); },
  noteTrash: id => { state.noteTrash.push(findNote(id)); state.notes = state.notes.filter(n => n.id !== id); touch(); },
  noteRestore: id => { state.notes.push(findNote(id)); state.noteTrash = state.noteTrash.filter(n => n.id !== id); touch(); },
  notePurge: id => confirmAction(t('confirmItem'), t('deleteForever'), 'danger', () => { state.noteTrash = state.noteTrash.filter(n => n.id !== id); save('removed'); }),
  noteTask: id => {
    const n = findNote(id), desc = [n.body, ...(n.items || []).map(x => '- ' + x.text)].filter(Boolean).join('\n');
    formDialog(t('toTask'), { title: n.title, desc, start: '', due: '', priority: 'medium' },
      [['title', 'title'], ['desc', 'desc', 'area'], ['start', 'startDate', 'date'], ['due', 'endDate', 'date'], ['priority', 'priority', priorities()]],
      data => { state.tasks.push({ id: uid(), category: n.category || 'Other', planned: '', time: '', repeat: '', project: n.project || '', done: false, subs: [], notes: '', ...data }); save('added'); }, '',
      data => { if (data.start && data.due && data.start > data.due) { toast('dateOrder', 'error'); return false; } });
  }
});

// Keep the hour grid's scroll position between renders (opens at 7 AM)
const baseRender = render;
let scroll = 336;
render = () => { const old = $('.tg'); if (old) scroll = old.scrollTop; baseRender(); const tg = $('.tg'); if (tg) tg.scrollTop = scroll; };
render();
eventReminders();
