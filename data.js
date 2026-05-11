// FIFA World Cup 2026 — Group Draw Results (December 5, 2025)
const GROUPS = {
  A: {
    teams: ["Mexico", "South Africa", "South Korea", "Czech Republic"],
    matches: [
      { date: "Jun 11", time: "21:00", home: "Mexico", away: "South Africa", venue: "Estadio Azteca", city: "Mexico City" },
      { date: "Jun 11", time: "21:00", home: "South Korea", away: "Czech Republic", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 15", time: "18:00", home: "Mexico", away: "South Korea", venue: "Estadio Azteca", city: "Mexico City" },
      { date: "Jun 15", time: "21:00", home: "Czech Republic", away: "South Africa", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 19", time: "18:00", home: "South Africa", away: "South Korea", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 19", time: "21:00", home: "Czech Republic", away: "Mexico", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  B: {
    teams: ["Canada", "Bosnia and Herzegovina", "Qatar", "Switzerland"],
    matches: [
      { date: "Jun 12", time: "18:00", home: "Canada", away: "Bosnia and Herzegovina", venue: "BMO Field", city: "Toronto" },
      { date: "Jun 12", time: "21:00", home: "Qatar", away: "Switzerland", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 16", time: "18:00", home: "Canada", away: "Qatar", venue: "BMO Field", city: "Toronto" },
      { date: "Jun 16", time: "21:00", home: "Switzerland", away: "Bosnia and Herzegovina", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 20", time: "18:00", home: "Bosnia and Herzegovina", away: "Qatar", venue: "Gillette Stadium", city: "Foxborough" },
      { date: "Jun 20", time: "21:00", home: "Switzerland", away: "Canada", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  C: {
    teams: ["Brazil", "Morocco", "Haiti", "Scotland"],
    matches: [
      { date: "Jun 12", time: "18:00", home: "Brazil", away: "Morocco", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { date: "Jun 12", time: "21:00", home: "Haiti", away: "Scotland", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 16", time: "18:00", home: "Brazil", away: "Haiti", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { date: "Jun 16", time: "21:00", home: "Scotland", away: "Morocco", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 20", time: "18:00", home: "Morocco", away: "Haiti", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 20", time: "21:00", home: "Scotland", away: "Brazil", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  D: {
    teams: ["United States", "Paraguay", "Australia", "Turkey"],
    matches: [
      { date: "Jun 12", time: "18:00", home: "United States", away: "Paraguay", venue: "Lincoln Financial Field", city: "Philadelphia" },
      { date: "Jun 12", time: "21:00", home: "Australia", away: "Turkey", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 16", time: "18:00", home: "United States", away: "Australia", venue: "Lincoln Financial Field", city: "Philadelphia" },
      { date: "Jun 16", time: "21:00", home: "Turkey", away: "Paraguay", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 20", time: "18:00", home: "Paraguay", away: "Australia", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 20", time: "21:00", home: "Turkey", away: "United States", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  E: {
    teams: ["Germany", "Curaçao", "Ivory Coast", "Ecuador"],
    matches: [
      { date: "Jun 13", time: "18:00", home: "Germany", away: "Curaçao", venue: "Arrowhead Stadium", city: "Kansas City" },
      { date: "Jun 13", time: "21:00", home: "Ivory Coast", away: "Ecuador", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 17", time: "18:00", home: "Germany", away: "Ivory Coast", venue: "Arrowhead Stadium", city: "Kansas City" },
      { date: "Jun 17", time: "21:00", home: "Ecuador", away: "Curaçao", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 21", time: "18:00", home: "Curaçao", away: "Ivory Coast", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 21", time: "21:00", home: "Ecuador", away: "Germany", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  F: {
    teams: ["Netherlands", "Japan", "Sweden", "Tunisia"],
    matches: [
      { date: "Jun 13", time: "18:00", home: "Netherlands", away: "Japan", venue: "MetLife Stadium", city: "East Rutherford" },
      { date: "Jun 13", time: "21:00", home: "Sweden", away: "Tunisia", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 17", time: "18:00", home: "Netherlands", away: "Sweden", venue: "MetLife Stadium", city: "East Rutherford" },
      { date: "Jun 17", time: "21:00", home: "Tunisia", away: "Japan", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 21", time: "18:00", home: "Japan", away: "Sweden", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 21", time: "21:00", home: "Tunisia", away: "Netherlands", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  G: {
    teams: ["Belgium", "Egypt", "Iran", "New Zealand"],
    matches: [
      { date: "Jun 14", time: "18:00", home: "Belgium", away: "Egypt", venue: "Mercedes-Benz Stadium", city: "Atlanta" },
      { date: "Jun 14", time: "21:00", home: "Iran", away: "New Zealand", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 18", time: "18:00", home: "Belgium", away: "Iran", venue: "Mercedes-Benz Stadium", city: "Atlanta" },
      { date: "Jun 18", time: "21:00", home: "New Zealand", away: "Egypt", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 22", time: "18:00", home: "Egypt", away: "Iran", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 22", time: "21:00", home: "New Zealand", away: "Belgium", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  H: {
    teams: ["Spain", "Cape Verde", "Saudi Arabia", "Uruguay"],
    matches: [
      { date: "Jun 14", time: "18:00", home: "Spain", away: "Cape Verde", venue: "MetLife Stadium", city: "East Rutherford" },
      { date: "Jun 14", time: "21:00", home: "Saudi Arabia", away: "Uruguay", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 18", time: "18:00", home: "Spain", away: "Saudi Arabia", venue: "MetLife Stadium", city: "East Rutherford" },
      { date: "Jun 18", time: "21:00", home: "Uruguay", away: "Cape Verde", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 22", time: "18:00", home: "Cape Verde", away: "Saudi Arabia", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 22", time: "21:00", home: "Uruguay", away: "Spain", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  I: {
    teams: ["France", "Senegal", "Iraq", "Norway"],
    matches: [
      { date: "Jun 15", time: "18:00", home: "France", away: "Senegal", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { date: "Jun 15", time: "21:00", home: "Iraq", away: "Norway", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 19", time: "18:00", home: "France", away: "Iraq", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { date: "Jun 19", time: "21:00", home: "Norway", away: "Senegal", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 23", time: "18:00", home: "Senegal", away: "Iraq", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 23", time: "21:00", home: "Norway", away: "France", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  J: {
    teams: ["Argentina", "Algeria", "Austria", "Jordan"],
    matches: [
      { date: "Jun 15", time: "18:00", home: "Argentina", away: "Algeria", venue: "Gillette Stadium", city: "Foxborough" },
      { date: "Jun 15", time: "21:00", home: "Austria", away: "Jordan", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 19", time: "18:00", home: "Argentina", away: "Austria", venue: "Gillette Stadium", city: "Foxborough" },
      { date: "Jun 19", time: "21:00", home: "Jordan", away: "Algeria", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 23", time: "18:00", home: "Algeria", away: "Austria", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 23", time: "21:00", home: "Jordan", away: "Argentina", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  K: {
    teams: ["Portugal", "DR Congo", "Uzbekistan", "Colombia"],
    matches: [
      { date: "Jun 16", time: "18:00", home: "Portugal", away: "DR Congo", venue: "Lumen Field", city: "Seattle" },
      { date: "Jun 16", time: "21:00", home: "Uzbekistan", away: "Colombia", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 20", time: "18:00", home: "Portugal", away: "Uzbekistan", venue: "Lumen Field", city: "Seattle" },
      { date: "Jun 20", time: "21:00", home: "Colombia", away: "DR Congo", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 24", time: "18:00", home: "DR Congo", away: "Uzbekistan", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 24", time: "21:00", home: "Colombia", away: "Portugal", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  L: {
    teams: ["England", "Croatia", "Ghana", "Panama"],
    matches: [
      { date: "Jun 16", time: "18:00", home: "England", away: "Croatia", venue: "Levi's Stadium", city: "Santa Clara" },
      { date: "Jun 16", time: "21:00", home: "Ghana", away: "Panama", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 20", time: "18:00", home: "England", away: "Ghana", venue: "Levi's Stadium", city: "Santa Clara" },
      { date: "Jun 20", time: "21:00", home: "Panama", away: "Croatia", venue: "SoFi Stadium", city: "Inglewood" },
      { date: "Jun 24", time: "18:00", home: "Croatia", away: "Ghana", venue: "NRG Stadium", city: "Houston" },
      { date: "Jun 24", time: "21:00", home: "Panama", away: "England", venue: "AT&T Stadium", city: "Arlington" }
    ]
  }
};

// Knockout stage structure
const KNOCKOUT_STAGES = {
  roundOf32: {
    label: "Round of 32",
    dates: "Jun 27 – Jul 2",
    matches: [
      { id: "R32-1", home: "A1", away: "B3", date: "Jun 27", venue: "Estadio Azteca", city: "Mexico City" },
      { id: "R32-2", home: "C1", away: "D3", date: "Jun 27", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { id: "R32-3", home: "E1", away: "F3", date: "Jun 28", venue: "MetLife Stadium", city: "East Rutherford" },
      { id: "R32-4", home: "G1", away: "H3", date: "Jun 28", venue: "Mercedes-Benz Stadium", city: "Atlanta" },
      { id: "R32-5", home: "I1", away: "J3", date: "Jun 29", venue: "Gillette Stadium", city: "Foxborough" },
      { id: "R32-6", home: "K1", away: "L3", date: "Jun 29", venue: "Lumen Field", city: "Seattle" },
      { id: "R32-7", home: "A2", away: "B4", date: "Jun 30", venue: "Arrowhead Stadium", city: "Kansas City" },
      { id: "R32-8", home: "C2", away: "D4", date: "Jun 30", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { id: "R32-9", home: "E2", away: "F4", date: "Jul 1", venue: "MetLife Stadium", city: "East Rutherford" },
      { id: "R32-10", home: "G2", away: "H4", date: "Jul 1", venue: "Mercedes-Benz Stadium", city: "Atlanta" },
      { id: "R32-11", home: "I2", away: "J4", date: "Jul 2", venue: "Gillette Stadium", city: "Foxborough" },
      { id: "R32-12", home: "K2", away: "L4", date: "Jul 2", venue: "Lumen Field", city: "Seattle" },
      { id: "R32-13", home: "A3*", away: "B2", date: "Jun 27", venue: "SoFi Stadium", city: "Inglewood" },
      { id: "R32-14", home: "C3*", away: "D2", date: "Jun 27", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { id: "R32-15", home: "E3*", away: "F2", date: "Jun 28", venue: "MetLife Stadium", city: "East Rutherford" },
      { id: "R32-16", home: "G3*", away: "H2", date: "Jun 28", venue: "Mercedes-Benz Stadium", city: "Atlanta" }
    ]
  },
  roundOf16: {
    label: "Round of 16",
    dates: "Jul 3 – Jul 6",
    matches: [
      { id: "R16-1", home: "Winner R32-1", away: "Winner R32-8", date: "Jul 3", venue: "MetLife Stadium", city: "East Rutherford" },
      { id: "R16-2", home: "Winner R32-2", away: "Winner R32-7", date: "Jul 3", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { id: "R16-3", home: "Winner R32-3", away: "Winner R32-10", date: "Jul 4", venue: "Mercedes-Benz Stadium", city: "Atlanta" },
      { id: "R16-4", home: "Winner R32-4", away: "Winner R32-9", date: "Jul 4", venue: "Gillette Stadium", city: "Foxborough" },
      { id: "R16-5", home: "Winner R32-5", away: "Winner R32-12", date: "Jul 5", venue: "Lumen Field", city: "Seattle" },
      { id: "R16-6", home: "Winner R32-6", away: "Winner R32-11", date: "Jul 5", venue: "Arrowhead Stadium", city: "Kansas City" },
      { id: "R16-7", home: "Winner R32-13", away: "Winner R32-16", date: "Jul 6", venue: "SoFi Stadium", city: "Inglewood" },
      { id: "R16-8", home: "Winner R32-14", away: "Winner R32-15", date: "Jul 6", venue: "AT&T Stadium", city: "Arlington" }
    ]
  },
  quarterFinals: {
    label: "Quarter-finals",
    dates: "Jul 9 – Jul 10",
    matches: [
      { id: "QF-1", home: "Winner R16-1", away: "Winner R16-2", date: "Jul 9", venue: "MetLife Stadium", city: "East Rutherford" },
      { id: "QF-2", home: "Winner R16-3", away: "Winner R16-4", date: "Jul 9", venue: "Hard Rock Stadium", city: "Miami Gardens" },
      { id: "QF-3", home: "Winner R16-5", away: "Winner R16-6", date: "Jul 10", venue: "Lumen Field", city: "Seattle" },
      { id: "QF-4", home: "Winner R16-7", away: "Winner R16-8", date: "Jul 10", venue: "SoFi Stadium", city: "Inglewood" }
    ]
  },
  semiFinals: {
    label: "Semi-finals",
    dates: "Jul 14 – Jul 15",
    matches: [
      { id: "SF-1", home: "Winner QF-1", away: "Winner QF-2", date: "Jul 14", venue: "MetLife Stadium", city: "East Rutherford" },
      { id: "SF-2", home: "Winner QF-3", away: "Winner QF-4", date: "Jul 15", venue: "SoFi Stadium", city: "Inglewood" }
    ]
  },
  final: {
    label: "Final",
    dates: "Jul 19",
    matches: [
      { id: "FINAL", home: "Winner SF-1", away: "Winner SF-2", date: "Jul 19", venue: "MetLife Stadium", city: "East Rutherford" }
    ]
  }
};
