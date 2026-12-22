'use strict';
const KEY = 'taskflow';
const $ = s => document.querySelector(s);

// ---------- Translations: key: [Arabic, English] ----------
const WORDS = {
  focusDone:['انتهى وقت التركيز! أحسنت، خذ استراحة قصيرة','Focus time is over! Well done, take a short break'], dismiss:['إغلاق','Close'],
  startDate:['تاريخ البداية','Start date'], endDate:['تاريخ الانتهاء','End date'], moreOptions:['خيارات إضافية','More options'], dateOrder:['تاريخ البداية لا يمكن أن يكون بعد تاريخ الانتهاء','The start date can’t be after the end date'],
  notStarted:['لم تبدأ','Not started'], inProgress:['قيد التنفيذ','In progress'], overdue:['متأخرة','Overdue'],
  nSoon:['تذكير! متبقي يوم واحد على موعد انتهاء مهمتك: {n}','Reminder! One day left until your task is due: {n}'],
  nLate:['انتهى موعد المهمة {n}، لكنك لم تنتهِ منها بعد. يمكنك مواصلة العمل عليها!','The deadline for “{n}” has passed, but you haven’t finished it yet. You can keep working on it!'],
  nDone:['أحسنت! لقد أنجزت مهمة {n} بنجاح. استمر في التقدم!','Well done! You completed “{n}” successfully. Keep it up!'],
  notifications:['التنبيهات','Notifications'], enableNotif:['تفعيل تنبيهات المتصفح','Enable browser notifications'],
  notif_granted:['تنبيهات المتصفح مفعّلة.','Browser notifications are on.'], notif_denied:['تنبيهات المتصفح محظورة. ستظهر التنبيهات داخل التطبيق.','Browser notifications are blocked. Alerts will show inside the app.'],
  notif_default:['فعّل تنبيهات المتصفح لتصلك التذكيرات حتى والتطبيق مغلق في الخلفية. وإلا ستظهر داخل التطبيق.','Turn on browser notifications to get reminders while the tab is in the background. Otherwise they show inside the app.'], notif_unsupported:['المتصفح لا يدعم التنبيهات. ستظهر التنبيهات داخل التطبيق.','This browser has no notifications. Alerts will show inside the app.'],
  trash:['سلة المحذوفات','Trash'], archive:['الأرشيف','Archive'], manage:['إدارة المهام','Manage tasks'],
  delDone:['حذف المهام المكتملة','Delete completed tasks'], archiveDone:['أرشفة المهام المكتملة','Archive completed tasks'], delAll:['حذف جميع المهام','Delete all tasks'], restoreArchive:['استعادة المهام المؤرشفة','Restore archived tasks'],
  restore:['استعادة','Restore'], restoreAll:['استعادة الكل','Restore all'], emptyTrash:['تفريغ السلة','Empty trash'], deleteForever:['حذف نهائي','Delete forever'], deletedOn:['حُذفت في','Deleted on'], archiveBtn:['أرشفة','Archive'],
  trashEmpty:['سلة المحذوفات فارغة','Your trash is empty'], trashHint:['المهام المحذوفة تظهر هنا ويمكنك استعادتها في أي وقت.','Deleted tasks appear here so you can restore them anytime.'],
  cDelDone:['نقل {n} مهمة مكتملة إلى سلة المحذوفات؟','Move {n} completed task(s) to the trash?'], cArchive:['أرشفة {n} مهمة مكتملة؟','Archive {n} completed task(s)?'],
  cDelAll:['نقل جميع المهام ({n}) إلى سلة المحذوفات؟','Move all {n} task(s) to the trash?'], cEmpty:['حذف {n} مهمة نهائياً؟ لا يمكن التراجع عن هذا الإجراء.','Permanently delete {n} task(s)? This cannot be undone.'],
  cPurge:['حذف هذه المهمة نهائياً؟ لا يمكن التراجع عن هذا الإجراء.','Permanently delete this task? This cannot be undone.'],
  tMoved:['تم نقل {n} مهمة إلى سلة المحذوفات','{n} task(s) moved to the trash'], tArchived:['تمت أرشفة {n} مهمة','{n} task(s) archived'], tRestored:['تمت استعادة {n} مهمة','{n} task(s) restored'], tPurged:['تم حذف {n} مهمة نهائياً','{n} task(s) permanently deleted'],
  focus:['التركيز','Focus'],
  finance:['المالية','Finance'],
  addNote:['إضافة ملاحظة','Add note'],
  task:['المهمة','Task'],
  routines:['الروتين','Routines'],
  addRoutine:['إضافة روتين','Add routine'],
  steps:['الخطوات','Steps'],
  start:['ابدأ','Start'],
  pause:['إيقاف مؤقت','Pause'],
  reset:['إعادة ضبط','Reset'],
  logTime:['إنهاء وتسجيل','Stop and log'],
  work:['تركيز','Focus'],
  rest:['استراحة','Break'],
  focusMin:['دقائق التركيز','Focus minutes'],
  breakMin:['دقائق الاستراحة','Break minutes'],
  minutes:['دقيقة','min'],
  focusTime:['وقت التركيز','Focus time'],
  income:['الدخل','Income'],
  expense:['المصروفات','Expense'],
  balance:['الرصيد','Balance'],
  addEntry:['إضافة معاملة','Add transaction'],
  type:['النوع','Type'],
  amount:['المبلغ','Amount'],
  budgets:['الميزانيات الشهرية','Monthly budgets'],
  addBudget:['إضافة ميزانية','Add budget'],
  savings:['أهداف الادخار','Savings goals'],
  addSaving:['إضافة هدف ادخار','Add savings goal'],
  savedSoFar:['المدخر حتى الآن','Saved so far'],
  over:['تجاوزت الميزانية','Over budget'],
  food:['الطعام','Food'],
  transport:['المواصلات','Transport'],
  bills:['الفواتير','Bills'],
  fun:['الترفيه','Entertainment'],
  activeProjects:['المشاريع النشطة','Active projects'],
  events:['مواعيد اليوم','Today’s events'],
  timeUp:['انتهى الوقت','Time is up'],
  body:['النص (**عريض**، # عنوان، - قائمة)','Text (**bold**, # heading, - list)'],
  dashboard:['الرئيسية','Dashboard'], tasks:['مهامي','My Tasks'], projects:['مشاريعي','Projects'], calendar:['التقويم','Calendar'], settings:['الإعدادات','Settings'],
  welcome:['أهلاً بك، لنُنجز شيئاً اليوم','Welcome, let’s get something done'], total:['إجمالي المهام','Total tasks'], pending:['قيد التنفيذ','Pending'], completed:['مكتملة','Completed'],
  today:['مهام اليوم','Today’s tasks'], upcoming:['المواعيد القادمة','Upcoming deadlines'], addTask:['إضافة مهمة','Add task'], addProject:['إضافة مشروع','Add project'],
  editTask:['تعديل المهمة','Edit task'], editProject:['تعديل المشروع','Edit project'], title:['العنوان','Title'], name:['اسم المشروع','Project name'], desc:['الوصف','Description'],
  priority:['الأولوية','Priority'], low:['منخفضة','Low'], medium:['متوسطة','Medium'], high:['عالية','High'], due:['تاريخ الاستحقاق','Due date'], project:['المشروع','Project'],
  none:['بدون','None'], status:['الحالة','Status'], all:['الكل','All'], search:['ابحث في المهام','Search tasks'], empty:['لا توجد مهام هنا بعد','No tasks here yet'],
  noProjects:['أنشئ مشروعك الأول لتجميع المهام','Create your first project to group tasks'], subtasks:['المهام الفرعية','Subtasks'], add:['إضافة','Add'], notes:['ملاحظات','Notes'],
  save:['حفظ','Save'], cancel:['إلغاء','Cancel'], edit:['تعديل','Edit'], del:['حذف','Delete'], complete:['إكمال المهمة','Mark complete'], reopen:['إعادة فتح','Reopen'],
  confirmTask:['نقل هذه المهمة إلى سلة المحذوفات؟','Move this task to the trash?'], confirmProject:['حذف المشروع؟ ستبقى مهامه دون مشروع.','Delete project? Its tasks will be kept.'],
  confirmSub:['حذف هذه المهمة الفرعية؟','Delete this subtask?'], added:['تمت إضافة المهمة','Task added'], updated:['تم تحديث المهمة','Task updated'], done:['اكتملت المهمة','Task completed'],
  reopened:['أعيد فتح المهمة','Task reopened'], deleted:['تم حذف المهمة','Task deleted'], saved:['تم الحفظ','Saved'], removed:['تم الحذف','Deleted'],
  required:['يرجى كتابة العنوان','Please enter a title'], storage:['تعذر الحفظ في المتصفح','Could not save in this browser'], notFound:['العنصر غير موجود','Item not found'],
  planning:['التخطيط','Planning'], goals:['الأهداف','Goals'], habits:['العادات','Habits'], analytics:['التحليلات','Analytics'],
  category:['التصنيف','Category'], Work:['العمل','Work'], Study:['الدراسة','Study'], Health:['الصحة واللياقة','Health & Fitness'], Personal:['الحياة الشخصية','Personal Life'], Learning:['التعلم والتطوير','Learning & Development'], Reading:['القراءة','Reading'], Other:['أخرى','Other'],
  repeat:['التكرار','Repeat'], daily:['يومي','Daily'], weekly:['أسبوعي','Weekly'], monthly:['شهري','Monthly'], planned:['اليوم المخطط','Planned day'], time:['الوقت','Time'], date:['التاريخ','Date'],
  day:['اليوم','Day'], week:['الأسبوع','Week'], month:['الشهر','Month'], event:['موعد','Event'], addEvent:['إضافة موعد','Add event'], plan:['+ جدولة مهمة','+ Schedule a task'],
  goal:['هدف','Goal'], addGoal:['إضافة هدف','Add goal'], term:['المدى','Term'], short:['قصير المدى','Short-term'], long:['طويل المدى','Long-term'], target:['التاريخ المستهدف','Target date'], milestones:['المراحل','Milestones'],
  habit:['عادة','Habit'], addHabit:['إضافة عادة','Add habit'], streak:['التتابع','Streak'], consistency:['الالتزام','Consistency'], priorities:['الأولويات','Priorities'], progressToday:['تقدم اليوم','Today’s progress'],
  categories:['تصنيفاتي','My categories'], confirmItem:['هل تريد حذف هذا العنصر؟','Delete this item?'], nothing:['لا يوجد شيء هنا','Nothing here'],
  language:['اللغة','Language'], theme:['المظهر','Theme'], light:['فاتح','Light'], dark:['داكن','Dark'], prev:['السابق','Previous'], next:['التالي','Next']
};
const ICONS = {
  notes:'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7', focus:'M12 6a8 8 0 100 16 8 8 0 000-16zM12 10v4l3 2M9 2h6', finance:'M3 7h18v12H3zM3 11h18M7 15h3',
  dashboard:'M3 11l9-8 9 8M5 10v10h14V10', tasks:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', projects:'M3 7h7l2 2h9v10H3z',
  calendar:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', settings:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4', plus:'M12 5v14M5 12h14',
  trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6', planning:'M5 4h14v17H5zM9 9h6M9 13h6M9 17h3', goals:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z', habits:'M20 11a8 8 0 10-2 6M20 5v6h-6', analytics:'M5 20V11M12 20V4M19 20v-6',
  del:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', warn:'M12 3l10 18H2zM12 10v4M12 17h.01'
};

