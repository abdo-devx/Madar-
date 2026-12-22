'use strict';
// Notes workspace: sidebar, cards, menu, reminders, sharing.
Object.assign(WORDS, {
  reminders:['التذكيرات','Reminders'], searchNotes:['ابحث في الملاحظات','Search notes'], bin:['المهملات','Trash'], upcomingR:['القادمة','Upcoming'], pastR:['المنتهية','Past'], setRemind:['إضافة إلى التذكيرات','Add to reminders'], delRemind:['إزالة التذكير','Remove reminder'],
  share:['مشاركة الملاحظة','Share note'], device:['تطبيقات الجهاز','Device apps'], copy:['نسخ المحتوى','Copy'], copied:['تم النسخ','Copied'], copyFail:['تعذر النسخ','Could not copy'],
  menu:['خيارات','Options'], soonNote:['{n}','{n}'], newItems:['عناصر جديدة (كل عنصر في سطر)','New items (one per line)'], email:['البريد','Email']
});
let nkTab = 'notes', menu;
const nkIcons = { notes: ICONS.notes, reminders: 'M6 9a6 6 0 0112 0v5l2 3H4l2-3zM10 20h4', archive: 'M3 4h18v4H3zM5 8v12h14V8M9 12h6', trash: ICONS.trash };
const nowStamp = () => `${todayIso()}T${new Date().toTimeString().slice(0, 5)}`;
const when = s => `${day(s.slice(0, 10))} ${s.slice(11)}`;
const inTrash = n => state.noteTrash.includes(n);

function nkCard(n) {
  const text = [n.body, ...(n.items || []).map(x => (x.done ? '☑ ' : '☐ ') + x.text)].filter(Boolean).join('\n');
  return `<article class="nk-card" tabindex="0" data-act="noteForm" data-id="${n.id}" style="--c:${n.color || 'transparent'}"><h2>${esc(n.title)}</h2><p>${esc(text.slice(0, 220))}</p>
    <small>${n.pinned ? '📌 ' : ''}${n.updated ? day(n.updated) : ''}${n.remindAt ? ` · ⏰ ${when(n.remindAt)}` : ''}</small>
    <button type="button" class="nk-dots" data-act="nkMenu" data-id="${n.id}" aria-label="${t('menu')}">⋮</button></article>`;
}
function nkList() {
  const q = (filters.nk || '').toLowerCase();
  const list = (nkTab === 'trash' ? state.noteTrash : state.notes.filter(n => !!n.archived === (nkTab === 'archive') && (nkTab !== 'reminders' || n.remindAt)))
    .filter(n => [n.title, n.body, ...(n.items || []).map(x => x.text)].join(' ').toLowerCase().includes(q) && (!filters.ncat || n.category === filters.ncat));
  const group = (label, l) => l.length ? (label ? `<h2>${t(label)}</h2>` : '') + `<div class="nk-grid">${l.map(nkCard).join('')}</div>` : '';
  let html;
  if (nkTab === 'reminders') {
    list.sort((a, b) => a.remindAt.localeCompare(b.remindAt));
    html = group('upcomingR', list.filter(n => n.remindAt > nowStamp())) + group('pastR', list.filter(n => n.remindAt <= nowStamp()).reverse());
  } else {
    list.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    const pins = nkTab === 'notes' ? list.filter(n => n.pinned) : [];
    html = group(pins.length ? 'pinned' : '', pins) + group(pins.length ? 'others' : '', list.filter(n => !pins.includes(n)));
  }
  return html || `<p class="muted">${t('nothing')}</p>`;
}
const tabName = k => t(k === 'notes' ? 'notesTab' : k === 'trash' ? 'bin' : k);
VIEWS.notes = () => `<div class="nk"><aside class="nk-side">${Object.keys(nkIcons).map(k => `<button type="button" class="${k === nkTab ? 'on' : ''}" data-act="nkTab" data-id="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${nkIcons[k]}"/></svg>${tabName(k)}</button>`).join('')}</aside>
  <div class="nk-main"><button type="button" class="btn nk-toggle" data-act="nkSide">☰ ${tabName(nkTab)}</button>
  ${heading(tabName(nkTab), nkTab === 'notes' ? btn('noteForm', icon('plus') + t('addNote'), 'primary') : nkTab === 'trash' && state.noteTrash.length ? btn('nkEmpty', t('emptyTrash')) : '')}
  <div class="bar" style="justify-content:start"><input type="search" data-input="nk" value="${esc(filters.nk)}" placeholder="${t('searchNotes')}" aria-label="${t('searchNotes')}"><select data-change="ncat" aria-label="${t('category')}">${options([['', t('all')], ...categories()], filters.ncat)}</select></div>
  <div id="nkList" class="nk-main">${nkList()}</div></div></div>`;
