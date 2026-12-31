// Fixtures are pulled live from football-data.org via /api/fixtures (see
// lib/footballData.js) and polled by lib/useFixtures.js. This file holds the
// three things the API can't give us on the free tier:
//
//   1. STATIC_MATCHES   — pre-season friendlies (no live feed exists for them)
//   2. MANUAL_GOALS      — optional hand-entered goal lists that override the
//                          live ESPN feed (lib/espn.js) for a competitive game
//   3. FALLBACK_MATCHES  — a snapshot shown only if the API call fails
//
// Keep FALLBACK_MATCHES roughly current so an API outage never shows an empty
// or badly stale fixture list.

// Pre-season friendlies — hand-entered, always shown, sorted in by kickoff time.
export const STATIC_MATCHES = [
  {
    id: 'ps1',
    comp: 'Pre-season · US Tour',
    home: 'Sunderland',
    away: 'Liverpool',
    score: '2 - 4',
    status: 'FULL-TIME · Nashville',
    kickoff: '2026-07-25T19:00:00-05:00',
    goals: [
      { minute: '13', team: 'Liverpool', scorer: 'Morrison', assist: null },
      { minute: '28', team: 'Sunderland', scorer: 'Le Fée', assist: null },
      { minute: '49', team: 'Sunderland', scorer: 'Tuterov', assist: null },
      { minute: '56', team: 'Liverpool', scorer: 'Szoboszlai', assist: null },
      { minute: '72', team: 'Liverpool', scorer: 'Chiesa', assist: null },
      { minute: '85', team: 'Liverpool', scorer: 'Koumas', assist: null },
    ],
  },
  {
    id: 'ps2',
    comp: 'Pre-season · US Tour',
    home: 'Liverpool',
    away: 'Wrexham',
    score: '1 - 0',
    status: 'FULL-TIME · New York',
    kickoff: '2026-07-29T19:00:00-04:00',
    goals: [
      { minute: '75', team: 'Liverpool', scorer: 'Rio Ngumoha', assist: null },
    ],
  },
  {
    id: 'ps3',
    comp: 'Pre-season · US Tour',
    home: 'Leeds United',
    away: 'Liverpool',
    score: '4 - 2',
    status: 'FULL-TIME · Chicago',
    kickoff: '2026-08-02T15:00:00-05:00',
    goals: [
      { minute: '7', team: 'Liverpool', scorer: 'Luke Chambers', assist: null },
      { minute: '40', team: 'Liverpool', scorer: 'Florian Wirtz', assist: null },
      { minute: '60', team: 'Leeds United', scorer: 'Brenden Aaronson', assist: null },
      { minute: '71', team: 'Leeds United', scorer: 'Dominic Calvert-Lewin', assist: null },
      { minute: '73', team: 'Leeds United', scorer: 'Sean Longstaff', assist: null },
      { minute: '85', team: 'Leeds United', scorer: 'Dominic Calvert-Lewin', assist: null },
    ],
  },
  {
    id: 'ps4',
    comp: 'Pre-season · Anfield',
    home: 'Liverpool',
    away: 'AS Monaco',
    score: '2 - 3',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-08-09T14:30:00+01:00',
    goals: [
      { minute: '16', team: 'Liverpool', scorer: 'Isak', assist: null },
      { minute: '28', team: 'Liverpool', scorer: 'Wirtz', assist: null },
      { minute: '44', team: 'AS Monaco', scorer: 'Golovin (pen)', assist: null },
      { minute: '56', team: 'AS Monaco', scorer: 'Biereth', assist: null },
      { minute: '88', team: 'AS Monaco', scorer: 'Brunner', assist: null },
    ],
  },
  {
    id: 'ps5',
    comp: 'Pre-season · Anfield',
    home: 'Liverpool',
    away: 'Como',
    score: '2 - 0',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-08-16T18:00:00+01:00',
    goals: [
      { minute: '23', team: 'Liverpool', scorer: 'Gakpo', assist: 'Frimpong' },
      { minute: '45', team: 'Liverpool', scorer: 'Jacquet', assist: 'Gakpo' },
    ],
  },
];

