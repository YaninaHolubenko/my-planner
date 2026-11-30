import ProgressBar from './ui/ProgressBar';
import { getTodayKey, isOverdue } from '../utils/dates';
import './TodaySummary.css';

const TodaySummary = ({ tasks }) => {
  const todayKey = getTodayKey();
  const dueTodayCount = tasks.filter(
    (task) => task.due_date === todayKey && !task.completed,
  ).length;
  const overdueCount = tasks.filter(isOverdue).length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const completedPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <section className="card today-summary">
      <h2 className="today-summary-title">My day</h2>

      <dl className="today-summary-list">
        <div className="today-summary-row">
          <dt>Due today</dt>
          <dd>{dueTodayCount}</dd>
        </div>
        <div className="today-summary-row">
          <dt>Overdue</dt>
          <dd className={overdueCount > 0 ? 'today-summary-overdue' : ''}>{overdueCount}</dd>
        </div>
        <div className="today-summary-row">
          <dt>Done</dt>
          <dd>
            {completedCount} of {tasks.length}
          </dd>
        </div>
      </dl>

      <ProgressBar value={completedPercent} label="Completed tasks" />
    </section>
  );
};

export default TodaySummary;
