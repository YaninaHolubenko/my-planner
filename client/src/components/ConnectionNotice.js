import { useEffect, useState } from 'react';
import { ServerOff, WifiOff, X } from 'lucide-react';
import Button from './ui/Button';
import { SERVER_ERROR_MESSAGE } from '../api';
import './ConnectionNotice.css';

const OFFLINE_MESSAGE =
  'You are offline. Your changes will not be saved until the connection is back.';

const ConnectionNotice = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isServerAvailable, setIsServerAvailable] = useState(true);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setIsClosed(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setIsClosed(false);
    };

    const handleServerStatus = (event) => {
      setIsServerAvailable(event.detail);
      setIsClosed(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('server-status', handleServerStatus);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('server-status', handleServerStatus);
    };
  }, []);

  if (isClosed || (isOnline && isServerAvailable)) {
    return null;
  }

  return (
    <div className="connection-notice alert alert-error" role="alert">
      {isOnline ? <ServerOff size={20} /> : <WifiOff size={20} />}

      <span className="connection-notice-text">
        {isOnline ? SERVER_ERROR_MESSAGE : OFFLINE_MESSAGE}
      </span>

      {isOnline && (
        <Button size="small" onClick={() => window.location.reload()}>
          Reload page
        </Button>
      )}

      <button
        type="button"
        className="alert-close"
        aria-label="Close message"
        onClick={() => setIsClosed(true)}
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default ConnectionNotice;
