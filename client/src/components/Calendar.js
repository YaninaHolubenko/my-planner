import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './ui/Button';
import {
  formatLongDate,
  formatMonth,
  getCalendarDays,
  getMonthStart,
  getTodayKey,
  parseDateKey,
} from '../utils/dates';
import './Calendar.css';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* visibleMonth: the month the calendar shows.
selectedDate is text like "2026-11-30". parseDateKey (our function in utils/dates.js),
turns it into a Date in local time, so the day does not shift. 
getMonthStart then makes it the 1st day of that month. This is the starting value;*/
const Calendar = ({ selectedDate, datesWithTasks, onSelectDate }) => {
  const [visibleMonth, setVisibleMonth] = useState(getMonthStart(parseDateKey(selectedDate)));
  const todayKey = getTodayKey();

  const showOtherMonth = (monthOffset) => {
    /* Make a new Date: the same year, the month + monthOffset (-1 back, 1 forward), the 1st day.
     If the month goes past December or before January, JavaScript moves the year by itself; */
    setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + monthOffset, 1));
  };

  const showToday = () => {
    setVisibleMonth(getMonthStart(new Date()));
    onSelectDate(todayKey);
  };

  const getDayClassName = (dateKey) => {
    const classNames = ['calendar-day'];

    if (dateKey === todayKey) {
      classNames.push('calendar-day-today');
    }

    if (dateKey === selectedDate) {
      classNames.push('calendar-day-selected');
    }

    return classNames.join(' ');
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <Button variant="icon" aria-label="Previous month" onClick={() => showOtherMonth(-1)}>
          <ChevronLeft size={18} />
        </Button>

        <h2 className="calendar-month">{formatMonth(visibleMonth)}</h2>

        <Button variant="icon" aria-label="Next month" onClick={() => showOtherMonth(1)}>
          <ChevronRight size={18} />
        </Button>
      </div>

      <motion.div
        key={formatMonth(visibleMonth)}
        className="calendar-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {WEEK_DAYS.map((weekDay) => (
          <span key={weekDay} className="calendar-week-day">
            {weekDay}
          </span>
        ))}

        {getCalendarDays(visibleMonth).map((calendarDay, index) => {
          if (!calendarDay) {
            return <span key={`empty-${index}`} />;
          }

          return (
            <button
              key={calendarDay.dateKey}
              type="button"
              className={getDayClassName(calendarDay.dateKey)}
              aria-label={formatLongDate(calendarDay.dateKey)}
              aria-pressed={calendarDay.dateKey === selectedDate}
              onClick={() => onSelectDate(calendarDay.dateKey)}
            >
              {calendarDay.dayNumber}
              {datesWithTasks.includes(calendarDay.dateKey) && <span className="calendar-dot" />}
            </button>
          );
        })}
      </motion.div>

      <Button size="small" fullWidth onClick={showToday}>
        Today
      </Button>
    </div>
  );
};

export default Calendar;
