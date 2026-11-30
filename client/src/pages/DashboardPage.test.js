import { fireEvent, render, screen } from '@testing-library/react';
import DashboardPage from './DashboardPage';
import { getTodos } from '../api';
import { formatLongDate, getTodayKey, toDateKey } from '../utils/dates';

jest.mock('../api');

describe('DashboardPage', () => {
  beforeEach(() => {
    getTodos.mockResolvedValue([
      {
        id: 1,
        title: 'Call the dentist',
        progress: 0,
        priority: 2,
        completed: false,
        due_date: getTodayKey(),
        created_at: '2026-11-20T10:00:00.000Z',
      },
    ]);
  });

  it('shows today tasks under the calendar and in the full list', async () => {
    render(<DashboardPage userEmail="anna.smith@example.com" />);

    expect(await screen.findAllByText('Call the dentist')).toHaveLength(2);
    expect(screen.getByText('1 task due')).toBeInTheDocument();
  });

  it('greets the user by the first part of the email', async () => {
    render(<DashboardPage userEmail="anna.smith@example.com" />);

    expect(await screen.findByText(/, Anna$/)).toBeInTheDocument();
  });

  it('shows an empty day when another day is selected', async () => {
    render(<DashboardPage userEmail="anna.smith@example.com" />);
    await screen.findAllByText('Call the dentist');

    const today = new Date();
    const firstDayOfNextMonth = toDateKey(new Date(today.getFullYear(), today.getMonth() + 1, 1));

    fireEvent.click(screen.getByRole('button', { name: 'Next month' }));
    fireEvent.click(screen.getByRole('button', { name: formatLongDate(firstDayOfNextMonth) }));

    expect(await screen.findByText('Nothing planned for this day.')).toBeInTheDocument();
  });
});
