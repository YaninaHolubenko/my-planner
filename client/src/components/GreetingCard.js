import useNow from '../hooks/useNow';
import { getQuoteOfTheDay } from '../utils/quotes';
import './GreetingCard.css';

const getGreeting = (hour) => {
  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 18) {
    return 'Good afternoon';
  }

  return 'Good evening';
};

const getNameFromEmail = (email) => {
  const firstPart = email.split('@')[0].split(/[._-]/)[0];

  return firstPart.charAt(0).toUpperCase() + firstPart.slice(1);
};

const GreetingCard = ({ userEmail }) => {
  const now = useNow(60000);

  return (
    <section className="card greeting-card">
      <h1 className="greeting-title">
        {getGreeting(now.getHours())}, {getNameFromEmail(userEmail)}
      </h1>
      <p className="greeting-quote">{getQuoteOfTheDay(now)}</p>
    </section>
  );
};

export default GreetingCard;
