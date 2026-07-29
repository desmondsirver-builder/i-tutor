export const COLOR_HEX: Record<string, string> = {
  'mascot-green': '#4F9D6E',
  'mascot-blue': '#7C93E0',
  'mascot-coral': '#F0788A',
  'mascot-yellow': '#F4C244',
  'mascot-orange': '#E8834A',
  'mascot-lavender': '#9B8AC4',
  navy: '#3C4664',
  teal: '#009CA1',
  amber: '#F0A93A',
};

export function colorHex(colorClass: string): string {
  return COLOR_HEX[colorClass] ?? COLOR_HEX.teal;
}