// Optional hand-entered goal lists for competitive matches, keyed by the
// fixture id the API layer assigns: `pl<matchday>` for the Premier League,
// `cl<matchday>` for the Champions League league phase. Goals normally come
// live from ESPN (lib/espn.js); an entry here overrides that feed, so only add
// one to correct a wrong or missing live result.
export const MANUAL_GOALS = {
  pl1: [
    { minute: '5', team: 'Newcastle United', scorer: 'Elanga', assist: 'Osula' },
    { minute: '55', team: 'Liverpool', scorer: 'Gakpo', assist: null },
    { minute: '58', team: 'Newcastle United', scorer: 'Willock', assist: 'Wissa' },
    { minute: '90+9', team: 'Liverpool', scorer: 'Szoboszlai (pen)', assist: null },
  ],
  pl2: [
    { minute: '23', team: 'Nottingham Forest', scorer: 'Ndoye', assist: 'Gibbs-White' },
    { minute: '59', team: 'Liverpool', scorer: 'Isak', assist: 'Gakpo' },
    { minute: '69', team: 'Nottingham Forest', scorer: 'Gibbs-White (pen)', assist: null },
    { minute: '81', team: 'Liverpool', scorer: 'Muñoz', assist: 'Wirtz' },
  ],
  pl3: [
    { minute: '6', team: 'Liverpool', scorer: 'Isak', assist: 'Gakpo' },
    { minute: '9', team: 'Liverpool', scorer: 'Isak', assist: 'Gakpo' },
  ],
  cl1: [
    { minute: '17', team: 'Atlético Madrid', scorer: 'Llorente', assist: 'Álvarez' },
    { minute: '40', team: 'Liverpool', scorer: 'Szoboszlai', assist: 'Araújo' },
    { minute: '50', team: 'Liverpool', scorer: 'Mac Allister', assist: 'Isak' },
  ],
  pl4: [],
  pl5: [
    { minute: '57', team: 'Liverpool', scorer: 'Isak', assist: 'Wirtz' },
  ],
  pl6: [
    { minute: '65', team: 'Manchester City', scorer: 'Haaland', assist: null },
    { minute: '68', team: 'Manchester City', scorer: 'Doku', assist: null },
    { minute: '78', team: 'Manchester City', scorer: 'Cherki', assist: 'Gvardiol' },
  ],
  pl7: [
    { minute: '44', team: 'Brentford', scorer: 'Lewis-Potter', assist: null },
    { minute: '62', team: 'Liverpool', scorer: 'Muñoz', assist: 'Wirtz' },
    { minute: '70', team: 'Liverpool', scorer: 'Isak', assist: 'Barcola' },
  ],
  pl8: [
    { minute: '17', team: 'Liverpool', scorer: 'Gross (o.g.)', assist: null },
    { minute: '21', team: 'Liverpool', scorer: 'Isak', assist: 'Barcola' },
  ],
  pl9: [
    { minute: '16', team: 'Arsenal', scorer: 'Havertz', assist: 'Rice' },
  ],
  pl10: [
    { minute: '40', team: 'Liverpool', scorer: 'Mac Allister', assist: 'Szoboszlai' },
    { minute: '54', team: 'Liverpool', scorer: 'Wirtz', assist: 'Barcola' },
    { minute: '89', team: 'Liverpool', scorer: 'Isak', assist: null },
    { minute: '90+5', team: 'Crystal Palace', scorer: 'Nketiah (pen)', assist: null },
  ],
  pl11: [
    { minute: '10', team: 'Liverpool', scorer: 'Szoboszlai', assist: null },
    { minute: '13', team: 'Liverpool', scorer: 'Wirtz', assist: 'Ngumoha' },
    { minute: '66', team: 'Liverpool', scorer: 'Ngumoha', assist: 'Barcola' },
    { minute: '82', team: 'Liverpool', scorer: 'Muñoz', assist: null },
  ],
};

