import { useEffect, useState } from 'react';

const useNow = (updateDelay) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, updateDelay);

    return () => {
      clearInterval(timerId);
    };
  }, [updateDelay]);

  return now;
};

export default useNow;
