// Single source of truth for this invitation's details.
// Every section of the site and the /admin link generator read from here.

export const WEDDING = {
  brideName: 'Tharushi',
  groomName: 'Salinitha',
  brideParents: 'Mr. & Mrs. Karunarathna',
  groomParents: 'Mr. & Mrs. Abeyrathna',

  // Sri Lanka time (UTC+05:30)
  startsAt: '2027-01-15T08:00:00+05:30',
  dayName: 'Friday',
  dateLong: '15th of January 2027',
  dateShort: '15 · 01 · 2027',
  timeRange: '8.00 AM to 3.30 PM',

  venueName: 'Taj Samudra Hotel',
  venueHall: 'Samudra Ballroom',
  mapUrl: 'https://maps.app.goo.gl/DYtY8WuD2qZ6JYqn7?g_st=iw',

  poruwaTime: '8.30 AM',

  timeline: [
    { time: '8.00 AM', title: 'Arrival of guests' },
    { time: '8.30 AM', title: 'Poruwa ceremony' },
    { time: '3.30 PM', title: 'Bride and groom departure' },
  ],
} as const;

export const COUPLE_NAMES = `${WEDDING.brideName} & ${WEDDING.groomName}`;