// ---------- State and helpers ----------
let state = { tasks: [], projects: [], goals: [], habits: [], events: [], categories: [], notified: {}, remindersReady: false, trash: [], archive: [], notes: [], sessions: [], entries: [], budgets: [], savings: [], routines: [], focusMin: 25, breakMin: 5, focusTask: '', timer: null, lang: 'ar', theme: 'light' };
try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* keep defaults */ }
state.tasks.forEach(x => x.category ||= 'Other'); // older saved tasks
state.projects.forEach(p => p.subs ||= []);
let filters = { q: '', status: 'all', priority: 'all', category: 'all' };
let mode = { planning: 'week', calendar: 'month', analytics: 'week' }, anchor;

const t = k => WORDS[k][state.lang === 'ar' ? 0 : 1];
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmt = (d, o = { day: 'numeric', month: 'short' }) => d.toLocaleDateString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', o);
const day = s => s ? fmt(new Date(s + 'T00:00')) : '';
const byDue = (a, b) => (a.due || '9999').localeCompare(b.due || '9999');
const btn = (act, label, cls = '', id = '') => `<button type="button" class="btn ${cls}" data-act="${act}" data-id="${id}">${label}</button>`;
const options = (list, sel) => list.map(([v, l]) => `<option value="${v}" ${v === sel ? 'selected' : ''}>${esc(l)}</option>`).join('');
const priorities = () => ['low', 'medium', 'high'].map(p => [p, t(p)]);

function toast(key, type = '', n = '', ms = 2800) {
  return tfNotify(key, type, n);
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = t(key).replace('{n}', n);
  $('#toasts').append(el);
  setTimeout(() => el.remove(), ms);
}
function save(message) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); if (message) toast(message); }
  catch { toast('storage', 'error'); }
}

// ---------- Views ----------
function taskList(list) {
  return list.map(x => `<div class="row ${x.done ? 'done' : ''}">
    <input type="checkbox" data-change="toggle" data-id="${x.id}" ${x.done ? 'checked' : ''} aria-label="${t('complete')}">
    <a href="#task/${x.id}">${esc(x.title)}</a>
    ${chip(x)}<small>${day(x.due)}</small><span class="tag ${x.priority}">${t(x.priority)}</span></div>`).join('') || `<p class="muted">${t('empty')}</p>`;
}
const panel = (title, body) => `<section class="panel"><h2>${title}</h2>${body}</section>`;
const heading = (title, actions = '') => `<div class="bar"><h1>${title}</h1><div class="bar">${actions}</div></div>`;
const addButton = (project = '') => btn('taskForm', icon('plus') + t('addTask'), 'primary', project);
const progress = id => {
  const list = state.tasks.filter(x => x.project === id), n = list.filter(x => x.done).length;
  const pct = list.length ? Math.round(n / list.length * 100) : 0;
  return `<progress max="100" value="${pct}"></progress><small>${n}/${list.length} ${t('completed')} (${pct}%)</small>`;
};
const filtered = () => state.tasks.filter(x =>
  (x.title + ' ' + x.desc).toLowerCase().includes(filters.q.toLowerCase()) &&
  (filters.status === 'all' || (filters.status === 'pending' ? !x.done : statusOf(x) === filters.status)) &&
  (filters.priority === 'all' || x.priority === filters.priority) &&
  (filters.category === 'all' || x.category === filters.category)).sort(byDue);

