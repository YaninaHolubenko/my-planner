// Date keys: dates as "YYYY-MM-DD" text;
export const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const getTodayKey = () => toDateKey(new Date());

export const parseDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number);

  return new Date(year, month - 1, day);
};

// Clock card: the time and today's date;
export const formatTime = (date) =>
  date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export const formatFullDate = (date) =>
  date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' });

// Tasks and day list: task dates and the overdue check;
export const formatShortDate = (dateKey) =>
  parseDateKey(dateKey).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export const formatLongDate = (dateKey) =>
  parseDateKey(dateKey).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export const isOverdue = (task) =>
  Boolean(task.due_date) && !task.completed && task.due_date < getTodayKey();

// Calendar: the month title and the days of the month;
export const getMonthStart = (date) => new Date(date.getFullYear(), date.getMonth(), 1);

export const formatMonth = (date) =>
  date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

export const getCalendarDays = (monthStart) => {
  const year = monthStart.getFullYear();
  const month = monthStart.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const emptyDaysBefore = (monthStart.getDay() + 6) % 7;
  const calendarDays = [];

  for (let index = 0; index < emptyDaysBefore; index += 1) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    calendarDays.push({ dateKey: toDateKey(new Date(year, month, day)), dayNumber: day });
  }

  return calendarDays;
};
