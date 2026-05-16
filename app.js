// FIFA World Cup 2026 Countdown
// Opening match: Thursday, June 11, 2026 at 7:00 PM ET (23:00 UTC)

const TARGET_DATE = new Date('2026-06-11T23:00:00Z').getTime();

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let previousValues = {
  days: null,
  hours: null,
  minutes: null,
  seconds: null
};

// --- Countdown ---
function updateCountdown() {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    daysEl.textContent = '000';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const values = {
    days: String(days).padStart(3, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0')
  };

  Object.keys(values).forEach((key) => {
    const el = { days: daysEl, hours: hoursEl, minutes: minutesEl, seconds: secondsEl }[key];
    if (values[key] !== previousValues[key]) {
      el.textContent = values[key];
      el.classList.remove('tick');
      void el.offsetWidth;
      el.classList.add('tick');
    }
    previousValues[key] = values[key];
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// --- Dark Mode Toggle ---
const themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    setTheme(e.matches ? 'dark' : 'light');
  }
});

// --- Mobile Menu ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

function closeMobileMenu() {
  mobileMenuBtn.classList.remove('active');
  navLinks.classList.remove('open');
  document.body.classList.remove('nav-open');
}

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileMenuBtn.classList.toggle('active', isOpen);
  document.body.classList.toggle('nav-open', isOpen);
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav') && navLinks.classList.contains('open')) {
    closeMobileMenu();
  }
});

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    closeMobileMenu();
    mobileMenuBtn.focus();
  }
});

// --- Scroll Reveal ---
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// --- Active Nav Link on Scroll ---
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// --- Back to Top ---
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Group Search ---
const groupSearch = document.getElementById('group-search');

if (groupSearch) {
  groupSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.group-card');

    cards.forEach(card => {
      const teams = card.querySelectorAll('.group-team-name');
      let match = false;

      teams.forEach(team => {
        if (team.textContent.toLowerCase().includes(query)) {
          match = true;
        }
      });

      if (query === '' || match) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
}

// --- Country flag emoji helper ---
function getFlag(country) {
  const flags = {
    "Mexico": "🇲🇽", "South Africa": "🇿🇦", "South Korea": "🇰🇷", "Czech Republic": "🇨🇿",
    "Canada": "🇨🇦", "Bosnia and Herzegovina": "🇧🇦", "Qatar": "🇶🇦", "Switzerland": "🇨🇭",
    "Brazil": "🇧🇷", "Morocco": "🇲🇦", "Haiti": "🇭🇹", "Scotland": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "United States": "🇺🇸", "Paraguay": "🇵🇾", "Australia": "🇦🇺", "Turkey": "🇹🇷",
    "Germany": "🇩🇪", "Curaçao": "🇨🇼", "Ivory Coast": "🇨🇮", "Ecuador": "🇪🇨",
    "Netherlands": "🇳🇱", "Japan": "🇯🇵", "Sweden": "🇸🇪", "Tunisia": "🇹🇳",
    "Belgium": "🇧🇪", "Egypt": "🇪🇬", "Iran": "🇮🇷", "New Zealand": "🇳🇿",
    "Spain": "🇪🇸", "Cape Verde": "🇨🇻", "Saudi Arabia": "🇸🇦", "Uruguay": "🇺🇾",
    "France": "🇫🇷", "Senegal": "🇸🇳", "Iraq": "🇮🇶", "Norway": "🇳🇴",
    "Argentina": "🇦🇷", "Algeria": "🇩🇿", "Austria": "🇦🇹", "Jordan": "🇯🇴",
    "Portugal": "🇵🇹", "DR Congo": "🇨🇩", "Uzbekistan": "🇺🇿", "Colombia": "🇨🇴",
    "England": "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "Croatia": "🇭🇷", "Ghana": "🇬🇭", "Panama": "🇵🇦"
  };
  return flags[country] || "⚽";
}

// --- Render Groups ---
function renderGroups() {
  const grid = document.getElementById('groups-grid');
  const groupOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  grid.innerHTML = groupOrder.map((groupKey, idx) => {
    const group = GROUPS[groupKey];
    const seeds = ['Pot 1', 'Pot 2', 'Pot 3', 'Pot 4'];
    return `
      <div class="group-card">
        <div class="group-header">
          <div class="group-name">Group ${groupKey}</div>
        </div>
        <div class="group-teams">
          ${group.teams.map((team, i) => `
            <div class="group-team">
              <span class="group-team-seed">${seeds[i]}</span>
              <span class="group-team-flag">${getFlag(team)}</span>
              <span class="group-team-name">${team}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

// --- Render Fixtures ---
let activeFixtureGroup = 'A';

function renderFixtureTabs() {
  const tabs = document.getElementById('fixtures-tabs');
  const groupOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  tabs.innerHTML = groupOrder.map(key => `
    <button class="fixture-tab ${key === activeFixtureGroup ? 'active' : ''}"
            data-group="${key}">
      Group ${key}
    </button>
  `).join('');

  tabs.querySelectorAll('.fixture-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeFixtureGroup = tab.dataset.group;
      renderFixtureTabs();
      renderFixtures();
    });
  });
}

function renderFixtures() {
  const content = document.getElementById('fixtures-content');
  const group = GROUPS[activeFixtureGroup];

  content.innerHTML = group.matches.map((match, idx) => `
    <div class="fixture-match">
      <div class="fixture-date">${match.date}<br>${match.time}</div>
      <div class="fixture-team home">
        <span class="fixture-team-name">${match.home}</span>
        <span class="fixture-team-flag">${getFlag(match.home)}</span>
      </div>
      <div class="fixture-vs">vs</div>
      <div class="fixture-team away">
        <span class="fixture-team-flag">${getFlag(match.away)}</span>
        <span class="fixture-team-name">${match.away}</span>
      </div>
      <div class="fixture-venue">
        ${match.venue}
        <span class="fixture-venue-city">${match.city}</span>
      </div>
    </div>
  `).join('');
}

// --- Render Knockout Bracket ---
function renderBracket() {
  const container = document.querySelector('.bracket-rounds');
  const stages = ['roundOf32', 'roundOf16', 'quarterFinals', 'semiFinals', 'final'];

  container.innerHTML = stages.map(stageKey => {
    const stage = KNOCKOUT_STAGES[stageKey];
    const matchesPerColumn = stageKey === 'roundOf32' ? 8 : stageKey === 'roundOf16' ? 4 : stageKey === 'quarterFinals' ? 2 : stageKey === 'semiFinals' ? 2 : 1;

    // Split matches into columns for round of 32
    const columns = stageKey === 'roundOf32'
      ? [stage.matches.slice(0, 8), stage.matches.slice(8, 16)]
      : [stage.matches];

    return `
      <div class="bracket-round">
        <div class="bracket-round-header">${stage.label}</div>
        ${columns.map(col => `
          <div style="display:flex;flex-direction:column;gap:16px;">
            ${col.map(match => `
              <div class="bracket-match">
                <div class="bracket-match-header">
                  <span class="bracket-match-id">${match.id}</span>
                  <span class="bracket-match-date">${match.date}</span>
                </div>
                <div class="bracket-team">
                  <span class="bracket-team-seed">${match.home}</span>
                  <span class="bracket-team-score">—</span>
                </div>
                <div class="bracket-team">
                  <span class="bracket-team-seed">${match.away}</span>
                  <span class="bracket-team-score">—</span>
                </div>
                <div class="bracket-venue">${match.venue}, ${match.city}</div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;
  }).join('');
}

// --- Initialize ---
renderGroups();
renderFixtureTabs();
renderFixtures();
renderBracket();