const VIEWS = {
  tasks() {
    return heading(t('tasks'), addButton() + btn('manage', t('manage'))) +
      `<div class="bar" style="justify-content:start"><input type="search" data-input="q" value="${esc(filters.q)}" placeholder="${t('search')}" aria-label="${t('search')}">
      <select data-change="status" aria-label="${t('status')}">${options([['all', t('status') + ': ' + t('all')], ['pending', t('pending')], ['notStarted', t('notStarted')], ['inProgress', t('inProgress')], ['overdue', t('overdue')], ['completed', t('completed')]], filters.status)}</select>
      <select data-change="priority" aria-label="${t('priority')}">${options([['all', t('priority') + ': ' + t('all')], ...priorities()], filters.priority)}</select>
      <select data-change="category" aria-label="${t('category')}">${options([['all', t('category') + ': ' + t('all')], ...categories()], filters.category)}</select></div>
      <section class="panel" id="list">${taskList(filtered())}</section>
      ${state.archive.length ? panel(`${t('archive')} (${state.archive.length})`, state.archive.map(x => `<div class="row done"><span class="t" style="flex:1">${esc(x.title)}</span><small>${day(x.due)}</small>${btn('restoreOne', t('restore'), '', 'archive:' + x.id)}</div>`).join('')) : ''}`;
  },
  task(id) {
    const x = state.tasks.find(x => x.id === id);
    if (!x) return heading(t('notFound'));
    const p = state.projects.find(p => p.id === x.project);
    return heading(esc(x.title), btn('toggle', t(x.done ? 'reopen' : 'complete'), 'primary', id) + btn('taskForm', t('edit'), '', 'edit:' + id) + btn('delTask', t('del'), 'danger', id)) +
      `<div class="bar" style="justify-content:start"><span>${t('status')}: ${chip(x)}</span>
      <span class="tag ${x.priority}">${t('priority')}: ${t(x.priority)}</span><span>${t('startDate')}: ${day(x.start) || t('none')}</span><span>${t('endDate')}: ${day(x.due) || t('none')}</span>
      <span>${t('category')}: ${esc(catName(x.category))}</span>${x.repeat ? `<span>${t('repeat')}: ${t(x.repeat)}</span>` : ''}${x.planned ? `<span>${t('planned')}: ${day(x.planned)} ${x.time || ''}</span>` : ''}
      <span>${t('project')}: ${p ? `<a href="#project/${p.id}"><b>${esc(p.name)}</b></a>` : t('none')}</span></div>
      <div class="cols">${panel(t('desc'), `<p class="pre">${esc(x.desc) || t('none')}</p>`)}
      ${panel(t('subtasks'), checklist(x))}
      ${panel(t('notes'), `<form data-form="notes" style="display:grid;gap:8px"><textarea name="notes" rows="5" aria-label="${t('notes')}">${esc(x.notes)}</textarea><button class="btn">${t('save')}</button></form>`)}</div>`;
  },
  projects() {
    return heading(t('projects'), btn('projectForm', icon('plus') + t('addProject'), 'primary')) +
      `<div class="cols">${state.projects.map(p => `<a class="panel" href="#project/${p.id}"><h2>${esc(p.name)}</h2><p class="muted pre">${esc(p.desc)}</p>${progress(p.id)}</a>`).join('') || `<p class="muted">${t('noProjects')}</p>`}</div>`;
  },
  project(id) {
    const p = state.projects.find(p => p.id === id);
    if (!p) return heading(t('notFound'));
    return heading(esc(p.name), addButton('new:' + id) + btn('projectForm', t('edit'), '', id) + btn('delProject', t('del'), 'danger', id)) +
      `<p class="muted pre">${esc(p.desc)}</p><p>${t('due')}: ${day(p.due) || t('none')}</p><section class="panel">${progress(id)}${taskList(state.tasks.filter(x => x.project === id).sort(byDue))}</section>`;
  },
  settings() {
    return heading(t('settings')) + `<section class="panel" style="max-width:420px">
      <label>${t('language')}<select data-change="lang">${options([['ar', 'العربية'], ['en', 'English']], state.lang)}</select></label>
      <label>${t('theme')}<select data-change="theme">${options([['light', t('light')], ['dark', t('dark')]], state.theme)}</select></label></section>` +
      `<section class="panel" style="max-width:420px"><h2>${t('categories')}</h2>${state.categories.map(c => `<div class="row"><span style="flex:1">${esc(c)}</span>${btn('remove', icon('del'), 'icon', 'categories:' + c)}</div>`).join('')}
      <form data-form="category" class="bar" style="flex-wrap:nowrap"><input name="title" aria-label="${t('category')}"><button class="btn">${t('add')}</button></form></section>`;
  }
};

// ---------- Life management ----------
const CATS = ['Work', 'Study', 'Health', 'Personal', 'Learning', 'Reading', 'Other'];
const catName = c => CATS.includes(c) ? t(c) : c || t('Other');
const categories = () => [...CATS, ...state.categories].map(c => [c, catName(c)]);
const addDays = (date, n) => { const d = new Date(date + 'T00:00'); d.setDate(d.getDate() + n); return iso(d); };
const todayIso = () => iso(new Date());
const weekStart = date => addDays(date, -new Date(date + 'T00:00').getDay());
const range = (from, n) => [...Array(n)].map((_, i) => addDays(from, i));
const percent = (n, total) => total ? Math.round(n / total * 100) : 0;
const bar = (label, pct) => `<div><div class="bar"><span>${label}</span><small>${pct}%</small></div><progress max="100" value="${pct}"></progress></div>`;
const goalPct = g => percent(g.subs.filter(s => s.done).length, g.subs.length);
const none = `<p class="muted">—</p>`;
const tabs = (view, list) => list.map(m => btn('mode', t(m), mode[view] === m ? 'primary' : '', view + ':' + m)).join('');
const nav = () => btn('shift', t('prev'), '', '-1') + btn('shift', t('next'), '', '1');

function checklist(x) {
  return x.subs.map(s => `<div class="row ${s.done ? 'done' : ''}"><input type="checkbox" data-change="sub" data-id="${s.id}" ${s.done ? 'checked' : ''} aria-label="${esc(s.title)}"><span class="t" style="flex:1">${esc(s.title)}</span>${btn('delSub', icon('del'), 'icon', s.id)}</div>`).join('') +
    `<form data-form="sub" class="bar" style="flex-wrap:nowrap"><input name="title" aria-label="${t('add')}"><button class="btn">${t('add')}</button></form>`;
}

// Everything on one date. Planning uses the planned day, the calendar also shows deadlines.
function itemsOn(date, planning) {
  const link = (href, text) => `<a href="${href}" title="${esc(text)}">${esc(text)}</a>`;
  return [
    ...state.events.filter(e => e.date === date || (e.date < date && (e.repeat === 'daily' || (e.repeat === 'weekly' && new Date(e.date + 'T00:00').getDay() === new Date(date + 'T00:00').getDay()) || (e.repeat === 'monthly' && e.date.slice(8) === date.slice(8)))))
      .sort((a, b) => a.time.localeCompare(b.time)).map(e => `<a href="#" data-act="eventForm" data-id="${e.id}">◷ ${e.time} ${esc(e.title)}</a>`),
    ...state.tasks.filter(x => x.planned === date || (x.due === date && (!planning || !x.planned))).map(x => link('#task/' + x.id, `${x.done ? '✓ ' : ''}${x.time || ''} ${x.title}`)),
    ...state.projects.filter(p => p.due === date).map(p => link('#project/' + p.id, '⚑ ' + p.name)),
    ...state.goals.filter(g => g.target === date).map(g => link('#goal/' + g.id, '◎ ' + g.title))
  ].join('');
}

