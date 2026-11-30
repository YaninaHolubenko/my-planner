const QUOTES = [
  'Small steps still move you forward.',
  'You do not have to do everything today.',
  'One task at a time.',
  'Start where you are.',
  'A little progress each day adds up.',
  'Rest is part of the plan.',
  'Make today simple and kind.',
  'Focus on what matters most.',
  'Tiny wins are still wins.',
  'Today is a fresh page.',
  'Keep going, gently.',
  'Good things take time.',
  'Breathe first, then begin.',
  'Your pace is the right pace.',
  'Plan the day, then enjoy it.',
  'Be proud of how far you have come.',
  'Slow mornings make clear minds.',
  'Finish one thing before you start the next.',
  'Do it for the person you are becoming.',
  'Calm is a superpower.',
  'Every list starts with one tick.',
  'Make space for what you love.',
  'Done today is better than perfect tomorrow.',
  'Little by little, a lot gets done.',
  'Choose three things and let the rest wait.',
  'You are allowed to take a break.',
  'Coffee first, then conquer the day.',
  'Your future self will thank you.',
  'Quiet focus, steady hands.',
  'Today counts, even if it is slow.',
  'Celebrate the small things.',
];

const getDayOfYear = (date) => {
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const oneDay = 24 * 60 * 60 * 1000;

  return Math.round((date - startOfYear) / oneDay);
};

export const getQuoteOfTheDay = (date) => QUOTES[getDayOfYear(date) % QUOTES.length];
