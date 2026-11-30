import { useEffect, useState } from 'react';
import { getTodos } from '../api';

// Starting values: no tasks yet, loading is on until the server answers, no error;
const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const loadedTasks = await getTodos();
        setTasks(loadedTasks);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  const addTask = (newTask) => {
    // Make a new array: the new task first, then all the old tasks;
    setTasks((currentTasks) => [newTask, ...currentTasks]);
  };

  const replaceTask = (updatedTask) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
  };

  const removeTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  return { tasks, isLoading, errorMessage, addTask, replaceTask, removeTask };
};

export default useTasks;