function grid(view) {
  const planning = view === 'planning', d = new Date(anchor + 'T00:00');
  if (mode[view] === 'month') {
    const first = new Date(d.getFullYear(), d.getMonth(), 1), count = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    return `<div class="cal">${range(weekStart(iso(first)), 7).map(x => `<div class="head">${fmt(new Date(x + 'T00:00'), { weekday: 'short' })}</div>`).join('')}${'<div></div>'.repeat(first.getDay())}${range(iso(first), count).map(x =>
      `<div class="${x === todayIso() ? 'today' : ''}">${btn('openDay', Number(x.slice(8)), 'icon', x)}${itemsOn(x, planning)}</div>`).join('')}</div>`;
  }
  const days = mode[view] === 'day' ? [anchor] : range(weekStart(anchor), 7);
  const free = state.tasks.filter(x => !x.done && !x.planned);
  return `<div class="cols">${days.map(x => panel(fmt(new Date(x + 'T00:00'), { weekday: 'long', day: 'numeric', month: 'short' }),
    `<div class="plan">${itemsOn(x, planning) || none}</div>` + (planning ? `<select data-change="plan" data-id="${x}" aria-label="${t('plan')}">${options([['', t('plan')], ...free.map(f => [f.id, f.title])], '')}</select>` : ''))).join('')}</div>`;
}

function streak(h) {
  const weekly = h.freq === 'weekly', has = d => h.log.some(x => weekly ? weekStart(x) === weekStart(d) : x === d);
  let d = todayIso(), n = 0;
  if (!has(d)) d = addDays(d, weekly ? -7 : -1); // the current period is still open
  while (has(d)) { n++; d = addDays(d, weekly ? -7 : -1); }
  return n;
}
// Share of periods completed over the last `days` days
function consistency(h, days) {
  const dates = range(addDays(todayIso(), 1 - days), days), key = d => h.freq === 'weekly' ? weekStart(d) : d;
  const periods = new Set(dates.map(key)), hit = new Set(h.log.filter(d => dates.includes(d)).map(key));
  return percent(hit.size, periods.size);
}
const habitRow = (h, dates) => `<div class="row" style="flex-wrap:wrap"><span style="flex:1">${esc(h.title)} <small>${t(h.freq)}, ${t('streak')}: ${streak(h)}</small></span>
  ${dates.map(d => btn('check', Number(d.slice(8)), 'icon ' + (h.log.includes(d) ? 'primary' : ''), h.id + ':' + d)).join('')}
  ${dates.length > 1 ? btn('habitForm', t('edit'), '', h.id) + btn('remove', icon('del'), 'icon', 'habits:' + h.id) : ''}</div>`;

Object.assign(VIEWS, {
  dashboard() {
    const now = todayIso(), open = state.tasks.filter(x => !x.done);
    const mine = state.tasks.filter(x => x.planned === now || x.due === now);
    return heading(t('welcome'), addButton() + btn('eventForm', t('addEvent')) + btn('goalForm', t('addGoal')) + btn('habitForm', t('addHabit'))) +
      `<p class="muted">${fmt(new Date(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <div class="stats">${[['total', state.tasks.length], ['pending', open.length], ['completed', state.tasks.length - open.length]].map(([k, n]) => `<div><strong>${n}</strong>${t(k)}</div>`).join('')}</div>
      ${bar(t('progressToday'), percent(mine.filter(x => x.done).length, mine.length))}
      <div class="cols">${panel(t('today'), taskList(mine))}${panel(t('priorities'), taskList(open.filter(x => x.priority === 'high').sort(byDue).slice(0, 6)))}
      ${panel(t('upcoming'), taskList(open.filter(x => x.due > now).sort(byDue).slice(0, 6)))}${panel(t('habits'), state.habits.map(h => habitRow(h, [now])).join('') || none)}</div>`;
  },
  planning: () => heading(t('planning'), tabs('planning', ['day', 'week', 'month']) + nav() + btn('eventForm', t('addEvent'), 'primary')) + `<p class="muted">${day(anchor)}</p>` + grid('planning'),
  calendar: () => heading(fmt(new Date(anchor + 'T00:00'), { month: 'long', year: 'numeric' }), tabs('calendar', ['week', 'month']) + nav()) + grid('calendar'),
  goals: () => heading(t('goals'), btn('goalForm', t('addGoal'), 'primary')) + `<div class="cols">${['short', 'long'].map(term => panel(t(term),
    state.goals.filter(g => g.term === term).map(g => `<a class="row" style="display:block" href="#goal/${g.id}">${bar(esc(g.title), goalPct(g))}<small>${catName(g.category)} ${day(g.target)}</small></a>`).join('') || none)).join('')}</div>`,
  goal(id) {
    const g = state.goals.find(g => g.id === id);
    if (!g) return heading(t('notFound'));
    return heading(esc(g.title), btn('goalForm', t('edit'), '', id) + btn('remove', t('del'), 'danger', 'goals:' + id)) +
      `<p>${t(g.term)}, ${catName(g.category)}, ${t('target')}: ${day(g.target) || t('none')}</p><p class="muted pre">${esc(g.desc)}</p>${bar(t('milestones'), goalPct(g))}${panel(t('milestones'), checklist(g))}`;
  },
  habits: () => heading(t('habits'), btn('habitForm', t('addHabit'), 'primary')) + `<section class="panel">${state.habits.map(h => habitRow(h, range(addDays(todayIso(), -6), 7))).join('') || none}</section>`,
  analytics() {
    const days = { day: 1, week: 7, month: 30 }[mode.analytics], dates = range(addDays(todayIso(), 1 - days), days);
    const done = state.tasks.filter(x => x.done && dates.includes(x.doneAt));
    return heading(t('analytics'), tabs('analytics', ['day', 'week', 'month'])) +
      `<div class="stats"><div><strong>${done.length}</strong>${t('completed')}</div><div><strong>${percent(state.goals.reduce((n, g) => n + goalPct(g), 0), state.goals.length * 100)}%</strong>${t('goals')}</div><div><strong>${percent(state.habits.reduce((n, h) => n + consistency(h, days), 0), state.habits.length * 100)}%</strong>${t('consistency')}</div></div>
      <div class="cols">${panel(t('categories').replace(t('categories'), t('category')), categories().map(([c, label]) => [label, done.filter(x => (x.category || 'Other') === c).length]).filter(r => r[1]).map(([label, n]) => bar(`${esc(label)} (${n})`, percent(n, done.length))).join('') || none)}
      ${panel(t('goals'), state.goals.map(g => bar(esc(g.title), goalPct(g))).join('') || none)}${panel(t('consistency'), state.habits.map(h => bar(esc(h.title), consistency(h, days))).join('') || none)}</div>`;
  }
});

// ---------- Notes, routines, focus and finance ----------
const link = (route, x) => x ? `<a href="#${route}/${x.id}"><b>${esc(x.title || x.name)}</b></a>` : '';
const rich = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^# (.*)$/gm, '<h2>$1</h2>').replace(/^- /gm, '• ');
const noteRows = list => list.map(n => `<div class="row">${link('note', n)}<small>${esc(catName(n.category))}</small></div>`).join('') || none;
const noteList = () => noteRows(state.notes.filter(n => (n.title + ' ' + n.body).toLowerCase().includes((filters.nq || '').toLowerCase()) && (!filters.ncat || n.category === filters.ncat)));
const minutesSince = (date, task) => state.sessions.filter(x => x.date >= date && (!task || x.task === task)).reduce((n, x) => n + x.minutes, 0);