// Snapshot used only when the football-data.org fetch fails, so the site never
// renders an empty list. The live data supersedes all of this whenever the API
// responds. Friendlies first, then competitive fixtures, sorted by kickoff.
const FALLBACK_COMPETITIVE = [
  {
    id: 'pl1',
    footballDataId: 560550,
    comp: 'Premier League · Matchday 1',
    home: 'Newcastle United',
    away: 'Liverpool',
    score: '2 - 2',
    status: "FULL-TIME · St James' Park",
    kickoff: '2026-08-23T16:30:00+01:00',
  },
  {
    id: 'pl2',
    footballDataId: 560552,
    comp: 'Premier League · Matchday 2',
    home: 'Liverpool',
    away: 'Nottingham Forest',
    score: '2 - 2',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-08-29T12:30:00+01:00',
  },
  {
    id: 'pl3',
    footballDataId: 560566,
    comp: 'Premier League · Matchday 3',
    home: 'Ipswich Town',
    away: 'Liverpool',
    score: '0 - 2',
    status: 'FULL-TIME · Portman Road',
    kickoff: '2026-09-04T20:00:00+01:00',
  },
  {
    id: 'pl4',
    footballDataId: 560573,
    comp: 'Premier League · Matchday 4',
    home: 'Liverpool',
    away: 'Fulham',
    score: '0 - 0',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-09-12T15:00:00+01:00',
  },
  {
    id: 'pl5',
    footballDataId: 560582,
    comp: 'Premier League · Matchday 5',
    home: 'AFC Bournemouth',
    away: 'Liverpool',
    score: '0 - 1',
    status: 'FULL-TIME · Vitality Stadium',
    kickoff: '2026-09-20T14:00:00+01:00',
  },
  {
    id: 'pl6',
    footballDataId: 560598,
    comp: 'Premier League · Matchday 6',
    home: 'Liverpool',
    away: 'Manchester City',
    score: '0 - 3',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-10-11T16:30:00+01:00',
  },
  {
    id: 'pl7',
    comp: 'Premier League · Matchday 7',
    home: 'Brentford',
    away: 'Liverpool',
    score: '1 - 2',
    status: 'FULL-TIME · Gtech Community Stadium',
    kickoff: '2026-10-17T15:00:00+01:00',
  },
  {
    id: 'pl8',
    comp: 'Premier League · Matchday 8',
    home: 'Liverpool',
    away: 'Brighton & Hove Albion',
    score: '2 - 0',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-10-24T15:00:00+01:00',
  },
  {
    id: 'pl9',
    comp: 'Premier League · Matchday 9',
    home: 'Liverpool',
    away: 'Arsenal',
    score: '0 - 1',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-11-01T16:30:00+00:00',
  },
  {
    id: 'pl10',
    comp: 'Premier League · Matchday 10',
    home: 'Crystal Palace',
    away: 'Liverpool',
    score: '1 - 3',
    status: 'FULL-TIME · Selhurst Park',
    kickoff: '2026-11-08T14:00:00+00:00',
  },
  {
    id: 'pl11',
    comp: 'Premier League · Matchday 11',
    home: 'Liverpool',
    away: 'Manchester United',
    score: '4 - 0',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-11-22T16:30:00+00:00',
  },
  {
    id: 'pl12',
    comp: 'Premier League · Matchday 12',
    home: 'Everton',
    away: 'Liverpool',
    score: '1 - 1',
    status: 'FULL-TIME · Hill Dickinson Stadium',
    kickoff: '2026-11-29T12:00:00+00:00',
    goals: [
      { minute: '5', team: 'Liverpool', scorer: 'Szoboszlai', assist: null },
      { minute: '25', team: 'Everton', scorer: 'Frimpong (o.g.)', assist: null },
    ],
  },
  {
    id: 'pl13',
    comp: 'Premier League · Matchday 13',
    home: 'Liverpool',
    away: 'Sunderland',
    score: '2 - 1',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-12-02T19:30:00+00:00',
    goals: [
      { minute: '9', team: 'Liverpool', scorer: 'Wirtz', assist: null },
      { minute: '33', team: 'Sunderland', scorer: 'Isidor', assist: null },
      { minute: '90+5', team: 'Liverpool', scorer: 'Barcola', assist: null },
    ],
  },
  {
    id: 'pl14',
    comp: 'Premier League · Matchday 14',
    home: 'Chelsea',
    away: 'Liverpool',
    score: '3 - 0',
    status: 'FULL-TIME · Stamford Bridge',
    kickoff: '2026-12-05T12:30:00+00:00',
    goals: [
      { minute: '17', team: 'Chelsea', scorer: 'Caicedo', assist: 'Neto' },
      { minute: '82', team: 'Chelsea', scorer: 'Emegha', assist: null },
      { minute: '87', team: 'Chelsea', scorer: 'Estêvão', assist: null },
    ],
  },
  {
    id: 'pl15',
    comp: 'Premier League · Matchday 15',
    home: 'Liverpool',
    away: 'Leeds United',
    score: '0 - 0',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-12-12T15:00:00+00:00',
    goals: [],
  },
  {
    id: 'pl16',
    comp: 'Premier League · Matchday 16',
    home: 'Liverpool',
    away: 'Tottenham Hotspur',
    score: '2 - 1',
    status: 'FULL-TIME · Anfield',
    kickoff: '2026-12-19T17:30:00+00:00',
    goals: [
      { minute: '37', team: 'Liverpool', scorer: 'Gakpo', assist: 'Wirtz' },
      { minute: '55', team: 'Tottenham Hotspur', scorer: 'Maddison', assist: null },
      { minute: '83', team: 'Liverpool', scorer: 'Gakpo', assist: 'Barcola' },
    ],
  },
  {
    id: 'pl17',
    comp: 'Premier League · Matchday 17',
    home: 'Hull City',
    away: 'Liverpool',
    score: '1 - 1',
    status: 'FULL-TIME · MKM Stadium',
    kickoff: '2026-12-26T17:30:00+00:00',
    goals: [
      { minute: '45+1', team: 'Liverpool', scorer: 'Mac Allister', assist: 'Szoboszlai' },
      { minute: '60', team: 'Hull City', scorer: 'Egan', assist: null },
    ],
  },
  {
    id: 'pl18',
    comp: 'Premier League · Matchday 18',
    home: 'Aston Villa',
    away: 'Liverpool',
    score: '2 - 5',
    status: 'FULL-TIME · Villa Park',
    kickoff: '2026-12-30T20:15:00+00:00',
    goals: [
      { minute: '21', team: 'Aston Villa', scorer: 'Torres', assist: null },
      { minute: '26', team: 'Aston Villa', scorer: 'McGinn (pen)', assist: null },
      { minute: '45+8', team: 'Liverpool', scorer: 'Nyoni', assist: 'Wirtz' },
      { minute: '62', team: 'Liverpool', scorer: 'Mac Allister', assist: 'Szoboszlai' },
      { minute: '71', team: 'Liverpool', scorer: 'Chiesa', assist: null },
      { minute: '87', team: 'Liverpool', scorer: 'Koumas', assist: 'Wirtz' },
      { minute: '89', team: 'Liverpool', scorer: 'Wirtz', assist: 'Szoboszlai' },
    ],
  },
  {
    id: 'pl19',
    comp: 'Premier League · Matchday 19',
    home: 'Liverpool',
    away: 'Coventry City',
    score: '—',
    status: 'Sat 2 Jan, 3:00pm',
    kickoff: '2027-01-02T15:00:00+00:00',
  },
  {
    id: 'pl20',
    comp: 'Premier League · Matchday 20',
    home: 'Sunderland',
    away: 'Liverpool',
    score: '—',
    status: 'Tue 5 Jan, 8:15pm',
    kickoff: '2027-01-05T20:15:00+00:00',
  },
  {
    id: 'pl21',
    comp: 'Premier League · Matchday 21',
    home: 'Liverpool',
    away: 'Crystal Palace',
    score: '—',
    status: 'Sat 16 Jan, 3:00pm',
    kickoff: '2027-01-16T15:00:00+00:00',
  },
  {
    id: 'pl22',
    comp: 'Premier League · Matchday 22',
    home: 'Manchester United',
    away: 'Liverpool',
    score: '—',
    status: 'Sun 24 Jan, 4:30pm',
    kickoff: '2027-01-24T16:30:00+00:00',
  },
  {
    id: 'pl23',
    comp: 'Premier League · Matchday 23',
    home: 'Liverpool',
    away: 'Everton',
    score: '—',
    status: 'Sat 30 Jan, 12:30pm',
    kickoff: '2027-01-30T12:30:00+00:00',
  },
];

function withManualGoals(match) {
  if (match.goals) return match;
  const goals = MANUAL_GOALS[match.id];
  return goals ? { ...match, goals } : match;
}

export const FALLBACK_MATCHES = [...STATIC_MATCHES, ...FALLBACK_COMPETITIVE]
  .map(withManualGoals)
  .sort((a, b) => new Date(a.kickoff) - new Date(b.kickoff));

// Back-compat for any synchronous importer.
export const MATCHES = FALLBACK_MATCHES;

export function getMatch(id) {
  return FALLBACK_MATCHES.find((m) => m.id === id);
}
