import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AllTasks from './AllTasks';

jest.mock('../api');

const TASKS = [
  {
    id: 1,
    title: 'Buy milk',
    progress: 100,
    priority: 1,
    completed: true,
    due_date: null,
    created_at: '2026-11-20T10:00:00.000Z',
  },
  {
    id: 2,
    title: 'Write README',
    progress: 40,
    priority: 3,
    completed: false,
    due_date: '2020-01-01',
    created_at: '2026-11-25T10:00:00.000Z',
  },
  {
    id: 3,
    title: 'Plan the holiday',
    progress: 0,
    priority: 2,
    completed: false,
    due_date: '2099-01-01',
    created_at: '2026-11-26T10:00:00.000Z',
  },
];

const renderAllTasks = (tasks = TASKS, hasError = false) =>
  render(
    <AllTasks
      tasks={tasks}
      isLoading={false}
      hasError={hasError}
      onAdd={() => {}}
      onUpdate={() => {}}
      onDelete={() => {}}
    />,
  );

describe('AllTasks', () => {
  it('shows all tasks and the summary', () => {
    renderAllTasks();

    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText('Write README')).toBeInTheDocument();
    expect(screen.getByText('1 of 3 completed')).toBeInTheDocument();
  });

  it('shows only overdue tasks when Overdue is selected', async () => {
    renderAllTasks();

    fireEvent.click(screen.getByRole('button', { name: 'Show tasks: All tasks' }));
    fireEvent.click(screen.getByRole('option', { name: 'Overdue' }));

    await waitFor(() => {
      expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    });
    expect(screen.queryByText('Plan the holiday')).not.toBeInTheDocument();
    expect(screen.getByText('Write README')).toBeInTheDocument();
  });

  it('finds tasks by title', async () => {
    renderAllTasks();

    fireEvent.change(screen.getByLabelText('Search tasks'), { target: { value: 'readme' } });

    await waitFor(() => {
      expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Write README')).toBeInTheDocument();
  });

  it('explains when no tasks match the search or filter', async () => {
    renderAllTasks();

    fireEvent.change(screen.getByLabelText('Search tasks'), { target: { value: 'nothing' } });

    expect(await screen.findByText('No tasks match your search or filter.')).toBeInTheDocument();
  });

  it('does not say there are no tasks when they failed to load', () => {
    renderAllTasks([], true);

    expect(screen.queryByText('No tasks yet. Add your first one!')).not.toBeInTheDocument();
  });
});
