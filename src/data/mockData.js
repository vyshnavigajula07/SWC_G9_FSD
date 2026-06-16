export const movies = [
  { id: 'm1', title: 'The Silent Dawn', rating: 4.5, genre: 'Drama', description: 'A touching story of hope.', duration: 120 },
  { id: 'm2', title: 'Galactic Run', rating: 4.2, genre: 'Sci-Fi', description: 'Fast-paced space adventure.', duration: 130 },
  { id: 'm3', title: 'Laugh Riot', rating: 3.9, genre: 'Comedy', description: 'A fun family comedy.', duration: 95 },
];

export const locations = [
  { id: 'loc1', name: 'Downtown' },
  { id: 'loc2', name: 'Uptown' },
  { id: 'loc3', name: 'Suburbia' },
];

export const theatres = [
  { id: 't1', name: 'Cineplex Downtown', locationId: 'loc1', screens: ['Screen 1','Screen 2'] },
  { id: 't2', name: 'Grand Theatre', locationId: 'loc2', screens: ['Main Hall'] },
];

export const shows = [
  { id: 's1', movieId: 'm1', theatreId: 't1', screen: 'Screen 1', time: '12:00 PM' },
  { id: 's2', movieId: 'm1', theatreId: 't1', screen: 'Screen 1', time: '03:00 PM' },
  { id: 's3', movieId: 'm2', theatreId: 't2', screen: 'Main Hall', time: '05:30 PM' },
];

export const seatLayout = (() => {
  // simple 5x8 layout
  const rows = 5; const cols = 8; const seats = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push({ id: `R${r+1}C${c+1}`, status: Math.random() < 0.15 ? 'booked' : 'available' });
    }
    seats.push(row);
  }
  return seats;
})();
