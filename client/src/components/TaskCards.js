import { AnimatePresence } from 'framer-motion';
import TaskItem from './TaskItem';
import './TaskCards.css';

const TaskCards = ({ tasks, isCompact = false, onUpdate, onDelete }) => (
  <ul className="task-cards">
    <AnimatePresence initial={false}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isCompact={isCompact}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </AnimatePresence>
  </ul>
);

export default TaskCards;
