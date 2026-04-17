export const categoryLabels = {
  entry: 'Entry Level',
  mid: 'Mid Range',
  high: 'High End',
  flagship: 'Flagship'
} as const;

export type CategoryKey = keyof typeof categoryLabels;

