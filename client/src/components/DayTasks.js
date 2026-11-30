import Button from './ui/Button';
import TaskCards from './TaskCards';
import { formatLongDate } from '../utils/dates';
import './DayTasks.css';

const DayTasks = ({ selectedDate, tasks, isLoading, hasError, onAdd, onUpdate, onDelete }) => {
  const dayTasks = tasks.filter((task) => task.due_date === selectedDate);
  const taskWord = dayTasks.length === 1 ? 'task' : 'tasks';

  return (
    <section className="card day-tasks">
      <div>
        <h2 className="day-tasks-title">{formatLongDate(selectedDate)}</h2>
        <p className="day-tasks-summary">
          {dayTasks.length} {taskWord} due
        </p>
      </div>

      {!isLoading && !hasError && dayTasks.length === 0 && (
        <p className="info-message">Nothing planned for this day.</p>
      )}

      <TaskCards tasks={dayTasks} isCompact onUpdate={onUpdate} onDelete={onDelete} />

      <Button size="small" fullWidth onClick={onAdd}>
        + Add for this day
      </Button>
    </section>
  );
};

export default DayTasks;