VIEWS.note = id => heading(t('notes'), `<a class="btn" href="#notes">${t('prev')}</a>`) + (findNote(id) ? `<div class="nk-grid">${nkCard(findNote(id))}</div>` : `<p>${t('notFound')}</p>`);
document.addEventListener('input', e => { if (e.target.dataset.input === 'nk') { filters.nk = e.target.value; $('#nkList').innerHTML = nkList(); } });

function noteEditor(id) {
  const old = findNote(id), n = old || { title: '', body: '', items: [], color: '', category: 'Other', task: '', project: '' };
  if (old && inTrash(old)) return openModal(`<h2>${esc(n.title)}</h2><div class="pre">${rich(n.body || '')}</div>${actions(t('restore'), 'primary')}`, () => ACTIONS.noteRestore(id));
  const select = (k, label, list) => field(label, `<select name="${k}">${options(list, n[k] || '')}</select>`);
  openModal(`${field('title', `<input name="title" value="${esc(n.title)}">`)}${field('desc', `<textarea name="body" rows="6">${esc(n.body)}</textarea>`)}
    ${(n.items || []).map((x, i) => `<div class="nk-item"><input type="checkbox" name="d${i}" ${x.done ? 'checked' : ''}><input name="i${i}" value="${esc(x.text)}"></div>`).join('')}
    ${field('newItems', '<textarea name="list" rows="2"></textarea>')}
    <details class="more"><summary>${t('moreOptions')}</summary>${select('color', 'color', [['', t('none')], ...colorOpts()])}${select('category', 'category', categories())}${select('task', 'task', [['', t('none')], ...state.tasks.map(x => [x.id, x.title])])}${select('project', 'project', [['', t('none')], ...state.projects.map(p => [p.id, p.name])])}</details>
    ${actions(t('save'), 'primary')}`, d => {
    const items = (n.items || []).map((x, i) => ({ text: d['i' + i].trim(), done: !!d['d' + i] })).filter(x => x.text)
      .concat(d.list.split('\n').map(s => s.trim()).filter(Boolean).map(text => ({ text, done: false })));
    const data = { title: d.title.trim(), body: d.body, color: d.color, category: d.category, task: d.task, project: d.project, items, updated: todayIso() };
    if (!data.title && !data.body.trim() && !items.length) { toast('required', 'error'); return false; }
    data.title ||= (data.body.trim() || items[0].text).split('\n')[0].slice(0, 40);
    if (old) Object.assign(old, data); else state.notes.push({ id: uid(), ...data });
    save('saved');
  });
}
function remindForm(id) {
  const n = findNote(id), [d, h] = (n.remindAt || `${todayIso()}T`).split('T');
  openModal(`<h2>${t('setRemind')}</h2>${field('date', `<input type="date" name="date" value="${d}">`)}${field('time', `<input type="time" name="time" value="${h}">`)}${n.remindAt ? btn('nkUnremind', t('delRemind'), '', id) : ''}${actions(t('save'), 'primary')}`, v => {
    if (!v.date || !v.time) { toast('required', 'error'); return false; }
    n.remindAt = `${v.date}T${v.time}`; n.reminded = ''; save('saved'); setTimeout(noteReminders);
  });
}
const shareText = n => [n.title, n.body, ...(n.items || []).map(x => (x.done ? '☑ ' : '☐ ') + x.text)].filter(Boolean).join('\n');
function shareForm(id) {
  const n = findNote(id), text = encodeURIComponent(shareText(n));
  const link = (label, url) => `<a class="btn" target="_blank" rel="noopener" href="${url}">${label}</a>`;
  openModal(`<h2>${t('share')}</h2>${link('WhatsApp', `https://wa.me/?text=${text}`)}${link('Telegram', `https://t.me/share/url?url=${text}`)}${link(t('email'), `mailto:?subject=${encodeURIComponent(n.title)}&body=${text}`)}
    ${navigator.share ? btn('nkShare', t('device'), '', id) : ''}${btn('nkCopy', t('copy'), '', id)}${btn('close', t('cancel'))}`, () => {});
}

const closeMenu = () => { menu?.remove(); menu = null; };
function openMenu(id) {
  const n = findNote(id), item = (act, label) => `<button type="button" data-act="${act}" data-id="${id}">${t(label)}</button>`;
  menu = document.createElement('div'); menu.className = 'nk-menu';
  menu.innerHTML = inTrash(n) ? item('noteRestore', 'restore') + item('notePurge', 'deleteForever')
    : n.archived ? item('noteArchive', 'restore') + item('noteTrash', 'del')
    : item('noteForm', 'edit') + item('notePin', n.pinned ? 'unpin' : 'pin') + `<div class="nk-colors" aria-label="${t('color')}">${[['', t('none')], ...colorOpts()].map(([c, name]) => `<button type="button" style="--c:${c || 'var(--card)'}" title="${name}" aria-label="${name}" data-act="nkColor" data-id="${id}|${c}"></button>`).join('')}</div>` +
      item('nkRemind', 'setRemind') + item('noteTask', 'toTask') + item('nkSharing', 'share') + item('noteArchive', 'archiveBtn') + item('noteTrash', 'del');
  document.body.append(menu);
  const r = document.querySelector(`.nk-dots[data-id="${id}"]`).getBoundingClientRect(), w = menu.offsetWidth, h = menu.offsetHeight;
  menu.style.left = Math.max(8, Math.min(state.lang === 'ar' ? r.left : r.right - w, innerWidth - w - 8)) + 'px';
  menu.style.top = Math.max(8, Math.min(r.bottom + 4, innerHeight - h - 8)) + 'px';
}
document.addEventListener('click', e => {
  if (menu && (!menu.contains(e.target) || e.target.closest('[data-act]'))) setTimeout(closeMenu.bind(null), 0);
  if (!e.target.closest('.nk-side, .nk-toggle')) $('.nk')?.classList.remove('open');
}, true);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenu(); $('.nk')?.classList.remove('open'); }
  if (e.key === 'Enter' && e.target.matches('.nk-card')) noteEditor(e.target.dataset.id);
});
addEventListener('hashchange', closeMenu); addEventListener('resize', closeMenu);

Object.assign(ACTIONS, {
  noteForm: noteEditor,
  nkTab: k => { nkTab = k; render(); },
  nkSide: () => $('.nk').classList.toggle('open'),
  nkMenu: id => setTimeout(() => openMenu(id), 1), // after any open menu has closed
  nkColor: ref => { const [id, c] = ref.split('|'); findNote(id).color = c; touch(); },
  nkRemind: remindForm, nkSharing: shareForm,
  nkUnremind: id => { delete findNote(id).remindAt; modal.close(); touch(); },
  nkShare: id => navigator.share({ title: findNote(id).title, text: shareText(findNote(id)) }).catch(() => {}),
  nkCopy: id => navigator.clipboard?.writeText(shareText(findNote(id))).then(() => { modal.close(); toast('copied'); }, () => toast('copyFail', 'error')) ?? toast('copyFail', 'error'),
  nkEmpty: () => confirmAction(t('confirmItem'), t('emptyTrash'), 'danger', () => { state.noteTrash = []; save('removed'); })
});

// Reminders go through the existing Madar notifications, once per date and time
function noteReminders() {
  const due = state.notes.filter(n => n.remindAt && n.remindAt <= nowStamp() && n.reminded !== n.remindAt);
  if (!due.length) return;
  due.forEach(n => {
    n.reminded = n.remindAt;
    if (canNotify() && document.hidden) try { new Notification('Madar', { body: n.title }); return; } catch { /* in-app */ }
    toast('soonNote', '', n.title);
  });
  save(); if (location.hash === '#notes' && !modal.open && !menu) render();
}
setInterval(noteReminders, 15000);
render();
noteReminders();
