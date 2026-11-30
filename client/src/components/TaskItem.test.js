import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import TaskItem from './TaskItem';
import { deleteTodo, updateTodo } from '../api';

jest.mock('../api');

const TASK = {
  id: 1,
  title: 'Buy milk',
  progress: 0,
  priority: 2,
  completed: false,
  due_date: null,
};

describe('TaskItem', () => {
  it('sets progress to 100% when the task is marked as completed', async () => {
    render(<TaskItem task={TASK} onUpdate={() => {}} onDelete={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: 'Mark as completed' }));

    await waitFor(() => {
      expect(updateTodo).toHaveBeenCalledWith(1, { completed: true, progress: 100 });
    });
  });

  it('asks in a modal before deleting the task', async () => {
    render(<TaskItem task={TASK} onUpdate={() => {}} onDelete={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete task "Buy milk"' }));

    expect(await screen.findByRole('dialog', { name: 'Delete task?' })).toBeInTheDocument();
    expect(deleteTodo).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));

    await waitFor(() => {
      expect(deleteTodo).toHaveBeenCalledWith(1);
    });
  });

  it('sends one delete request and waits for the server before closing', async () => {
    let finishDelete;
    deleteTodo.mockReturnValue(
      new Promise((resolve) => {
        finishDelete = resolve;
      }),
    );
    const handleDelete = jest.fn();

    render(<TaskItem task={TASK} onUpdate={() => {}} onDelete={handleDelete} />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete task "Buy milk"' }));
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    fireEvent.click(screen.getByRole('button', { name: 'Deleting…' }));

    expect(deleteTodo).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'No' })).toBeDisabled();

    finishDelete();

    await waitFor(() => {
      expect(handleDelete).toHaveBeenCalledWith(1);
    });
  });
});
