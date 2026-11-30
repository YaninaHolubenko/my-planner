import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import TaskModal from './TaskModal';
import { createTodo } from '../api';

jest.mock('../api');

describe('TaskModal', () => {
  it('marks a new task as completed when progress is 100%', async () => {
    render(<TaskModal onSave={() => {}} onClose={() => {}} />);

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Finished task' } });
    fireEvent.change(screen.getByLabelText('Progress: 0%'), { target: { value: '100' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create task' }));

    await waitFor(() => {
      expect(createTodo).toHaveBeenCalledWith({
        title: 'Finished task',
        due_date: null,
        progress: 100,
        priority: 2,
        completed: true,
      });
    });
  });
});
