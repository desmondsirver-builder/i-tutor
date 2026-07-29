export const colors = {
  navy: '#3C4664',
  teal: '#009CA1',
  amber: '#F0A93A',
  offwhite: '#FAFAF8',
  ink: '#23283A',
} as const;

export const motion = {
  duration: {
    instant: 0.12,
    control: 0.2,
    entrance: 0.36,
    section: 0.6,
  },
  ambientSeconds: 14,
  ease: {
    standard: [0.2, 0, 0, 1] as [number, number, number, number],
    overshoot: [0.34, 1.1, 0.6, 1] as [number, number, number, number],
  },
  stagger: 0.07,
};

export const spacing = [4, 8, 16, 24, 32, 48, 64] as const;
