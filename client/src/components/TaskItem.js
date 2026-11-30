import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Pencil, Trash2 } from 'lucide-react';
import Alert from './ui/Alert';
import Button from './ui/Button';
import ConfirmModal from './ui/ConfirmModal';
import ProgressBar from './ui/ProgressBar';
import TaskModal from './TaskModal';
import { deleteTodo, updateTodo } from '../api';
import { formatShortDate, isOverdue } from '../utils/dates';
import { PRIORITY_OPTIONS } from '../utils/priorities';
import './TaskItem.css';

const TaskItem = ({ task, isCompact = false, onUpdate, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const priorityName = PRIORITY_OPTIONS.find((option) => option.value === task.priority).label;
  const isTaskOverdue = isOverdue(task);

  const classNames = ['task-item', `task-item-${priorityName.toLowerCase()}`];

  if (isCompact) {
    classNames.push('task-item-compact');
  }

  if (task.completed) {
    classNames.push('task-item-completed');
  }

  const handleToggleCompleted = async () => {
    setErrorMessage('');
    setIsBusy(true);

    const isCompleted = !task.completed;

    try {
      const updatedTask = await updateTodo(task.id, {
        completed: isCompleted,
        progress: isCompleted ? 100 : 0,
      });
      onUpdate(updatedTask);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async () => {
    setErrorMessage('');
    setIsBusy(true);

    try {
      await deleteTodo(task.id);
      onDelete(task.id);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsDeleteOpen(false);
      setIsBusy(false);
    }
  };

  return (
    <motion.li
      className={classNames.join(' ')}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <button
        type="button"
        className="check-button"
        aria-label={task.completed ? 'Mark as not completed' : 'Mark as completed'}
        aria-pressed={task.completed}
        onClick={handleToggleCompleted}
        disabled={isBusy}
      >
        {task.completed && <Check size={16} strokeWidth={3} />}
      </button>

      <div className="task-item-text">
        <p className="task-item-title">{task.title}</p>
        <p className="task-item-details">
          <span className={`priority priority-${priorityName.toLowerCase()}`}>{priorityName}</span>
          {task.due_date && !isCompact && (
            <span className={isTaskOverdue ? 'due-date-overdue' : ''}>
              {isTaskOverdue ? 'Overdue' : 'Due'} {formatShortDate(task.due_date)}
            </span>
          )}
        </p>
      </div>

      {!isCompact && <ProgressBar value={task.progress} />}

      <div className="task-item-actions">
        <Button
          variant="icon"
          aria-label={`Edit task "${task.title}"`}
          onClick={() => setIsModalOpen(true)}
          disabled={isBusy}
        >
          <Pencil size={16} />
        </Button>

        <Button
          variant="icon"
          className="button-icon-danger"
          aria-label={`Delete task "${task.title}"`}
          onClick={() => setIsDeleteOpen(true)}
          disabled={isBusy}
        >
          <Trash2 size={16} />
        </Button>
      </div>

      {errorMessage && <Alert onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}

      <AnimatePresence>
        {isModalOpen && (
          <TaskModal task={task} onSave={onUpdate} onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDeleteOpen && (
          <ConfirmModal
            title="Delete task?"
            itemName={task.title}
            isLoading={isBusy}
            loadingText="Deleting…"
            onConfirm={handleDelete}
            onClose={() => setIsDeleteOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.li>
  );
};

export default TaskItem;
