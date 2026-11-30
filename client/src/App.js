import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import ConnectionNotice from './components/ConnectionNotice';
import Header from './components/Header';
import ProfileModal from './components/ProfileModal';
import Loader from './components/ui/Loader';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import { getCurrentUser, logOut, SESSION_EXPIRED_MESSAGE } from './api';

const App = () => {
  // Starting values for the app state;
  const [userEmail, setUserEmail] = useState(null);
  // True while we ask the server if the user is already logged in;
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  // useCallback keeps the same function between renders, so the useEffect below runs only once;
  const showAuthPage = useCallback((message) => {
    setUserEmail(null);
    setIsProfileOpen(false);
    setAuthMessage(message);
  }, []);

  /* On first load, ask the server who is logged in and save the email (null if nobody).
  finally always runs: the session check is over, so the loader hides; */
  useEffect(() => {
    const checkSession = async () => {
      try {
        const user = await getCurrentUser();
        setUserEmail(user.email);
      } catch (error) {
        console.error(error);
      } finally {
        setIsCheckingSession(false);
      }
    };

    checkSession();
  }, []);

  /* Listen for the "session-expired" event from api.js and show the login page with a message.
  return removes the listener, so it is never added twice; */
  useEffect(() => {
    const handleSessionExpired = () => {
      showAuthPage(SESSION_EXPIRED_MESSAGE);
    };

    window.addEventListener('session-expired', handleSessionExpired);

    return () => {
      window.removeEventListener('session-expired', handleSessionExpired);
    };
  }, [showAuthPage]);

  const handleLogin = (email) => {
    setUserEmail(email);
    setAuthMessage('');
  };

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error(error);
    }

    showAuthPage('');
  };

  const renderContent = () => {
    if (isCheckingSession) {
      return (
        <div className="loading-screen">
          <Loader text="Connecting to the server…" />
        </div>
      );
    }

    if (!userEmail) {
      return (
        <AuthPage
          message={authMessage}
          onMessageClose={() => setAuthMessage('')}
          onLogin={handleLogin}
        />
      );
    }

    return (
      <>
        <Header
          userEmail={userEmail}
          onProfileClick={() => setIsProfileOpen(true)}
          onLogout={handleLogout}
        />

        <DashboardPage userEmail={userEmail} />

        <AnimatePresence>
          {isProfileOpen && (
            <ProfileModal
              userEmail={userEmail}
              onEmailChange={setUserEmail}
              onAccountDelete={() => showAuthPage('Your account has been deleted.')}
              onClose={() => setIsProfileOpen(false)}
            />
          )}
        </AnimatePresence>
      </>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <ConnectionNotice />
      {renderContent()}
    </MotionConfig>
  );
};

export default App;
