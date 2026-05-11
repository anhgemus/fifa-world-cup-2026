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

  // Update only changed values with tick animation
  Object.keys(values).forEach((key) => {
    const el = { days: daysEl, hours: hoursEl, minutes: minutesEl, seconds: secondsEl }[key];
    if (values[key] !== previousValues[key]) {
      el.textContent = values[key];
      el.classList.remove('tick');
      // Trigger reflow to restart animation
      void el.offsetWidth;
      el.classList.add('tick');
    }
    previousValues[key] = values[key];
  });
}

// Update immediately, then every second
updateCountdown();
setInterval(updateCountdown, 1000);