const noteForm = id => editor('notes', id, t('notes'), { title: '', body: '', category: 'Other', task: '', project: '' },
  [['title', 'title'], ['body', 'body', 'area'], ['category', 'category', categories()],
   ['task', 'task', [['', t('none')], ...state.tasks.map(x => [x.id, x.title])]], ['project', 'project', [['', t('none')], ...state.projects.map(p => [p.id, p.name])]]]);
const routineForm = id => editor('routines', id, t('routines'), { title: '', freq: 'daily', period: '', subs: [] },
  [['title', 'title'], ['freq', 'repeat', [['daily', t('daily')], ['weekly', t('weekly')]]]]);
const SPEND = ['food', 'transport', 'bills', 'Health', 'Study', 'fun', 'Other'];
const spendOptions = () => SPEND.map(c => [c, t(c)]);
const entryForm = id => editor('entries', id, t('finance'), { title: '', amount: '', type: 'expense', category: 'Other', date: todayIso() },
  [['title', 'title'], ['amount', 'amount', 'number'], ['type', 'type', [['expense', t('expense')], ['income', t('income')]]], ['category', 'category', spendOptions()], ['date', 'date', 'date']]);
const budgetForm = id => editor('budgets', id, t('budgets'), { category: 'food', amount: '' }, [['category', 'category', spendOptions()], ['amount', 'amount', 'number']]);
const savingForm = id => editor('savings', id, t('savings'), { title: '', target: '', saved: 0 }, [['title', 'title'], ['target', 'amount', 'number'], ['saved', 'savedSoFar', 'number']]);
const value = n => Math.max(0, Number(n) || 0);
function money() {
  const list = state.entries.filter(e => e.date.slice(0, 7) === todayIso().slice(0, 7));
  const sum = (type, cat) => list.filter(e => e.type === type && (!cat || e.category === cat)).reduce((n, e) => n + value(e.amount), 0);
  return { sum, balance: state.entries.reduce((n, e) => n + (e.type === 'income' ? 1 : -1) * value(e.amount), 0) };
}
const tools = (form, list, id) => btn(form, t('edit'), '', id) + btn('remove', icon('del'), 'icon', list + ':' + id);

// Focus timer: the end time is stored, so it survives page changes and refreshes
const seconds = () => { const x = state.timer; return !x ? value(state.focusMin || 25) * 60 : x.end ? Math.max(0, Math.round((x.end - Date.now()) / 1000)) : x.left; };
const clock = () => `${String(Math.floor(seconds() / 60)).padStart(2, '0')}:${String(seconds() % 60).padStart(2, '0')}`;
function finishTimer() {
  const x = state.timer;
  if (!x) return;
  const minutes = Math.round((x.total - seconds()) / 60);
  if (x.phase === 'work' && minutes) state.sessions.push({ id: uid(), task: x.task, date: todayIso(), minutes });
  const rest = x.phase === 'work' && !seconds(), total = value(state.breakMin || 5) * 60;
  state.timer = rest ? { phase: 'rest', total, left: total, end: 0, task: x.task } : null;
  save('saved');
  render();
}
// Focus-end alert: a large banner at the top of the screen and a soft two-note chime
let audioCtx;
function unlockAudio() { // browsers only allow sound after a user action, so Start calls this
  try { audioCtx ||= new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch { /* sound is optional */ }
}
function chime() {
  try {
    unlockAudio();
    [660, 880].forEach((freq, i) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain(), at = audioCtx.currentTime + i * 0.3;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.12, at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(at);
      osc.stop(at + 1);
    });
  } catch { /* sound is optional */ }
}
function focusAlert() {
  return tfNotify('focusDone');
  $('.focus-alert')?.remove();
  const box = document.createElement('div');
  box.className = 'focus-alert';
  box.setAttribute('role', 'alert');
  box.innerHTML = `<span>${t('focusDone')}</span><button type="button" aria-label="${t('dismiss')}">×</button>`;
  box.querySelector('button').onclick = () => box.remove();
  document.body.append(box);
  chime();
  setTimeout(() => box.remove(), 9000);
}
setInterval(() => {
  if (!state.timer?.end) return;
  if (!seconds()) { if (state.timer.phase === 'work') focusAlert(); else toast('timeUp'); finishTimer(); }
  else if ($('#clock')) $('#clock').textContent = clock();
}, 1000);

Object.assign(VIEWS, {
  notes: () => heading(t('notes'), btn('noteForm', t('addNote'), 'primary')) +
    `<div class="bar" style="justify-content:start"><input type="search" data-input="nq" value="${esc(filters.nq)}" placeholder="${t('search')}" aria-label="${t('search')}"><select data-change="ncat" aria-label="${t('category')}">${options([['', t('all')], ...categories()], filters.ncat)}</select></div><section class="panel" id="notes">${noteList()}</section>`,
  note(id) {
    const n = state.notes.find(n => n.id === id);
    if (!n) return heading(t('notFound'));
    return heading(esc(n.title), btn('noteForm', t('edit'), '', id) + btn('remove', t('del'), 'danger', 'notes:' + id)) +
      `<p>${esc(catName(n.category))} ${link('task', state.tasks.find(x => x.id === n.task))} ${link('project', state.projects.find(p => p.id === n.project))}</p><section class="panel pre">${rich(n.body)}</section>`;
  },
  routine(id) {
    const r = state.routines.find(r => r.id === id);
    if (!r) return heading(t('notFound'));
    return heading(esc(r.title), btn('routineForm', t('edit'), '', id) + btn('remove', t('del'), 'danger', 'routines:' + id)) + panel(`${t('steps')} (${t(r.freq)})`, checklist(r));
  },
  focus() {
    const running = state.timer?.end, open = state.tasks.filter(x => !x.done);
    return heading(t('focus')) + `<section class="panel" style="text-align:center"><p>${t(state.timer?.phase || 'work')}</p><h1 id="clock" style="font-size:64px" dir="ltr">${clock()}</h1>
      <div class="bar" style="justify-content:center">${btn('timer', t(running ? 'pause' : 'start'), 'primary')}${btn('logTime', t('logTime'))}${btn('resetTimer', t('reset'))}</div></section>
      <section class="panel"><label>${t('task')}<select data-change="focusTask">${options([['', t('none')], ...open.map(x => [x.id, x.title])], state.focusTask)}</select></label>
      ${['focusMin', 'breakMin'].map(k => `<label>${t(k)}<input type="number" min="1" data-change="${k}" value="${esc(state[k])}"></label>`).join('')}
      <p>${t('focusTime')}, ${t('day')}: ${minutesSince(todayIso())} ${t('minutes')}</p></section>`;
  },
  finance() {
    const { sum, balance } = money();
    return heading(t('finance'), btn('entryForm', t('addEntry'), 'primary') + btn('budgetForm', t('addBudget')) + btn('savingForm', t('addSaving'))) +
      `<div class="stats">${[['income', sum('income')], ['expense', sum('expense')], ['balance', balance]].map(([k, n]) => `<div><strong>${n}</strong>${t(k)}${k === 'balance' ? '' : ' (' + t('month') + ')'}</div>`).join('')}</div>
      <div class="cols">${panel(t('budgets'), state.budgets.map(b => { const spent = sum('expense', b.category); return bar(`${t(b.category)}: ${spent} / ${value(b.amount)} ${spent > value(b.amount) ? `<b class="high">${t('over')}</b>` : ''}`, percent(spent, value(b.amount))) + `<div>${tools('budgetForm', 'budgets', b.id)}</div>`; }).join('') || none)}
      ${panel(t('savings'), state.savings.map(g => bar(`${esc(g.title)}: ${value(g.saved)} / ${value(g.target)}`, Math.min(100, percent(value(g.saved), value(g.target)))) + `<div>${tools('savingForm', 'savings', g.id)}</div>`).join('') || none)}</div>
      ${panel(t('finance'), [...state.entries].sort((a, b) => b.date.localeCompare(a.date)).map(e => `<div class="row"><span style="flex:1">${esc(e.title)} <small>${t(e.category)}, ${day(e.date)}</small></span><b class="${e.type === 'income' ? 'low' : 'high'}" dir="ltr">${e.type === 'income' ? '+' : '-'}${value(e.amount)}</b>${tools('entryForm', 'entries', e.id)}</div>`).join('') || none)}`;
  }
});

