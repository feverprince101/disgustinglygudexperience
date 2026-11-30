// ======================================================================
//  THE COMPOUND · SETTINGS
//  Change prices, the card pack and the artwork descriptions here.
//  Only edit the text between quotes and the numbers.
// ======================================================================
window.COMPOUND_SETTINGS = {
  currency: 'Br',

  // Set to false once the prices below are your real prices
  // (this removes the "prices are placeholders" note in the shop).
  pricesArePlaceholders: true,

  // print = price of the print alone, frame = extra cost when framed
  sizes: [
    { id: 'A5', mm: '148 × 210 mm', print: 500,  frame: 2000 },
    { id: 'A4', mm: '210 × 297 mm', print: 900,  frame: 2500 },
    { id: 'A3', mm: '297 × 420 mm', print: 1600, frame: 3200 },
    { id: 'A2', mm: '420 × 594 mm', print: 2800, frame: 4000 },
    { id: 'A1', mm: '594 × 841 mm', print: 4500, frame: 5000 },
  ],

  cardPack: { title: 'Mini card pack', sub: 'All 18 illustrations as small A6 cards', price: 1200 },

  // A short story for each artwork, shown when a visitor opens it.
  // Leave '' empty to show nothing.
  descriptions: {
    'work-1':   '',  // Evening Record
    'work-2':   '',  // Two Player
    'work-3':   '',  // Videobet
    'work-4':   '',  // The Hand
    'work-5':   '',  // Whispers
    'work-6':   '',  // Gari
    'work-7':   '',  // Morning Table
    'work-8':   '',  // White Crown
    'work-9':   '',  // Blue Study
    'work-10':  '',  // Self, Framed
    'sketch-1': '',  // Shadow Study I
    'sketch-2': '',  // Shadow Study II
    'sketch-3': '',  // Piano Page
    'sketch-4': '',  // Spike Head
    'sketch-5': '',  // Gallery Wall
    'sketch-6': '',  // Red Room
    'sketch-7': '',  // Can I Say Something?
    'sketch-8': '',  // Living Room Shrine
  },
};
