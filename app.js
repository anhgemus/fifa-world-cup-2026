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