// Extend existing pages with the new data
const base = { ...VIEWS };
Object.assign(VIEWS, {
  task: id => base.task(id) + (state.tasks.some(x => x.id === id) ? panel(t('notes'), `<p>${t('focusTime')}: ${minutesSince('', id)} ${t('minutes')}</p>` + noteRows(state.notes.filter(n => n.task === id))) : ''),
  project(id) {
    const p = state.projects.find(p => p.id === id);
    return base.project(id) + (p ? `<div class="cols">${panel(t('milestones'), bar(t('milestones'), goalPct(p)) + checklist(p))}${panel(t('notes'), noteRows(state.notes.filter(n => n.project === id)))}</div>` : '');
  },
  habits() {
    return base.habits() + panel(t('routines'), state.routines.map(r => `<div class="row">${link('routine', r)}<small>${t(r.freq)}, ${goalPct(r)}%</small></div>`).join('') + `<div>${btn('routineForm', t('addRoutine'))}</div>`);
  },
  analytics() {
    const days = { day: 1, week: 7, month: 30 }[mode.analytics], dates = range(addDays(todayIso(), 1 - days), days);
    const total = minutesSince(dates[0]);
    return base.analytics() + panel(`${t('focusTime')}: ${total} ${t('minutes')}`, dates.map(d => [d, state.sessions.filter(x => x.date === d).reduce((n, x) => n + x.minutes, 0)]).filter(r => r[1]).map(([d, n]) => bar(`${day(d)} (${n})`, percent(n, total))).join('') || none);
  },
  dashboard() {
    const now = todayIso(), active = state.projects.filter(p => { const list = state.tasks.filter(x => x.project === p.id); return !list.length || list.some(x => !x.done); });
    const events = itemsOn(now, true);
    return base.dashboard() + `<div class="cols">${panel(t('day'), `<div class="plan">${events || none}</div>`)}
      ${panel(t('activeProjects'), active.map(p => `<a href="#project/${p.id}"><b>${esc(p.name)}</b>${progress(p.id)}</a>`).join('') || none)}
      ${panel(t('finance'), `<a href="#finance">${t('balance')}: <b>${money().balance}</b></a><a href="#focus">${t('focusTime')}: ${minutesSince(now)} ${t('minutes')}</a>`)}</div>`;
  }
});

// Routine checks start over every day or week
function resetRoutines() {
  state.routines.forEach(r => {
    const period = r.freq === 'weekly' ? weekStart(todayIso()) : todayIso();
    if (r.period !== period) { r.period = period; r.subs.forEach(x => x.done = false); }
  });
}

// ---------- Task management, archive and trash ----------
const msg = (key, n) => t(key).replace('{n}', n);
function trashTasks(list) {
  state.tasks = state.tasks.filter(x => !list.includes(x));
  state.trash.push(...list.map(x => ({ ...x, deletedAt: todayIso() })));
}
function archiveTasks(list) {
  state.tasks = state.tasks.filter(x => !list.includes(x));
  state.archive.push(...list);
}
// Move tasks back from state.trash or state.archive; a task already in the list is never duplicated
function restoreTasks(from, ids) {
  const items = state[from].filter(x => ids.includes(x.id));
  state[from] = state[from].filter(x => !ids.includes(x.id));
  items.forEach(({ deletedAt, ...task }) => {
    if (task.project && !state.projects.some(p => p.id === task.project)) task.project = '';
    if (!state.tasks.some(x => x.id === task.id)) state.tasks.push(task);
  });
  return items.length;
}
const BULK = {
  delDone: { list: () => state.tasks.filter(x => x.done), ask: 'cDelDone', label: 'del', cls: 'danger', run: trashTasks, done: 'tMoved' },
  archive: { list: () => state.tasks.filter(x => x.done), ask: 'cArchive', label: 'archiveBtn', cls: 'primary', run: archiveTasks, done: 'tArchived' },
  delAll: { list: () => state.tasks, ask: 'cDelAll', label: 'del', cls: 'danger', run: trashTasks, done: 'tMoved' }
};
function manage() {
  const done = state.tasks.filter(x => x.done).length;
  const item = (act, id, label, n, cls = '') => `<button type="button" class="btn ${cls}" style="justify-content:space-between" data-act="${act}" data-id="${id}" ${n ? '' : 'disabled'}><span>${t(label)}</span><span>${n}</span></button>`;
  openModal(`<h2>${t('manage')}</h2>${item('bulk', 'archive', 'archiveDone', done)}${item('restoreAll', 'archive', 'restoreArchive', state.archive.length)}
    ${item('bulk', 'delDone', 'delDone', done, 'danger')}${item('bulk', 'delAll', 'delAll', state.tasks.length, 'danger')}<div class="bar" style="justify-content:end">${btn('close', t('cancel'))}</div>`, () => {});
}
function restoreOne(ref) {
  const [from, id] = ref.split(':');
  toast('tRestored', '', restoreTasks(from, [id]));
  save(); render();
}
function restoreAll(from) {
  const n = restoreTasks(from === 'archive' ? 'archive' : 'trash', state[from === 'archive' ? 'archive' : 'trash'].map(x => x.id));
  if (modal.open) modal.close();
  if (n) { save(); toast('tRestored', '', n); }
  render();
}
const purgeOne = id => confirmAction(t('cPurge'), t('deleteForever'), 'danger', () => { state.trash = state.trash.filter(x => x.id !== id); save(); toast('tPurged', '', 1); });
const emptyTrash = () => {
  const n = state.trash.length;
  if (n) confirmAction(msg('cEmpty', n), t('emptyTrash'), 'danger', () => { state.trash = []; save(); toast('tPurged', '', n); });
};

Object.assign(VIEWS, {
  trash() {
    const n = state.trash.length, off = n ? '' : 'disabled';
    return heading(t('trash'), `<button type="button" class="btn" data-act="restoreAll" data-id="trash" ${off}>${t('restoreAll')} (${n})</button><button type="button" class="btn danger" data-act="emptyTrash" ${off}>${icon('del')}${t('emptyTrash')}</button>`) +
      (n ? panel(`${t('trash')} (${n})`, [...state.trash].reverse().map(x => `<div class="row"><span style="flex:1;overflow-wrap:anywhere"><span class="t">${esc(x.title)}</span> <small>${t('deletedOn')} ${day(x.deletedAt)}</small></span>
          <span class="tag ${x.priority}">${t(x.priority)}</span>${btn('restoreOne', t('restore'), '', 'trash:' + x.id)}${btn('purgeOne', icon('del'), 'icon danger', x.id)}</div>`).join(''))
        : `<section class="panel empty">${icon('trash').replace('<svg', '<svg class="big"')}<h2>${t('trashEmpty')}</h2><p class="muted">${t('trashHint')}</p></section>`);
  }
});

