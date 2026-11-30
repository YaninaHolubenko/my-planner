import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AllTasks from '../components/AllTasks';
import Calendar from '../components/Calendar';
import ClockCard from '../components/ClockCard';
import DayTasks from '../components/DayTasks';
import GreetingCard from '../components/GreetingCard';
import TaskModal from '../components/TaskModal';
import TodaySummary from '../components/TodaySummary';
import Alert from '../components/ui/Alert';
import useTasks from '../hooks/useTasks';
import { getTodayKey } from '../utils/dates';
import './DashboardPage.css';

const DashboardPage = ({ userEmail }) => {
  const { tasks, isLoading, errorMessage, addTask, replaceTask, removeTask } = useTasks();
  const [selectedDate, setSelectedDate] = useState(getTodayKey());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [isErrorClosed, setIsErrorClosed] = useState(false);

  const datesWithTasks = tasks.map((task) => task.due_date).filter(Boolean);

  const openNewTaskModal = (dueDate) => {
    setNewTaskDueDate(dueDate);
    setIsModalOpen(true);
  };

  return (
    <main className="dashboard-page">
      {errorMessage && !isErrorClosed && (
        <Alert onClose={() => setIsErrorClosed(true)}>{errorMessage}</Alert>
      )}

      <div className="dashboard">
        <GreetingCard userEmail={userEmail} />

        <div className="dashboard-side">
          <div className="dashboard-top-row">
            <ClockCard />
            <TodaySummary tasks={tasks} />
          </div>

          <section className="card calendar-card">
            <Calendar
              selectedDate={selectedDate}
              datesWithTasks={datesWithTasks}
              onSelectDate={setSelectedDate}
            />
          </section>

          <DayTasks
            selectedDate={selectedDate}
            tasks={tasks}
            isLoading={isLoading}
            hasError={Boolean(errorMessage)}
            onAdd={() => openNewTaskModal(selectedDate)}
            onUpdate={replaceTask}
            onDelete={removeTask}
          />
        </div>

        <AllTasks
          tasks={tasks}
          isLoading={isLoading}
          hasError={Boolean(errorMessage)}
          onAdd={() => openNewTaskModal('')}
          onUpdate={replaceTask}
          onDelete={removeTask}
        />
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <TaskModal
            defaultDueDate={newTaskDueDate}
            onSave={addTask}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default DashboardPage;
