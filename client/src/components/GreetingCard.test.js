import { act, render, screen } from '@testing-library/react';
import GreetingCard from './GreetingCard';

describe('GreetingCard', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 10, 27, 17, 59));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('changes the greeting when the time of day changes', () => {
    render(<GreetingCard userEmail="anna.smith@example.com" />);

    expect(screen.getByText('Good afternoon, Anna')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(60000);
    });

    expect(screen.getByText('Good evening, Anna')).toBeInTheDocument();
  });
});