// ---------- Task status and smart reminders ----------
// Status follows the dates automatically; a task is overdue once its end date has passed.
function statusOf(x) {
  const now = todayIso();
  if (x.done) return 'completed';
  if (x.due && x.due < now) return 'overdue';
  if ((x.start && x.start <= now) || x.subs.some(s => s.done)) return 'inProgress';
  return 'notStarted';
}
const chip = x => `<span class="status s-${statusOf(x)}">${t(statusOf(x))}</span>`;
const canNotify = () => typeof Notification !== 'undefined' && Notification.permission === 'granted';
const NOTE = { soon: 'nSoon', late: 'nLate', done: 'nDone' };

// Sends one alert per task and kind. state.notified is the log that prevents repeats.
function notify(task, kind) {
  const key = task.id + ':' + kind;
  if (state.notified[key]) return false;
  state.notified[key] = todayIso();
  if (canNotify() && document.hidden) {
    try { new Notification('Madar', { body: msg(NOTE[kind], task.title) }); return true; } catch { /* fall back to the in-app alert */ }
  }
  toast(NOTE[kind], '', task.title, 7000);
  return true;
}
let lastDay = todayIso();
function checkReminders() {
  const now = todayIso(), tomorrow = addDays(now, 1);
  if (!state.remindersReady) { // first run on older data: tasks that are already late are not announced
    state.tasks.forEach(x => { if (!x.done && x.due && x.due < now) state.notified[x.id + ':late'] = now; });
    state.remindersReady = true;
  }
  let sent = 0;
  state.tasks.filter(x => !x.done && x.due).forEach(x => { // completed tasks are skipped, so their reminders stop
    if (x.due === tomorrow) sent += notify(x, 'soon');
    else if (x.due < now) sent += notify(x, 'late');
  });
  save();
  if (sent || lastDay !== now) { lastDay = now; render(); } // refresh statuses when the day changes
}
const baseSettings = VIEWS.settings;
VIEWS.settings = () => baseSettings() + `<section class="panel" style="max-width:420px"><h2>${t('notifications')}</h2>
  <p class="muted">${t(typeof Notification === 'undefined' ? 'notif_unsupported' : 'notif_' + Notification.permission)}</p>
  ${typeof Notification !== 'undefined' && Notification.permission === 'default' ? btn('askNotify', t('enableNotif'), 'primary') : ''}</section>`;

function render() {
  resetRoutines();
  const [route, id] = (location.hash.slice(1) || 'dashboard').split('/');
  const view = VIEWS[route] ? route : 'dashboard';
  anchor ||= todayIso();
  const section = { task: 'tasks', project: 'projects', goal: 'goals', note: 'notes', routine: 'habits' }[view] || view;
  Object.assign(document.documentElement, { lang: state.lang, dir: state.lang === 'ar' ? 'rtl' : 'ltr' });
  document.documentElement.dataset.theme = state.theme;
  $('#nav').innerHTML = ['dashboard', 'tasks', 'planning', 'projects', 'goals', 'habits', 'notes', 'focus', 'finance', 'calendar', 'analytics', 'trash', 'settings'].map(n => `<a href="#${n}" class="${n === section ? 'on' : ''}">${icon(n)}<span>${t(n)}</span>${n === 'trash' && state.trash.length ? `<small class="badge">${state.trash.length}</small>` : ''}</a>`).join('');
  $('#top').innerHTML = `<b>${t(section)}</b>${btn('lang', state.lang === 'ar' ? 'English' : 'العربية')}`;
  $('#view').innerHTML = VIEWS[view](id);
}

// ---------- Dialogs ----------
const modal = $('#modal');
function openModal(html, onSubmit) {
  modal.innerHTML = `<form novalidate>${html}</form>`;
  modal.querySelector('form').onsubmit = e => {
    e.preventDefault();
    if (onSubmit(Object.fromEntries(new FormData(e.target))) !== false) { modal.close(); render(); }
  };
  if (modal.open) modal.close(); // lets a dialog open another one
  modal.showModal();
}
const actions = (label, cls) => `<div class="bar" style="justify-content:end">${btn('close', t('cancel'))}<button class="btn ${cls}">${label}</button></div>`;
const confirmAction = (message, label, cls, onYes) => openModal(`${icon('warn').replace('<svg', '<svg class="warn"')}<h2>${message}</h2>${actions(label, cls)}`, onYes);
const confirmDelete = (key, onYes) => confirmAction(t(key), t('del'), 'danger', onYes);
const field = (key, control) => `<label>${t(key)}${control}</label>`;

// One reusable form dialog: fields are [key, label, type or options]
// Fields are [key, label, type]. A ['__more'] entry starts a collapsed "More options" group.
function formDialog(title, item, fields, onSave, extra = '', check) {
  const control = ([key, label, type = 'text']) => field(label,
    Array.isArray(type) ? `<select name="${key}">${options(type, item[key])}</select>` :
    type === 'area' ? `<textarea name="${key}" rows="3">${esc(item[key])}</textarea>` :
    `<input type="${type}" name="${key}" value="${esc(item[key])}">`);
  const split = fields.findIndex(f => f[0] === '__more'), main = split < 0 ? fields : fields.slice(0, split), more = split < 0 ? [] : fields.slice(split + 1);
  openModal(`<h2>${title}</h2>` + main.map(control).join('') +
    (more.length ? `<details class="more" ${item.id ? 'open' : ''}><summary>${t('moreOptions')}</summary>${more.map(control).join('')}</details>` : '') + extra + actions(t('save'), 'primary'), data => {
    const first = fields[0][0];
    data[first] = data[first].trim();
    if (!data[first]) { toast('required', 'error'); return false; }
    if (check && check(data) === false) return false;
    onSave(data);
  });
}
// Create or update an item in state[list]
function editor(list, ref, title, defaults, fields, extra, check) {
  const old = state[list].find(x => x.id === ref);
  formDialog(title, old || defaults, fields, data => {
    if (old) Object.assign(old, data); else state[list].push({ ...defaults, ...data, id: uid() });
    save(list === 'tasks' ? (old ? 'updated' : 'added') : 'saved');
  }, extra && old ? extra : '', check);
}
const repeats = () => [['', t('none')], ...['daily', 'weekly', 'monthly'].map(r => [r, t(r)])];
function taskForm(ref) {
  const [kind, id] = ref.split(':');
  editor('tasks', kind === 'edit' ? id : '', t(kind === 'edit' ? 'editTask' : 'addTask'),
    { title: '', desc: '', priority: 'medium', category: 'Other', start: '', due: '', planned: '', time: '', repeat: '', project: kind === 'new' ? id : '', done: false, subs: [], notes: '' },
    [['title', 'title'], ['desc', 'desc', 'area'], ['start', 'startDate', 'date'], ['due', 'endDate', 'date'], ['priority', 'priority', priorities()], ['category', 'category', categories()], ['__more'], ['planned', 'planned', 'date'], ['time', 'time', 'time'], ['repeat', 'repeat', repeats()],
     ['project', 'project', [['', t('none')], ...state.projects.map(p => [p.id, p.name])]]],
    '', data => { if (data.start && data.due && data.start > data.due) { toast('dateOrder', 'error'); return false; } });
}
const projectForm = id => editor('projects', id, t(id ? 'editProject' : 'addProject'), { name: '', desc: '', due: '', subs: [] }, [['name', 'name'], ['desc', 'desc', 'area'], ['due', 'due', 'date']]);
const goalForm = id => editor('goals', id, t('goal'), { title: '', desc: '', term: 'short', category: 'Other', target: '', subs: [] },
  [['title', 'title'], ['desc', 'desc', 'area'], ['term', 'term', [['short', t('short')], ['long', t('long')]]], ['category', 'category', categories()], ['target', 'target', 'date']]);
