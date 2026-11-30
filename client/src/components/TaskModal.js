import { useState } from 'react';
import Alert from './ui/Alert';
import Button from './ui/Button';
import OptionButtons from './ui/OptionButtons';
import FormInput from './ui/FormInput';
import Modal from './ui/Modal';
import useForm from '../hooks/useForm';
import { createTodo, updateTodo } from '../api';
import { PRIORITY_OPTIONS } from '../utils/priorities';
import { checkTaskForm, MAX_TITLE_LENGTH } from '../utils/validation';

const TaskModal = ({ task, defaultDueDate = '', onSave, onClose }) => {
  const isEditMode = Boolean(task);

  const [errorMessage, setErrorMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { form, fieldErrors, setFieldValue, handleChange, validateForm } = useForm({
    title: isEditMode ? task.title : '',
    due_date: isEditMode ? (task.due_date ?? '') : defaultDueDate,
    progress: isEditMode ? task.progress : 0,
    priority: isEditMode ? task.priority : 2,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');

    const isValid = validateForm(checkTaskForm);

    if (!isValid) {
      return;
    }

    setIsSaving(true);

    const taskData = {
      title: form.title.trim(),
      due_date: form.due_date || null,
      progress: form.progress,
      priority: form.priority,
      completed: form.progress === 100,
    };

    try {
      const savedTask = isEditMode
        ? await updateTodo(task.id, taskData)
        : await createTodo(taskData);
      onSave(savedTask);
      onClose();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal title={isEditMode ? 'Edit task' : 'New task'} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {errorMessage && <Alert onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}

        <FormInput
          label="Title"
          name="title"
          id="task-title"
          placeholder="What do you need to do?"
          maxLength={MAX_TITLE_LENGTH}
          value={form.title}
          onChange={handleChange}
          error={fieldErrors.title}
          autoFocus
        />

        <FormInput
          label="Due date (optional)"
          name="due_date"
          id="task-due-date"
          type="date"
          value={form.due_date}
          onChange={handleChange}
        />

        <div className="field">
          <label htmlFor="task-progress">Progress: {form.progress}%</label>
          <input
            id="task-progress"
            type="range"
            min="0"
            max="100"
            step="5"
            value={form.progress}
            style={{ '--range-fill': `${form.progress}%` }}
            onChange={(event) => setFieldValue('progress', Number(event.target.value))}
          />
        </div>

        <OptionButtons
          label="Priority"
          options={PRIORITY_OPTIONS}
          selectedValue={form.priority}
          onChange={(value) => setFieldValue('priority', value)}
        />

        <Button
          type="submit"
          fullWidth
          isLoading={isSaving}
          loadingText={isEditMode ? 'Saving…' : 'Creating task…'}
        >
          {isEditMode ? 'Save changes' : 'Create task'}
        </Button>
      </form>
    </Modal>
  );
};

export default TaskModal;
