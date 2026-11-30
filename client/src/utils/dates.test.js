import { getCalendarDays, isOverdue, toDateKey } from './dates';

describe('dates', () => {
  it('turns a date into a YYYY-MM-DD key', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('starts the month on the right week day', () => {
    const calendarDays = getCalendarDays(new Date(2026, 10, 1));

    expect(calendarDays.slice(0, 6)).toEqual([null, null, null, null, null, null]);
    expect(calendarDays[6]).toEqual({ dateKey: '2026-11-01', dayNumber: 1 });
    expect(calendarDays).toHaveLength(36);
  });

  it('marks only unfinished tasks with a past due date as overdue', () => {
    expect(isOverdue({ due_date: '2020-01-01', completed: false })).toBe(true);
    expect(isOverdue({ due_date: '2020-01-01', completed: true })).toBe(false);
    expect(isOverdue({ due_date: null, completed: false })).toBe(false);
  });
});