const habitForm = id => editor('habits', id, t('habit'), { title: '', freq: 'daily', category: 'Health', log: [] },
  [['title', 'title'], ['freq', 'repeat', [['daily', t('daily')], ['weekly', t('weekly')]]], ['category', 'category', categories()]]);
const eventForm = id => editor('events', id, t('event'), { title: '', date: anchor, time: '09:00', repeat: '' },
  [['title', 'title'], ['date', 'date', 'date'], ['time', 'time', 'time'], ['repeat', 'repeat', repeats()]], btn('remove', t('del'), 'danger', 'events:' + id));

// ---------- Events ----------
const currentTask = () => [...state.tasks, ...state.goals, ...state.projects, ...state.routines].find(x => x.id === location.hash.split('/')[1]);
function toggle(id) {
  const x = state.tasks.find(x => x.id === id);
  x.done = !x.done;
  x.doneAt = x.done ? todayIso() : '';
  if (x.done && x.repeat && !x.spawned) { // create the next occurrence once
    const next = date => {
      if (!date) return '';
      if (x.repeat !== 'monthly') return addDays(date, x.repeat === 'daily' ? 1 : 7);
      const [y, m, d] = date.split('-').map(Number);
      return iso(new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate())));
    };
    x.spawned = true;
    state.tasks.push({ ...x, id: uid(), done: false, doneAt: '', spawned: false, due: next(x.due || (x.planned ? '' : todayIso())), planned: next(x.planned), start: next(x.start), subs: x.subs.map(s => ({ ...s, done: false })) });
  }
  const celebrated = x.done && notify(x, 'done'); // the success message replaces the plain toast, once
  save(celebrated ? '' : x.done ? 'done' : 'reopened');
  render();
}
const ACTIONS = {
  taskForm: ref => taskForm(ref), projectForm, toggle,
  close: () => modal.close(),
  lang: () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; save(); render(); },
  goalForm, habitForm, eventForm, noteForm, routineForm, entryForm, budgetForm, savingForm,
  timer: () => {
    unlockAudio();
    const x = state.timer;
    if (x?.end) { x.left = seconds(); x.end = 0; }
    else {
      const total = x ? x.total : seconds();
      state.timer = { phase: x?.phase || 'work', task: x ? x.task : state.focusTask, total, left: x ? x.left : total };
      state.timer.end = Date.now() + state.timer.left * 1000;
    }
    save(); render();
  },
  logTime: finishTimer,
  resetTimer: () => { state.timer = null; save(); render(); },
  mode: ref => { const [view, m] = ref.split(':'); mode[view] = m; render(); },
  shift: n => {
    const view = location.hash.slice(1), d = new Date(anchor + 'T00:00');
    if (mode[view] === 'month') { d.setDate(1); d.setMonth(d.getMonth() + Number(n)); anchor = iso(d); }
    else anchor = addDays(anchor, Number(n) * (mode[view] === 'week' ? 7 : 1));
    render();
  },
  openDay: date => { anchor = date; mode.planning = 'day'; if (location.hash === '#planning') render(); else location.hash = 'planning'; },
  check: ref => {
    const [id, date] = ref.split(':'), h = state.habits.find(h => h.id === id);
    h.log = h.log.includes(date) ? h.log.filter(d => d !== date) : [...h.log, date];
    save('updated'); render();
  },
  remove: ref => {
    const [list, id] = ref.split(':');
    modal.close();
    confirmDelete('confirmItem', () => {
      state[list] = state[list].filter(x => (x.id || x) !== id);
      save('removed');
      if (location.hash.endsWith('/' + id)) location.hash = { goals: 'goals', notes: 'notes', routines: 'habits' }[list];
    });
  },
  delTask: id => confirmDelete('confirmTask', () => { trashTasks(state.tasks.filter(x => x.id === id)); save(); toast('tMoved', '', 1); location.hash = 'tasks'; }),
  askNotify: () => Notification.requestPermission().then(render),
  manage, restoreOne, restoreAll, purgeOne, emptyTrash,
  bulk: kind => { const b = BULK[kind], list = b.list(); if (list.length) confirmAction(msg(b.ask, list.length), t(b.label), b.cls, () => { b.run(list); save(); toast(b.done, '', list.length); }); },
  delProject: id => confirmDelete('confirmProject', () => {
    state.projects = state.projects.filter(p => p.id !== id);
    state.tasks.forEach(x => { if (x.project === id) x.project = ''; });
    save('removed'); location.hash = 'projects';
  }),
  delSub: id => confirmDelete('confirmSub', () => { const x = currentTask(); x.subs = x.subs.filter(s => s.id !== id); save('removed'); })
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) { e.preventDefault(); ACTIONS[el.dataset.act](el.dataset.id); }
});
document.addEventListener('change', e => {
  const { change, id } = e.target.dataset, value = e.target.value;
  if (!change) return;
  if (change === 'toggle') return toggle(id);
  if (change === 'plan') { const x = state.tasks.find(x => x.id === value); if (x) { x.planned = id; save('updated'); } }
  else if (change === 'sub') { const s = currentTask().subs.find(s => s.id === id); s.done = !s.done; save('updated'); }
  else if (['lang', 'theme', 'focusMin', 'breakMin', 'focusTask'].includes(change)) { state[change] = value; save('saved'); }
  else filters[change] = value;
  render();
});
document.addEventListener('input', e => {
  if (e.target.dataset.input !== 'q') return;
  filters.q = e.target.value;
  $('#list').innerHTML = taskList(filtered()); // keeps focus in the search box
});
document.addEventListener('input', e => {
  if (e.target.dataset.input !== 'nq') return;
  filters.nq = e.target.value;
  $('#notes').innerHTML = noteList();
});
document.addEventListener('submit', e => {
  const kind = e.target.dataset.form;
  if (!kind) return;
  e.preventDefault();
  const x = currentTask(), data = new FormData(e.target);
  if (kind === 'category') {
    const name = data.get('title').trim().replace(/:/g, '');
    if (!name || categories().some(c => c.includes(name))) return toast('required', 'error');
    state.categories.push(name);
  }
  else if (kind === 'notes') x.notes = data.get('notes');
  else {
    const title = data.get('title').trim();
    if (!title) return toast('required', 'error');
    x.subs.push({ id: uid(), title, done: false });
  }
  save('updated');
  render();
});
addEventListener('hashchange', () => { if (modal.open) modal.close(); render(); scrollTo(0, 0); });
render();

// ---------- Intro screen (shown once per browser session) ----------
(() => {
  const intro = $('#intro');
  if (!intro) return;
  const finish = () => intro.remove();
  let seen = false;
  try { seen = sessionStorage.getItem('taskflow-intro'); sessionStorage.setItem('taskflow-intro', '1'); } catch { seen = true; }
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
  intro.addEventListener('animationend', e => { if (e.animationName === 'peel-page') finish(); });
  setTimeout(finish, 3400); // fallback if the animation event never fires
})();

// Check reminders when the app opens, every minute, and when the tab becomes visible again
checkReminders();
setInterval(checkReminders, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkReminders(); });
