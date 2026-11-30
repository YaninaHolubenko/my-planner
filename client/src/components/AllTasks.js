import { useState } from 'react';
import { Search, X } from 'lucide-react';
import Button from './ui/Button';
import OptionButtons from './ui/OptionButtons';
import Loader from './ui/Loader';
import Dropdown from './ui/Dropdown';
import TaskCards from './TaskCards';
import { isOverdue } from '../utils/dates';
import './AllTasks.css';

const FILTER_OPTIONS = [
  { value: 'all', label: 'All tasks' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'overdue', label: 'Overdue' },
];

const SORT_OPTIONS = [
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'progress', label: 'Progress' },
];

const matchesFilter = (task, filter) => {
  if (filter === 'active') {
    return !task.completed;
  }

  if (filter === 'completed') {
    return task.completed;
  }

  if (filter === 'overdue') {
    return isOverdue(task);
  }

  return true;
};

const filterTasks = (tasks, filter, searchText) => {
  const search = searchText.trim().toLowerCase();

  return tasks.filter(
    (task) => matchesFilter(task, filter) && task.title.toLowerCase().includes(search),
  );
};

const compareByDueDate = (firstTask, secondTask) => {
  if (firstTask.due_date === secondTask.due_date) {
    return new Date(secondTask.created_at) - new Date(firstTask.created_at);
  }

  if (!firstTask.due_date) {
    return 1;
  }

  if (!secondTask.due_date) {
    return -1;
  }

  return firstTask.due_date.localeCompare(secondTask.due_date);
};

const sortTasks = (tasks, sortBy) =>
  /* [...tasks] makes a copy of the array, because sort() changes the array it sorts.
  sort() compares two tasks at a time and puts them in order; */
  [...tasks].sort((firstTask, secondTask) => {
    if (sortBy === 'priority') {
      return secondTask.priority - firstTask.priority;
    }

    if (sortBy === 'progress') {
      return secondTask.progress - firstTask.progress;
    }

    return compareByDueDate(firstTask, secondTask);
  });

const AllTasks = ({ tasks, isLoading, hasError, onAdd, onUpdate, onDelete }) => {
  const [searchText, setSearchText] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const visibleTasks = sortTasks(filterTasks(tasks, filter, searchText), sortBy);
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section className="card all-tasks">
      <div className="all-tasks-header">
        <div>
          <h2 className="all-tasks-title">All tasks</h2>
          <p className="all-tasks-summary">
            {completedCount} of {tasks.length} completed
          </p>
        </div>

        <Button onClick={onAdd}>+ Add task</Button>
      </div>

      <div className="all-tasks-tools">
        <div className="search-input">
          <Search className="search-icon" size={16} />
          <input
            type="search"
            placeholder="Search tasks"
            aria-label="Search tasks"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          {searchText && (
            <Button
              variant="icon"
              className="search-clear"
              aria-label="Clear search"
              onClick={() => setSearchText('')}
            >
              <X size={16} />
            </Button>
          )}
        </div>

        <Dropdown label="Show tasks" options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
      </div>

      <OptionButtons
        label="Sort by"
        options={SORT_OPTIONS}
        selectedValue={sortBy}
        onChange={setSortBy}
      />

      {isLoading && <Loader text="Loading tasks…" />}

      {!isLoading && !hasError && tasks.length === 0 && (
        <p className="info-message">No tasks yet. Add your first one!</p>
      )}

      {tasks.length > 0 && visibleTasks.length === 0 && (
        <p className="info-message">No tasks match your search or filter.</p>
      )}

      <TaskCards tasks={visibleTasks} onUpdate={onUpdate} onDelete={onDelete} />
    </section>
  );
};

export default AllTasks;
