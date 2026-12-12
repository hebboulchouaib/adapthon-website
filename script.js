const CONFIG = {
  eventStart: '',
  registerUrl: ''
};

const DAYS = {
  1: {
    phase: 'Phase 1 · Build',
    title: 'Launch',
    text: 'The client presents the brief, the rules are explained, teams are formed and development starts.',
    slots: [
      ['09:00', 'Check-in'],
      ['09:30', 'Welcome ceremony'],
      ['10:00', 'Event and rules briefing'],
      ['10:30', 'Client and project briefing'],
      ['11:00', 'Q&A session'],
      ['11:30', 'Team formation and role assignment'],
      ['12:00', 'Lunch break', true],
      ['13:00', 'Phase 1 development kick-off']
    ]
  },
  2: {
    phase: 'Phase 1 · Build',
    title: 'Development',
    text: 'A full day on the Phase 1 scope, with a progress review before the end.',
    slots: [
      ['09:00', 'Team check-in'],
      ['09:30', 'Feature development'],
      ['12:00', 'Lunch break', true],
      ['13:00', 'Development continuation'],
      ['15:00', 'Break', true],
      ['15:30', 'Testing and progress review']
    ]
  },
  3: {
    phase: 'Phase 1 · Build',
    title: 'Finish and hand over',
    text: 'Finish the work, write the handover package and submit the project.',
    slots: [
      ['09:00', 'Progress check-in'],
      ['09:30', 'Feature finalization'],
      ['12:00', 'Lunch break', true],
      ['13:00', 'Testing and bug fixing'],
      ['14:30', 'Technical documentation'],
      ['15:30', 'Project submission']
    ]
  },
  4: {
    phase: 'Review',
    title: 'Jury review',
    text: 'No work for the teams today. The jury goes through every project against the published checklist and decides who moves on.',
    slots: [
      ['09:00', 'Jury check-in and preparation'],
      ['09:30', 'Project evaluation'],
      ['12:00', 'Lunch break', true],
      ['16:00', 'Jury deliberation']
    ]
  },
  5: {
    phase: 'Phase 2 · Inherit',
    title: 'The relay starts',
    text: 'Projects are drawn at random. Read the code you received, get it running and plan what to fix.',
    slots: [
      ['09:00', 'Qualified teams check-in'],
      ['09:30', 'Phase 2 briefing'],
      ['10:00', 'Random project assignment'],
      ['10:30', 'Project discovery and analysis'],
      ['12:00', 'Lunch break', true],
      ['13:00', 'Code setup and understanding'],
      ['15:00', 'Issue identification and improvement planning']
    ]
  },
  6: {
    phase: 'Phase 2 · Inherit',
    title: 'Fix and improve',
    text: 'Bug fixing in the morning, new features and improvements in the afternoon.',
    slots: [
      ['09:00', 'Progress check-in'],
      ['09:30', 'Bug fixing'],
      ['12:00', 'Lunch break', true],
      ['13:00', 'Feature development and improvements'],
      ['15:00', 'Break', true],
      ['15:30', 'Testing and project finalization']
    ]
  },
  7: {
    phase: 'Phase 2 · Final',
    title: 'Final presentations',
    text: 'Each team presents what it changed in the project it inherited. The jury deliberates and the winners are announced.',
    slots: [
      ['09:00', 'Check-in'],
      ['09:30', 'Closing ceremony'],
      ['10:00', 'Final project presentations'],
      ['11:00', 'Final jury deliberation'],
      ['12:00', 'Lunch break', true],
      ['14:00', 'Winners announcement and awards'],
      ['14:30', 'Closing remarks and thanks']
    ]
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const THEME_COLORS = { dark: '#000000', light: '#f3ecdf' };

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  if (themeMeta) themeMeta.setAttribute('content', THEME_COLORS[theme]);
}

applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try { localStorage.setItem('adapthon-theme', next); } catch (e) {}
});

const header = document.querySelector('.site-header');
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');

function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('is-open', open);
}

burger.addEventListener('click', () => {
  setMenu(burger.getAttribute('aria-expanded') !== 'true');
});

nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

document.querySelectorAll('[data-register]').forEach((link) => {
  if (CONFIG.registerUrl) {
    link.href = CONFIG.registerUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    return;
  }

  link.classList.add('is-disabled');
  link.setAttribute('aria-disabled', 'true');
  link.addEventListener('click', (e) => e.preventDefault());

  const arrow = link.querySelector('svg');
  const label = link.classList.contains('btn--sm') ? 'Opens soon' : 'Registration opens soon';
  link.textContent = label;
  if (arrow && !link.classList.contains('btn--sm')) link.appendChild(arrow);
});

const cdLabel = document.getElementById('cd-label');
const cdGrid = document.getElementById('cd-grid');

function pad(n) {
  return String(n).padStart(2, '0');
}

function tick() {
  const start = new Date(CONFIG.eventStart).getTime();
  const diff = start - Date.now();

  if (diff <= 0) {
    cdGrid.hidden = true;
    cdLabel.hidden = false;
    cdLabel.textContent = 'The relay has started';
    return false;
  }

  const s = Math.floor(diff / 1000);
  cdGrid.querySelector('[data-unit="days"]').textContent = pad(Math.floor(s / 86400));
  cdGrid.querySelector('[data-unit="hours"]').textContent = pad(Math.floor((s % 86400) / 3600));
  cdGrid.querySelector('[data-unit="minutes"]').textContent = pad(Math.floor((s % 3600) / 60));
  cdGrid.querySelector('[data-unit="seconds"]').textContent = pad(s % 60);
  return true;
}

if (CONFIG.eventStart && !Number.isNaN(new Date(CONFIG.eventStart).getTime())) {
  cdLabel.textContent = 'Starts in';
  cdGrid.hidden = false;
  if (tick()) setInterval(tick, 1000);
}

const tabs = Array.from(document.querySelectorAll('.day'));
const panel = document.getElementById('day-panel');
const pPhase = document.getElementById('panel-phase');
const pTitle = document.getElementById('panel-title');
const pText = document.getElementById('panel-text');
const pSlots = document.getElementById('panel-slots');

function showDay(n, focus) {
  const day = DAYS[n];

  tabs.forEach((tab) => {
    const active = tab.dataset.day === String(n);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active) {
      panel.setAttribute('aria-labelledby', tab.id);
      if (focus) tab.focus();
    }
  });

  pPhase.textContent = 'Day ' + n + ' · ' + day.phase;
  pTitle.textContent = day.title;
  pText.textContent = day.text;

  pSlots.innerHTML = '';
  day.slots.forEach(([time, label, isBreak]) => {
    const li = document.createElement('li');
    if (isBreak) li.className = 'is-break';
    const t = document.createElement('time');
    t.textContent = time;
    const span = document.createElement('span');
    span.textContent = label;
    li.append(t, span);
    pSlots.appendChild(li);
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showDay(Number(tab.dataset.day)));

  tab.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    showDay(Number(tabs[next].dataset.day), true);
  });
});

showDay(1);

const items = document.querySelectorAll('.faq details');

items.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    items.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const reveals = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

document.getElementById('year').textContent = new Date().getFullYear();
