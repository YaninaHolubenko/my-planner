import useNow from '../hooks/useNow';
import { formatFullDate, formatTime } from '../utils/dates';
import './ClockCard.css';

const ClockCard = () => {
  const now = useNow(1000);

  return (
    <section className="card clock-card" aria-label="Current time">
      <p className="clock-time">{formatTime(now)}</p>
      <p className="clock-date">{formatFullDate(now)}</p>
    </section>
  );
};

export default ClockCard;
